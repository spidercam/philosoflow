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

// Force Wasm memory growth with a hub and a long chain.
const ids = Array.from({ length: 25000 }, (_, i) => i);
const chain = ids.slice(1).map(id => [id - 1, id, "", "chain"]);
const hub = ids.slice(2).map(id => [0, id, "", "hub"]);
const large = indexConnections(ids, [...chain, ...hub]);
assert.deepEqual(large(0), [chain[0], ...hub]);
for (let i = 2; i < ids.length - 1; i++) {
  assert.deepEqual(large(i), [chain[i - 1], chain[i], hub[i - 2]]);
}
console.log("Blood graph verified against every profile and a 25,000-vertex fixture");
