import { links, people, type Chapter } from "./data.ts";
import wasm from "./graph-wasm.ts";

type GraphModule = {
  memory: WebAssembly.Memory;
  __wasm_call_ctors(): void;
  blood_alloc(bytes: number, alignment: number): number;
  blood_free(ptr: number, bytes: number): void;
  index_edges(ends: number, count: number, offsets: number, rows: number, edges: number, capacity: number): void;
};

const module = new WebAssembly.Module(Uint8Array.from(atob(wasm), c => c.charCodeAt(0)));

const graph = new WebAssembly.Instance(module).exports as unknown as GraphModule;
graph.__wasm_call_ctors();

export function indexConnections(ids: number[], connections: Chapter["links"]) {
  const vertices = new Map(ids.map((id, i) => [id, i]));
  if (vertices.size !== ids.length) throw new Error("Duplicate thinker ID");
  // One allocation holds three u32 slices. Blood takes byte addresses and
  // element counts. Dense indices keep memory independent of the largest ID.
  const count = connections.length * 2;
  const rows = ids.length + 1;
  const bytes = (count * 2 + rows) * 4;
  const ptr = graph.blood_alloc(bytes, 16) >>> 0;
  if (!ptr) throw new Error("Cannot allocate connection index");
  const index = new Map<number, Chapter["links"]>();
  try {
    const ends = new Uint32Array(graph.memory.buffer, ptr, count);
    connections.forEach(([a, b], i) => {
      const from = vertices.get(a), to = vertices.get(b);
      if (from === undefined || to === undefined) throw new Error(`Unknown thinker in ${a} → ${b}`);
      ends[2 * i] = from;
      ends[2 * i + 1] = to;
    });
    const offsetsPtr = ptr + count * 4;
    const edgesPtr = offsetsPtr + rows * 4;
    graph.index_edges(ptr, count, offsetsPtr, rows, edgesPtr, count);
    const offsets = new Uint32Array(graph.memory.buffer, offsetsPtr, rows);
    const edges = new Uint32Array(graph.memory.buffer, edgesPtr, count);
    ids.forEach((id, i) => {
      const row: Chapter["links"] = [];
      for (let j = offsets[i]; j < offsets[i + 1]; j++) {
        // A self-link has two endpoints in the same row but appears only once.
        if (j === offsets[i] || edges[j] !== edges[j - 1]) row.push(connections[edges[j]]);
      }
      index.set(id, row);
    });
  } finally {
    graph.blood_free(ptr, bytes);
  }
  return (id: number) => index.get(id) ?? [];
}

export const connectionsFor = indexConnections(people.map(p => p.id), links);
