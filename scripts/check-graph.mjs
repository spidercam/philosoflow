import assert from "node:assert/strict";
import { people, links } from "../src/data.ts";
import { connectionsFor, indexConnections } from "../src/graph.ts";

for (const { id } of people) {
  assert.deepEqual(connectionsFor(id), links.filter(([a, b]) => a === id || b === id));
}
const sparse = [[7, 9000000, "", "first"], [7, 7, "", "self"], [9000000, 7, "", "last", true]];
const lookup = indexConnections([7, 9000000, 51], sparse);
assert.deepEqual(lookup(7), sparse);
assert.deepEqual(lookup(9000000), [sparse[0], sparse[2]]);
assert.deepEqual(lookup(51), []);
assert.deepEqual(indexConnections([], [])(42), []);
assert.throws(() => indexConnections([7], sparse), /Unknown thinker/);
assert.throws(() => indexConnections([7, 7], []), /Duplicate/);

assert.deepEqual(lookup.shortestPath(9000000, 7), [sparse[0]]);
assert.deepEqual(lookup.shortestPath(9000000, 7, "historical"), []);
assert.deepEqual(lookup.shortestPath(7, 9000000, "historical"), [sparse[0]]);
assert.deepEqual(lookup.shortestPath(7, 51), []);
assert.deepEqual(lookup.shortestPath(7, 7), []);
assert.deepEqual(lookup.shortestPath(7, -1), []);

// Check every ordered pair against independent distances and original edges.
for (const mode of ["all", "historical"]) {
  for (const { id: start } of people) {
    const distance = new Map([[start, 0]]);
    for (const [id, depth] of distance) {
      for (const [a, b, , , shared] of connectionsFor(id)) {
        if (mode === "historical" && (shared || a !== id)) continue;
        const next = a === id ? b : a;
        if (!distance.has(next)) distance.set(next, depth + 1);
      }
    }
    for (const { id: goal } of people) {
      const path = connectionsFor.shortestPath(start, goal, mode);
      assert.equal(path.length, distance.get(goal) ?? 0);
      let current = start;
      for (const edge of path) {
        assert.ok(connectionsFor(current).includes(edge));
        if (mode === "historical") {
          assert.equal(edge[0], current);
          assert.ok(!edge[4]);
        }
        current = edge[0] === current ? edge[1] : edge[0];
      }
      if (distance.has(goal)) assert.equal(current, goal);
    }
  }
}

// Force Wasm memory growth with a hub and a long chain.
const ids = Array.from({ length: 25000 }, (_, i) => i);
const chain = ids.slice(1).map(id => [id - 1, id, "", "chain"]);
const hub = ids.slice(2).map(id => [0, id, "", "hub"]);
const large = indexConnections(ids, [...chain, ...hub]);
assert.deepEqual(large.shortestPath(ids.at(-1), 0), [hub.at(-1)]);
assert.deepEqual(indexConnections(ids, chain).shortestPath(0, ids.at(-1)), chain);
assert.equal(connectionsFor.shortestPath(6, 57).length, 2);
const large0 = large(0);
assert.equal(large0.length, hub.length + 1);
if (large0[0] !== chain[0]) assert.deepEqual(large0[0], chain[0]);
for (let i = 0; i < hub.length; i++) {
  if (large0[i + 1] !== hub[i]) assert.deepEqual(large0[i + 1], hub[i]);
}
for (let i = 2; i < ids.length - 1; i++) {
  const row = large(i);
  if (
    row.length !== 3 ||
    row[0] !== chain[i - 1] ||
    row[1] !== chain[i] ||
    row[2] !== hub[i - 2]
  ) {
    assert.deepEqual(row, [chain[i - 1], chain[i], hub[i - 2]]);
  }
}
console.log("Blood graph verified against every profile and a 25,000-vertex fixture");
