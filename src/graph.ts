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
  historical_cycle_count(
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
  ): number;
  index_edges(ends: number, count: number, offsets: number, rows: number, edges: number, capacity: number): void;
};

const module = new WebAssembly.Module(Uint8Array.from(atob(wasm), (c) => c.charCodeAt(0)));

const graph = new WebAssembly.Instance(module).exports as unknown as GraphModule;
graph.__wasm_call_ctors();

export function indexConnections<E extends readonly [number, number, ...unknown[]]>(
  ids: readonly number[],
  connections: readonly E[],
) {
  const vertices = new Map(ids.map((id, i) => [id, i]));
  if (vertices.size !== ids.length) throw new Error("Duplicate thinker ID");
  // One allocation holds three u32 slices. Blood takes byte addresses and
  // element counts. Dense indices keep memory independent of the largest ID.
  const count = connections.length * 2;
  const rows = ids.length + 1;
  const bytes = (count * 2 + rows) * 4;
  const ptr = graph.blood_alloc(bytes, 16) >>> 0;
  if (!ptr) throw new Error("Cannot allocate connection index");
  let packed: Uint32Array;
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
    // Keep a JS-owned snapshot so later queries survive WASM memory growth.
    packed = new Uint32Array(graph.memory.buffer, ptr, bytes / 4).slice();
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
    graph.blood_free(ptr, bytes);
  }

  // Filtered maps that only use adjacency never need comparison flags.
  let comparisonFlags: Uint32Array | undefined;
  const getFlags = () => (comparisonFlags ??= Uint32Array.from(connections, (edge) => (edge[4] ? 1 : 0)));

  function shortestPath(from: number, to: number, mode: "all" | "historical" = "all"): E[] {
    const start = vertices.get(from),
      goal = vertices.get(to);
    if (start === undefined || goal === undefined || start === goal) return [];
    const size = vertices.size;
    const flags = mode === "historical" ? connections.length : 0;
    const total = bytes + flags * 4 + size * 8;
    const base = graph.blood_alloc(total, 16) >>> 0;
    if (!base) throw new Error("Cannot allocate path search");
    try {
      new Uint32Array(graph.memory.buffer, base, packed.length).set(packed);
      const offsets = base + count * 4;
      const comparisons = base + bytes;
      if (flags) new Uint32Array(graph.memory.buffer, comparisons, flags).set(getFlags());
      const prev = comparisons + flags * 4;
      const queue = prev + size * 4;
      const length = graph.shortest_path(
        base,
        count,
        offsets,
        rows,
        offsets + rows * 4,
        count,
        comparisons,
        flags,
        start,
        goal,
        prev,
        size,
        queue,
        size,
      );
      const result = new Uint32Array(graph.memory.buffer, queue, length);
      return Array.from(result.reverse(), (edge) => connections[edge]);
    } finally {
      graph.blood_free(base, total);
    }
  }

  function sharedLineage(from: number, to: number, direction: "ancestors" | "descendants"): number[] {
    const a = vertices.get(from),
      b = vertices.get(to);
    if (a === undefined || b === undefined || a === b) return [];
    const size = vertices.size;
    const flags = connections.length;
    const total = bytes + flags * 4 + size * 16;
    const base = graph.blood_alloc(total, 16) >>> 0;
    if (!base) throw new Error("Cannot allocate lineage search");
    try {
      new Uint32Array(graph.memory.buffer, base, packed.length).set(packed);
      const offsets = base + count * 4;
      const comparisons = base + bytes;
      if (flags) new Uint32Array(graph.memory.buffer, comparisons, flags).set(getFlags());
      const distA = comparisons + flags * 4;
      const distB = distA + size * 4;
      const queue = distB + size * 4;
      const out = queue + size * 4;
      const length = graph.shared_lineage(
        base,
        count,
        offsets,
        rows,
        offsets + rows * 4,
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
      );
      const result = new Uint32Array(graph.memory.buffer, out, length);
      return Array.from(result, (v) => ids[v]);
    } finally {
      graph.blood_free(base, total);
    }
  }

  function connectedComponents(): number[][] {
    const size = vertices.size;
    if (!size) return [];
    const total = bytes + size * 8;
    const base = graph.blood_alloc(total, 16) >>> 0;
    if (!base) throw new Error("Cannot allocate component search");
    try {
      new Uint32Array(graph.memory.buffer, base, packed.length).set(packed);
      const offsets = base + count * 4;
      const componentPtr = base + bytes;
      const queuePtr = componentPtr + size * 4;
      const totalComponents = graph.connected_components(
        base,
        count,
        offsets,
        rows,
        offsets + rows * 4,
        count,
        componentPtr,
        size,
        queuePtr,
        size,
      );
      const labels = new Uint32Array(graph.memory.buffer, componentPtr, size);
      const groups: number[][] = Array.from({ length: totalComponents }, () => []);
      for (let i = 0; i < size; i++) groups[labels[i] - 1].push(ids[i]);
      return groups;
    } finally {
      graph.blood_free(base, total);
    }
  }

  function historicalCycleCount(): number {
    const size = vertices.size;
    if (!size) return 0;
    const flags = connections.length;
    const total = bytes + flags * 4 + size * 8;
    const base = graph.blood_alloc(total, 16) >>> 0;
    if (!base) throw new Error("Cannot allocate cycle check");
    try {
      new Uint32Array(graph.memory.buffer, base, packed.length).set(packed);
      const offsets = base + count * 4;
      const comparisons = base + bytes;
      if (flags) new Uint32Array(graph.memory.buffer, comparisons, flags).set(getFlags());
      const indegree = comparisons + flags * 4;
      const queue = indegree + size * 4;
      return graph.historical_cycle_count(
        base,
        count,
        offsets,
        rows,
        offsets + rows * 4,
        count,
        comparisons,
        flags,
        indegree,
        size,
        queue,
        size,
      );
    } finally {
      graph.blood_free(base, total);
    }
  }

  return Object.assign((id: number) => index.get(id) ?? [], {
    shortestPath,
    sharedLineage,
    connectedComponents,
    historicalCycleCount,
  });
}

let atlasConnections: ReturnType<typeof indexConnections<(typeof links)[number]>> | undefined;
function atlas() {
  if (!atlasConnections) {
    atlasConnections = indexConnections(
      people.map((p) => p.id),
      links,
    );
  }
  return atlasConnections;
}

export const connectionsFor = Object.assign((id: number) => atlas()(id), {
  shortestPath: (from: number, to: number, mode: "all" | "historical" = "all") => atlas().shortestPath(from, to, mode),
  sharedLineage: (from: number, to: number, direction: "ancestors" | "descendants") =>
    atlas().sharedLineage(from, to, direction),
  connectedComponents: () => atlas().connectedComponents(),
  historicalCycleCount: () => atlas().historicalCycleCount(),
});
