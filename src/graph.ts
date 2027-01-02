import { links, people } from "./data.ts";
import wasm from "./graph-wasm.ts";

type GraphModule = {
  memory: WebAssembly.Memory;
  __wasm_call_ctors(): void;
  blood_alloc(bytes: number, alignment: number): number;
  blood_free(ptr: number, bytes: number): void;
  shortest_path(
    ends: number,
    count: number,
    offsets: number,
    rows: number,
    edges: number,
    capacity: number,
    comparisons: number,
    flags: number,
    start: number,
    goal: number,
    prev: number,
    vertices: number,
    queue: number,
    size: number,
  ): number;
  shared_lineage(
    ends: number,
    count: number,
    offsets: number,
    rows: number,
    edges: number,
    capacity: number,
    comparisons: number,
    flags: number,
    a: number,
    b: number,
    direction: number,
    distA: number,
    sizeA: number,
    distB: number,
    sizeB: number,
    queue: number,
    sizeQ: number,
    out: number,
    sizeO: number,
  ): number;
  connected_components(
    ends: number,
    count: number,
    offsets: number,
    rows: number,
    edges: number,
    capacity: number,
    component: number,
    vertices: number,
    queue: number,
    size: number,
  ): number;
  topological_depths(
    ends: number,
    count: number,
    offsets: number,
    rows: number,
    edges: number,
    capacity: number,
    comparisons: number,
    flags: number,
    indegree: number,
    vertices: number,
    queue: number,
    size: number,
    depth: number,
    sizeDepth: number,
  ): number;
  bridge_edges(
    ends: number,
    count: number,
    offsets: number,
    rows: number,
    edges: number,
    capacity: number,
    disc: number,
    sizeDisc: number,
    low: number,
    sizeLow: number,
    parentEdge: number,
    sizeParent: number,
    cursor: number,
    sizeCursor: number,
    stack: number,
    sizeStack: number,
    out: number,
    sizeOut: number,
  ): number;
  index_edges(ends: number, count: number, offsets: number, rows: number, edges: number, capacity: number): void;
};

let graphInstance: GraphModule | undefined;
function getGraph(): GraphModule {
  if (!graphInstance) {
    const module = new WebAssembly.Module(Uint8Array.from(atob(wasm), (c) => c.charCodeAt(0)));
    const instance = new WebAssembly.Instance(module).exports as unknown as GraphModule;
    instance.__wasm_call_ctors();
    graphInstance = instance;
  }
  return graphInstance;
}

export function indexConnections<E extends readonly [number, number, ...unknown[]]>(
  ids: readonly number[],
  connections: readonly E[],
  options?: { persistent?: boolean },
) {
  const graph = getGraph();
  const persistent = options?.persistent === true;
  const vertices = new Map(ids.map((id, i) => [id, i]));
  if (vertices.size !== ids.length) throw new Error("Duplicate thinker ID");
  // One allocation holds three u32 slices (plus comparison flags when persistent).
  // Blood takes byte addresses and element counts. Dense indices keep memory
  // independent of the largest ID.
  const count = connections.length * 2;
  const rows = ids.length + 1;
  const bytes = (count * 2 + rows) * 4;
  const flagBytes = connections.length * 4;
  const allocBytes = persistent ? bytes + flagBytes : bytes;
  const ptr = graph.blood_alloc(allocBytes, 16) >>> 0;
  if (!ptr) throw new Error("Cannot allocate connection index");
  let packed: Uint32Array | undefined;
  let residentPtr = 0;
  const index = new Map<number, E[]>();
  try {
    const ends = new Uint32Array(graph.memory.buffer, ptr, count);
    connections.forEach(([a, b], i) => {
      const from = vertices.get(a),
        to = vertices.get(b);
      if (from === undefined || to === undefined) throw new Error(`Unknown thinker in ${a} → ${b}`);
      ends[2 * i] = from;
      ends[2 * i + 1] = to;
    });
    const offsetsPtr = ptr + count * 4;
    const edgesPtr = offsetsPtr + rows * 4;
    graph.index_edges(ptr, count, offsetsPtr, rows, edgesPtr, count);
    if (persistent) {
      if (flagBytes) {
        const flagsView = new Uint32Array(graph.memory.buffer, ptr + bytes, connections.length);
        for (let i = 0; i < connections.length; i++) flagsView[i] = connections[i][4] ? 1 : 0;
      }
      residentPtr = ptr;
    } else {
      // Keep a JS-owned snapshot so ephemeral graphs do not retain WASM memory.
      packed = new Uint32Array(graph.memory.buffer, ptr, bytes / 4).slice();
    }
    const offsets = new Uint32Array(graph.memory.buffer, offsetsPtr, rows);
    const edges = new Uint32Array(graph.memory.buffer, edgesPtr, count);
    ids.forEach((id, i) => {
      const row: E[] = [];
      for (let j = offsets[i]; j < offsets[i + 1]; j++) {
        // A self-link has two endpoints in the same row but appears only once.
        if (j === offsets[i] || edges[j] !== edges[j - 1]) row.push(connections[edges[j]]);
      }
      index.set(id, row);
    });
  } finally {
    if (!residentPtr) graph.blood_free(ptr, allocBytes);
  }

  // Filtered maps that only use adjacency never need comparison flags.
  let comparisonFlags: Uint32Array | undefined;
  const getFlags = () => (comparisonFlags ??= Uint32Array.from(connections, (edge) => (edge[4] ? 1 : 0)));

  // Persistent graphs keep CSR + flags resident in WASM memory, so queries only
  // allocate scratch space. Ephemeral graphs upload packed CSR per query.
  function withWorkspace<T>(
    needFlags: boolean,
    scratchBytes: number,
    label: string,
    fn: (ends: number, offsets: number, edges: number, comparisons: number, scratch: number) => T,
  ): T {
    if (residentPtr) {
      const scratch = scratchBytes ? graph.blood_alloc(scratchBytes, 16) >>> 0 : 0;
      if (scratchBytes && !scratch) throw new Error(`Cannot allocate ${label}`);
      try {
        const offsets = residentPtr + count * 4;
        return fn(residentPtr, offsets, offsets + rows * 4, residentPtr + bytes, scratch);
      } finally {
        if (scratch) graph.blood_free(scratch, scratchBytes);
      }
    }
    const flags = needFlags ? connections.length : 0;
    const total = bytes + flags * 4 + scratchBytes;
    const base = graph.blood_alloc(total, 16) >>> 0;
    if (!base) throw new Error(`Cannot allocate ${label}`);
    try {
      new Uint32Array(graph.memory.buffer, base, packed!.length).set(packed!);
      const offsets = base + count * 4;
      const comparisons = base + bytes;
      if (flags) new Uint32Array(graph.memory.buffer, comparisons, flags).set(getFlags());
      return fn(base, offsets, offsets + rows * 4, comparisons, comparisons + flags * 4);
    } finally {
      graph.blood_free(base, total);
    }
  }

  function shortestPath(from: number, to: number, mode: "all" | "historical" = "all"): E[] {
    const start = vertices.get(from),
      goal = vertices.get(to);
    if (start === undefined || goal === undefined || start === goal) return [];
    const size = vertices.size;
    const flags = mode === "historical" ? connections.length : 0;
    return withWorkspace(
      mode === "historical",
      size * 8,
      "path search",
      (ends, offsets, edges, comparisons, scratch) => {
        const prev = scratch;
        const queue = prev + size * 4;
        const length =
          graph.shortest_path(
            ends,
            count,
            offsets,
            rows,
            edges,
            count,
            comparisons,
            flags,
            start,
            goal,
            prev,
            size,
            queue,
            size,
          ) >>> 0;
        const result = new Uint32Array(graph.memory.buffer, queue, length);
        return Array.from(result.reverse(), (edge) => connections[edge]);
      },
    );
  }

  function historicalReach(from: number, direction: "ancestors" | "descendants"): number[] {
    const start = vertices.get(from);
    if (start === undefined) return [];
    const size = vertices.size;
    const flags = connections.length;
    return withWorkspace(true, size * 12, "reach search", (ends, offsets, edges, comparisons, scratch) => {
      const dist = scratch;
      const queue = dist + size * 4;
      const out = queue + size * 4;
      const length =
        graph.shared_lineage(
          ends,
          count,
          offsets,
          rows,
          edges,
          count,
          comparisons,
          flags,
          start,
          start,
          direction === "ancestors" ? 0 : 1,
          dist,
          size,
          0,
          0,
          queue,
          size,
          out,
          size,
        ) >>> 0;
      const result = new Uint32Array(graph.memory.buffer, out, length);
      return Array.from(result, (v) => ids[v]);
    });
  }

  function sharedLineage(from: number, to: number, direction: "ancestors" | "descendants"): number[] {
    const a = vertices.get(from),
      b = vertices.get(to);
    if (a === undefined || b === undefined || a === b) return [];
    const size = vertices.size;
    const flags = connections.length;
    return withWorkspace(true, size * 16, "lineage search", (ends, offsets, edges, comparisons, scratch) => {
      const distA = scratch;
      const distB = distA + size * 4;
      const queue = distB + size * 4;
      const out = queue + size * 4;
      const length =
        graph.shared_lineage(
          ends,
          count,
          offsets,
          rows,
          edges,
          count,
          comparisons,
          flags,
          a,
          b,
          direction === "ancestors" ? 0 : 1,
          distA,
          size,
          distB,
          size,
          queue,
          size,
          out,
          size,
        ) >>> 0;
      const result = new Uint32Array(graph.memory.buffer, out, length);
      return Array.from(result, (v) => ids[v]);
    });
  }

  function connectedComponents(): number[][] {
    const size = vertices.size;
    if (!size) return [];
    return withWorkspace(false, size * 8, "component search", (ends, offsets, edges, _comparisons, scratch) => {
      const componentPtr = scratch;
      const queuePtr = componentPtr + size * 4;
      const totalComponents =
        graph.connected_components(ends, count, offsets, rows, edges, count, componentPtr, size, queuePtr, size) >>> 0;
      const labels = new Uint32Array(graph.memory.buffer, componentPtr, size);
      const groups: number[][] = Array.from({ length: totalComponents }, () => []);
      for (let i = 0; i < size; i++) groups[labels[i] - 1].push(ids[i]);
      return groups;
    });
  }

  function historicalCycleCount(): number {
    const size = vertices.size;
    if (!size) return 0;
    const flags = connections.length;
    return withWorkspace(true, size * 8, "cycle check", (ends, offsets, edges, comparisons, scratch) => {
      const indegree = scratch;
      const queue = indegree + size * 4;
      return (
        graph.topological_depths(
          ends,
          count,
          offsets,
          rows,
          edges,
          count,
          comparisons,
          flags,
          indegree,
          size,
          queue,
          size,
          0,
          0,
        ) >>> 0
      );
    });
  }

  function topologicalDepths(): { cycles: number; depths: Map<number, number>; maxDepth: number } {
    const size = vertices.size;
    if (!size) return { cycles: 0, depths: new Map(), maxDepth: 0 };
    const flags = connections.length;
    return withWorkspace(true, size * 12, "depth check", (ends, offsets, edges, comparisons, scratch) => {
      const indegree = scratch;
      const queue = indegree + size * 4;
      const depthPtr = queue + size * 4;
      const cycles =
        graph.topological_depths(
          ends,
          count,
          offsets,
          rows,
          edges,
          count,
          comparisons,
          flags,
          indegree,
          size,
          queue,
          size,
          depthPtr,
          size,
        ) >>> 0;
      const raw = new Uint32Array(graph.memory.buffer, depthPtr, size);
      const depths = new Map<number, number>();
      let maxDepth = 0;
      for (let i = 0; i < size; i++) {
        const d = raw[i];
        depths.set(ids[i], d);
        if (d > maxDepth) maxDepth = d;
      }
      return { cycles, depths, maxDepth };
    });
  }

  function bridgeEdges(): E[] {
    const size = vertices.size;
    const edgeCount = connections.length;
    if (!size || !edgeCount) return [];
    const scratchBytes = (size * 5 + edgeCount) * 4;
    return withWorkspace(false, scratchBytes, "bridge search", (ends, offsets, edges, _comparisons, scratch) => {
      const disc = scratch;
      const low = disc + size * 4;
      const parentEdge = low + size * 4;
      const cursor = parentEdge + size * 4;
      const stack = cursor + size * 4;
      const out = stack + size * 4;
      const length =
        graph.bridge_edges(
          ends,
          count,
          offsets,
          rows,
          edges,
          count,
          disc,
          size,
          low,
          size,
          parentEdge,
          size,
          cursor,
          size,
          stack,
          size,
          out,
          edgeCount,
        ) >>> 0;
      const result = new Uint32Array(graph.memory.buffer, out, length);
      return Array.from(result, (edge) => connections[edge]);
    });
  }

  return Object.assign((id: number) => index.get(id) ?? [], {
    shortestPath,
    historicalReach,
    sharedLineage,
    connectedComponents,
    historicalCycleCount,
    topologicalDepths,
    bridgeEdges,
  });
}

let atlasConnections: ReturnType<typeof indexConnections<(typeof links)[number]>> | undefined;
function atlas() {
  if (!atlasConnections) {
    atlasConnections = indexConnections(
      people.map((p) => p.id),
      links,
      { persistent: true },
    );
  }
  return atlasConnections;
}

export const connectionsFor = Object.assign((id: number) => atlas()(id), {
  shortestPath: (from: number, to: number, mode: "all" | "historical" = "all") => atlas().shortestPath(from, to, mode),
  historicalReach: (from: number, direction: "ancestors" | "descendants") => atlas().historicalReach(from, direction),
  sharedLineage: (from: number, to: number, direction: "ancestors" | "descendants") =>
    atlas().sharedLineage(from, to, direction),
  connectedComponents: () => atlas().connectedComponents(),
  historicalCycleCount: () => atlas().historicalCycleCount(),
  topologicalDepths: () => atlas().topologicalDepths(),
  bridgeEdges: () => atlas().bridgeEdges(),
});
