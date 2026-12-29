import assert from "node:assert/strict";
import { cpus } from "node:os";
import { links, people } from "../src/data.ts";
import { indexConnections } from "../src/graph.ts";

// Original search and prerender lookup, before the Blood change.
function scan(_ids, edges) {
  return (id) => edges.filter(([a, b]) => a === id || b === id);
}

// Control for the algorithm change, retaining edge order and identity.
function typescript(ids, edges) {
  const rows = new Map(ids.map((id) => [id, []]));
  if (rows.size !== ids.length) throw new Error("Duplicate thinker ID");
  for (const edge of edges) {
    const [a, b] = edge;
    rows.get(a).push(edge);
    if (a !== b) rows.get(b).push(edge);
  }
  return (id) => rows.get(id) ?? [];
}

function fixture(size) {
  const ids = Array.from({ length: size }, (_, i) => i);
  const chain = ids.slice(1).map((id) => [id - 1, id, "", "chain"]);
  const hub = ids.slice(2).map((id) => [0, id, "", "hub"]);
  return [ids, [...chain, ...hub]];
}

let checksum = 0;
function measure(fn, iterations) {
  const start = performance.now();
  for (let i = 0; i < iterations; i++) checksum += fn();
  return (performance.now() - start) / iterations;
}

// Batch short runs to reduce timer noise. Rotate order between rounds.
function benchmark(tasks, rounds) {
  const cases = tasks.map((fn) => {
    let count = 1;
    while (measure(fn, count) * count < 10) count *= 2;
    return { fn, count, samples: [] };
  });
  for (let i = 0; i < rounds; i++) {
    for (const c of cases) c.samples.push(measure(c.fn, c.count));
    cases.push(cases.shift());
  }
  return tasks.map((fn) => {
    const { samples } = cases.find((c) => c.fn === fn);
    return samples.sort((a, b) => a - b)[Math.floor(rounds / 2)];
  });
}

console.log(process.version, cpus()[0].model, "median milliseconds");
const results = [];
for (const [ids, edges] of [[people.map((p) => p.id), links], fixture(1000), fixture(5000), fixture(25000)]) {
  const methods = [scan, indexConnections, typescript];
  const lookups = methods.map((build) => build(ids, edges));
  for (const id of ids) {
    const expected = lookups[2](id);
    const actual = lookups[1](id);
    assert.equal(actual.length, expected.length);
    for (const [i, edge] of expected.entries()) {
      assert.equal(actual[i], edge);
    }
    if (ids.length <= 1000 || id % 1000 === 0) assert.deepEqual(lookups[0](id), expected);
  }
  const rounds = ids.length === 25000 ? 3 : 9;
  const full = benchmark(
    methods.map((build) => () => {
      const lookup = build(ids, edges);
      let total = 0;
      for (const id of ids) total += lookup(id).length;
      return total;
    }),
    rounds,
  );
  const warm = benchmark(
    lookups.map((lookup) => {
      let cursor = 0;
      return () => {
        let total = 0;
        for (let i = 0; i < 100; i++) {
          total += lookup(ids[cursor]).length;
          cursor = (cursor + 97) % ids.length;
        }
        return total;
      };
    }),
    9,
  );
  for (const [name, times] of [
    ["build + all", full],
    ["100 warm", warm],
  ]) {
    const [original, blood, indexedTS] = times.map((t) => +t.toPrecision(5));
    results.push({ thinkers: ids.length, edges: edges.length, name, original, blood, indexedTS });
  }
}
console.table(results);
assert.ok(checksum > 0);
