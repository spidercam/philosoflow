import assert from "node:assert/strict";
import { links, people } from "../src/data.ts";
import { connectionsFor, indexConnections } from "../src/graph.ts";
import { branches, branchPathBetween } from "../src/traditions.ts";

for (const { id } of people) {
  assert.deepEqual(
    connectionsFor(id),
    links.filter(([a, b]) => a === id || b === id),
  );
}
const sparse = [
  [7, 9000000, "", "first"],
  [7, 7, "", "self"],
  [9000000, 7, "", "last", true],
];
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

// Synthetic checks for sharedLineage, connectedComponents, and historicalCycleCount.
assert.deepEqual(indexConnections([], []).connectedComponents(), []);
assert.equal(indexConnections([], []).historicalCycleCount(), 0);
assert.deepEqual(lookup.connectedComponents(), [[7, 9000000], [51]]);
assert.equal(lookup.historicalCycleCount(), 2); // self-link 7 -> 7 blocks 7 and dependent 9000000

const lineageEdges = [
  [10, 20, "", "a"],
  [20, 30, "", "b"],
  [20, 40, "", "c"],
  [30, 50, "", "d"],
  [40, 50, "", "e"],
  [60, 30, "", "cmp", true],
  [60, 40, "", "cmp", true],
];
const lineageGraph = indexConnections([10, 20, 30, 40, 50, 60, 70], lineageEdges);
assert.deepEqual(lineageGraph.sharedLineage(30, 40, "ancestors"), [20, 10]);
assert.deepEqual(lineageGraph.sharedLineage(30, 40, "descendants"), [50]);
assert.deepEqual(lineageGraph.sharedLineage(30, 30, "ancestors"), []);
assert.deepEqual(lineageGraph.sharedLineage(30, 999, "ancestors"), []);
assert.deepEqual(lineageGraph.historicalReach(10, "descendants"), [20, 30, 40, 50]);
assert.deepEqual(lineageGraph.historicalReach(50, "ancestors"), [30, 40, 20, 10]);
assert.deepEqual(lineageGraph.historicalReach(60, "descendants"), []);
assert.deepEqual(lineageGraph.historicalReach(999, "ancestors"), []);
assert.deepEqual(lineageGraph.connectedComponents(), [[10, 20, 30, 40, 50, 60], [70]]);
assert.equal(lineageGraph.historicalCycleCount(), 0);
const lineageDepths = lineageGraph.topologicalDepths();
assert.equal(lineageDepths.cycles, 0);
assert.equal(lineageDepths.maxDepth, 3);
assert.equal(lineageDepths.depths.get(10), 0);
assert.equal(lineageDepths.depths.get(20), 1);
assert.equal(lineageDepths.depths.get(50), 3);
assert.equal(lineageDepths.depths.get(60), 0);
// Edge 10->20 is the only bridge in lineageGraph (20-30-50-40-20 and 60-30-50-40-60 form cycles).
assert.deepEqual(lineageGraph.bridgeEdges(), [lineageEdges[0]]);
assert.deepEqual(indexConnections([], []).bridgeEdges(), []);
assert.deepEqual(indexConnections([], []).topologicalDepths(), { cycles: 0, depths: new Map(), maxDepth: 0 });

const cyclicGraph = indexConnections(
  [1, 2, 3, 4],
  [
    [1, 2, "", "a"],
    [2, 3, "", "b"],
    [3, 1, "", "c"],
    [3, 4, "", "d"],
  ],
);
assert.equal(cyclicGraph.historicalCycleCount(), 4);

// Check sharedLineage against an independent JS traversal on representative pairs.
function jsSharedLineage(startA, startB, direction) {
  const bfs = (start) => {
    const dist = new Map([[start, 0]]);
    for (const [id, d] of dist) {
      for (const [a, b, , , shared] of connectionsFor(id)) {
        if (shared) continue;
        const next = direction === "ancestors" ? (b === id ? a : undefined) : a === id ? b : undefined;
        if (next !== undefined && !dist.has(next)) dist.set(next, d + 1);
      }
    }
    return dist;
  };
  const da = bfs(startA),
    db = bfs(startB);
  const index = new Map(people.map((p, i) => [p.id, i]));
  return people
    .map((p) => p.id)
    .filter((id) => id !== startA && id !== startB && da.has(id) && db.has(id))
    .sort(
      (x, y) =>
        da.get(x) + db.get(x) - (da.get(y) + db.get(y)) ||
        Math.max(da.get(x), db.get(x)) - Math.max(da.get(y), db.get(y)) ||
        index.get(x) - index.get(y),
    );
}
for (const [a, b] of [
  [34, 36],
  [58, 59],
  [7, 26],
  [35, 38],
  [6, 57],
]) {
  for (const dir of ["ancestors", "descendants"]) {
    assert.deepEqual(connectionsFor.sharedLineage(a, b, dir), jsSharedLineage(a, b, dir));
  }
}
assert.equal(connectionsFor.historicalCycleCount(), 0);
const atlasComponents = connectionsFor.connectedComponents();
assert.equal(atlasComponents.length, 1);
assert.equal(
  atlasComponents.reduce((sum, group) => sum + group.length, 0),
  people.length,
);

// Cross-check historicalReach against independent JS BFS on representative thinkers.
function jsHistoricalReach(start, direction) {
  const seen = new Set([start]);
  const order = [];
  const queue = [start];
  for (let i = 0; i < queue.length; i++) {
    const id = queue[i];
    for (const [a, b, , , shared] of connectionsFor(id)) {
      if (shared) continue;
      const next = direction === "ancestors" ? (b === id ? a : undefined) : a === id ? b : undefined;
      if (next !== undefined && !seen.has(next)) {
        seen.add(next);
        order.push(next);
        queue.push(next);
      }
    }
  }
  return order;
}
for (const id of [6, 7, 33, 45, 57, 72, 288]) {
  for (const dir of ["ancestors", "descendants"]) {
    assert.deepEqual(connectionsFor.historicalReach(id, dir), jsHistoricalReach(id, dir));
  }
}

// Cross-check topologicalDepths against independent JS longest-path DP.
const atlasDepths = connectionsFor.topologicalDepths();
assert.equal(atlasDepths.cycles, 0);
assert.equal(atlasDepths.depths.size, people.length);
for (const { id } of people) {
  const preds = connectionsFor(id)
    .filter(([_a, b, , , shared]) => !shared && b === id)
    .map(([a]) => a);
  const expected = preds.length ? Math.max(...preds.map((p) => atlasDepths.depths.get(p) + 1)) : 0;
  assert.equal(atlasDepths.depths.get(id), expected);
}

// Cross-check bridgeEdges: removing any bridge must split the graph; removing a non-bridge must not.
const bridgeSet = new Set(connectionsFor.bridgeEdges());
const nonBridge = links.find((edge) => !bridgeSet.has(edge));
assert.ok(nonBridge);
assert.equal(
  indexConnections(
    people.map((p) => p.id),
    links.filter((edge) => edge !== nonBridge),
  ).connectedComponents().length,
  1,
);
for (const bridge of [...bridgeSet].slice(0, 5)) {
  assert.equal(
    indexConnections(
      people.map((p) => p.id),
      links.filter((edge) => edge !== bridge),
    ).connectedComponents().length,
    2,
  );
}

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
const chain = ids.slice(1).map((id) => [id - 1, id, "", "chain"]);
const hub = ids.slice(2).map((id) => [0, id, "", "hub"]);
const large = indexConnections(ids, [...chain, ...hub]);
assert.deepEqual(large.shortestPath(ids.at(-1), 0), [hub.at(-1)]);
const chainGraph = indexConnections(ids, chain);
assert.deepEqual(chainGraph.shortestPath(0, ids.at(-1)), chain);
assert.equal(chainGraph.bridgeEdges().length, chain.length);
assert.equal(large.bridgeEdges().length, 0);
assert.equal(connectionsFor.shortestPath(6, 57).length, 2);
const branchPath = branchPathBetween(branches[0], branches.at(-1));
assert.ok(branchPath.length >= 2, "Expected multi-hop branch path");
assert.equal(branchPath[0][0], branches[0]);
assert.equal(branchPath.at(-1)[1], branches.at(-1));
for (let i = 1; i < branchPath.length; i++) {
  assert.equal(branchPath[i][0], branchPath[i - 1][1]);
}
assert.deepEqual(branchPathBetween(branches[0], branches[0]), []);
const large0 = large(0);
assert.equal(large0.length, hub.length + 1);
if (large0[0] !== chain[0]) assert.deepEqual(large0[0], chain[0]);
for (let i = 0; i < hub.length; i++) {
  if (large0[i + 1] !== hub[i]) assert.deepEqual(large0[i + 1], hub[i]);
}
for (let i = 2; i < ids.length - 1; i++) {
  const row = large(i);
  if (row.length !== 3 || row[0] !== chain[i - 1] || row[1] !== chain[i] || row[2] !== hub[i - 2]) {
    assert.deepEqual(row, [chain[i - 1], chain[i], hub[i - 2]]);
  }
}
console.log("Blood graph verified against every profile and a 25,000-vertex fixture");
