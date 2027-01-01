import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { amazonDisclosure, amazonTag, amazonUrl, amazonWorkUrl } from "../src/amazon.ts";
import { debates, histories, workUrl } from "../src/branch-history.ts";
import { contrasts, trails } from "../src/branch-journeys.ts";
import { questions } from "../src/branch-questions.ts";
import { bridges, chapters, links, people } from "../src/data.ts";
import { bankLabels, developments } from "../src/developments.ts";
import { exchanges } from "../src/exchanges.ts";
import { flows } from "../src/flows.ts";
import { routes } from "../src/genealogies.ts";
import { connectionsFor } from "../src/graph.ts";
import { journeys } from "../src/journeys.ts";
import { neighborhood } from "../src/map-layout.ts";
import { excerpts, glossary, names, reading } from "../src/reading.ts";
import { books, picks, recommend, search } from "../src/recommendations.ts";
import { flowSlug, mapSlug, slugify, thinkerSlug } from "../src/slugs.ts";
import { decks } from "../src/symposium.ts";
import { fullTimeline } from "../src/timeline-map.ts";
import { branches, branchGraph, relatedBranches } from "../src/traditions.ts";

const portraits = new Set(readdirSync("public/portraits"));
const ids = new Set();
const peopleById = new Map();
for (const p of people) {
  assert(Number.isInteger(p.id) && p.id >= 0 && !ids.has(p.id), "Invalid or duplicate ID " + p.id);
  ids.add(p.id);
  peopleById.set(p.id, p);
  assert(
    [p.name, p.school, p.date, p.summary].every((v) => v.trim()),
    "Incomplete profile " + p.id,
  );
  assert(new URL(p.url).protocol === "https:", "Check reading for " + p.name);
  assert(portraits.has(p.id + ".webp"), "Missing portrait for " + p.name);
  assert(
    chapters.some((c) => p.id in c.positions),
    "Missing map position for " + p.name,
  );
}
const pairs = new Set();
for (const { title, positions, links, rows, routes } of chapters) {
  assert.deepEqual(
    rows.flat().sort((a, b) => a - b),
    Object.keys(positions).map(Number),
    title + " mobile and desktop IDs must match",
  );
  assert(
    rows.every((row) => row.length === 1 || row.length === 2),
    title + " needs one or two portraits per mobile row",
  );
  for (const key of Object.keys(routes)) {
    assert(
      links.some(([a, b]) => key === a + "-" + b),
      title + " unused mobile route " + key,
    );
  }
  for (const [id, [x, y]] of Object.entries(positions)) {
    assert(ids.has(+id) && x >= 50 && x <= 1350 && y >= 50 && y <= 530, title + " invalid position for " + id);
    assert(
      links.some(([a, b]) => a === +id || b === +id),
      title + " disconnected thinker " + id,
    );
  }
  for (const [a, b, path, note] of links) {
    const pair = [a, b].sort((x, y) => x - y).join("–");
    assert(a !== b && a in positions && b in positions, title + " missing or invalid endpoint " + pair);
    assert(!pairs.has(pair), "Duplicate relationship " + pair);
    pairs.add(pair);
    assert(
      note.trim() && /^C(?:\d+ ){3}\d+(?: \d+ \d+ C(?:\d+ ){3}\d+)*$/.test(path),
      "Check curve or note for " + pair,
    );
  }
}
console.log(people.length + " profiles, " + chapters.length + " maps, " + links.length + " connections verified");

for (const [a, b, note] of bridges) {
  const key = [a, b].sort((x, y) => x - y).join("–");
  assert(ids.has(a) && ids.has(b) && a !== b && !pairs.has(key) && note.trim(), "Invalid cross-map connection " + key);
  pairs.add(key);
}
for (const { title, steps } of flows) {
  const used = new Set();
  const periods = ["Ancient", "Late Antiquity", "Medieval", "Early Modern", "Modern"];
  let last = -1;
  for (const [id, label, summary] of steps) {
    assert(ids.has(id) && !used.has(id) && label.trim() && summary.trim(), title + " invalid step " + id);
    const current = periods.indexOf(peopleById.get(id).era);
    assert(current >= 0 && current >= last, title + " out-of-order period for " + id);
    last = current;
    // Follow buttons only point to later steps in the same flow.
    for (const [from, to, , , shared] of connectionsFor(id)) {
      if (from === id && !shared) assert(!used.has(to), title + " hides historical link " + from + " → " + to);
    }
    used.add(id);
  }
}
for (const { id, name } of people)
  assert(
    flows.some((f) => f.steps.some(([p]) => p === id)),
    "Missing flow for " + name + " (" + id + ")",
  );
console.log(flows.length + " flows, " + flows.flatMap((f) => f.steps).length + " entries verified");

const thinkerSlugs = new Set();
for (const p of people) {
  const s = thinkerSlug(p.name);
  assert(s && !thinkerSlugs.has(s), "Duplicate or empty thinker slug " + s);
  thinkerSlugs.add(s);
}
const mapSlugs = new Set();
for (const c of [fullTimeline, ...chapters]) {
  const s = mapSlug(c.title);
  assert(s && !mapSlugs.has(s), "Duplicate or empty map slug " + s);
  mapSlugs.add(s);
}
assert.equal(Object.keys(fullTimeline.positions).length, people.length, "Full Timeline must include every thinker");
assert.deepEqual(
  fullTimeline.rows.flat().sort((a, b) => a - b),
  Object.keys(fullTimeline.positions).map(Number),
  "Full Timeline mobile and desktop IDs must match",
);
for (const [id, [x, y]] of Object.entries(fullTimeline.positions)) {
  assert(
    ids.has(+id) && x >= 50 && x <= fullTimeline.width - 50 && y >= 50 && y <= fullTimeline.height - 50,
    "Full Timeline invalid position for " + id,
  );
}
for (const [a, b, path, note] of fullTimeline.links) {
  assert(
    a !== b && a in fullTimeline.positions && b in fullTimeline.positions,
    "Full Timeline invalid link endpoint " + a + "-" + b,
  );
  assert(note.trim() && /^C(?:\d+ ){3}\d+$/.test(path), "Full Timeline invalid curve or note for " + a + "-" + b);
}
const flowSlugs = new Set();
for (const f of flows) {
  const s = flowSlug(f.theme);
  assert(s && !flowSlugs.has(s), "Duplicate or empty flow slug " + s);
  flowSlugs.add(s);
}
console.log(
  thinkerSlugs.size + " thinker slugs, " + mapSlugs.size + " map slugs, " + flowSlugs.size + " flow slugs verified",
);

for (const p of people) {
  const entry = reading[p.id];
  assert(entry?.[0].trim() && entry[1].trim(), "Missing or incomplete reading guide for " + p.name);
}
for (const key of Object.keys(reading)) {
  assert(ids.has(+key), "Orphan reading entry " + key);
}
for (const [key, [quote, cite, url]] of Object.entries(excerpts)) {
  assert(ids.has(+key), "Orphan excerpt entry " + key);
  assert(quote.trim() && cite.trim() && new URL(url).protocol === "https:", "Invalid excerpt for " + key);
}
for (const [key, alt] of Object.entries(names)) {
  assert(ids.has(+key) && alt.trim(), "Invalid alternate name for " + key);
}
for (const [term, body, id] of glossary) {
  assert(term.trim() && body.trim() && ids.has(id), "Invalid glossary entry " + term);
}
for (const j of journeys) {
  assert(
    j.question.trim() && j.start.trim() && j.end.trim() && j.steps.length >= 2,
    "Incomplete journey " + j.question,
  );
  for (const [id, prompt] of j.steps) {
    assert(ids.has(id) && prompt.trim(), "Invalid journey step " + id + " in " + j.question);
  }
}
for (const m of [fullTimeline, ...chapters]) {
  const pts = Object.entries(m.positions);
  for (let i = 0; i < pts.length; i++) {
    for (let j = i + 1; j < pts.length; j++) {
      const [idA, [x1, y1]] = pts[i];
      const [idB, [x2, y2]] = pts[j];
      const dx = x1 - x2;
      const dy = y1 - y2;
      assert(dx * dx + dy * dy >= 22500, `${m.title} portrait collision between ${idA} and ${idB}`);
    }
  }
}
console.log(
  journeys.length +
    " journeys, " +
    Object.keys(reading).length +
    " reading guides, " +
    glossary.length +
    " glossary terms verified",
);

// Compare what readers can explore in each view, ignoring only curve geometry.
function relationship([from, to, , note, shared]) {
  return [from, to, note, Boolean(shared)];
}
assert.deepEqual(
  fullTimeline.links.map(relationship),
  links.map(relationship),
  "Timeline relationships must retain the atlas direction, evidence and kind",
);
for (const { id, name } of people) {
  const focus = neighborhood(id);
  const adjacent = links.filter(([a, b]) => a === id || b === id);
  assert.deepEqual(focus.links.map(relationship), adjacent.map(relationship), name + ": incomplete focus map");
  assert.deepEqual(
    focus.rows.flat().sort((a, b) => a - b),
    Object.keys(focus.positions).map(Number),
    name + ": focus map mobile and desktop IDs differ",
  );
  const bytes = readFileSync(`public/portraits/${id}.webp`);
  assert(
    bytes.toString("ascii", 0, 4) === "RIFF" &&
      bytes.toString("ascii", 8, 12) === "WEBP" &&
      bytes.readUInt32LE(4) + 8 === bytes.length,
    name + ": invalid or truncated WebP portrait",
  );
}

function uniqueLabels(labels, kind) {
  const used = new Set();
  for (const label of labels) {
    const key = label.normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ");
    assert(key && !used.has(key), `Empty or duplicate ${kind}: ${label}`);
    used.add(key);
  }
}
uniqueLabels(
  glossary.map(([term]) => term),
  "glossary term",
);
uniqueLabels(
  journeys.map((j) => j.question),
  "journey question",
);
uniqueLabels(
  Object.values(reading).map(([, prompt]) => prompt),
  "reading prompt",
);
uniqueLabels(
  flows.map((f) => f.title),
  "flow title",
);
for (const journey of journeys) {
  const steps = journey.steps.map(([id]) => id);
  assert.equal(new Set(steps).size, steps.length, journey.question + ": repeated thinker");
}
for (const flow of flows) assert(flow.question.trim() && flow.steps.length >= 2, "Incomplete flow: " + flow.title);

console.log(`${people.length} focus maps and portraits agree with the atlas`);

for (const { theme } of flows) {
  assert.equal(branches.filter((b) => b.category === theme).length, 15, theme + " branch count");
}
const branchIds = new Set(branches.map((b) => b.id));
assert.equal(branchIds.size, branches.length);
assert.deepEqual(new Set(Object.keys(developments)), branchIds, "Each branch needs one development guide");
assert.deepEqual(new Set(Object.keys(questions)), branchIds);
assert.equal(new Set(Object.values(questions)).size, branches.length);
assert.equal(new Set(routes.map((route) => route.id)).size, routes.length);
for (const { id, stops } of routes) {
  assert(stops.length >= 2 && slugify(id) === id, id);
  assert.equal(new Set(stops.map((s) => s.work[0])).size, stops.length, id);
  for (const { work, title, text } of stops) {
    assert(branchIds.has(work[0]) && title && text && new URL(workUrl(work)).protocol === "https:", id);
  }
}
for (const [key, [challenge, response, open, source, reply]] of Object.entries(exchanges)) {
  const [id, current] = key.split("/");
  const branch = branches.find((b) => b.id === id);
  assert(
    [...branch.sources, ...branch.offshoots].some((c) => slugify(c.name) === current),
    key,
  );
  assert(challenge && response && open.endsWith("?"), key);
  for (const ref of [source, reply]) assert(!ref || ref === "hegel" || branchIds.has(ref), key);
}
const datedBranches = new Set();
for (const [question, ...works] of histories) {
  assert(question.endsWith("?") && works.length >= 2, question);
  for (const work of works) {
    const [id, date, author, title] = work;
    assert(!datedBranches.has(id) && date && author && title, id);
    assert.equal(new URL(workUrl(work)).protocol, "https:", id);
    datedBranches.add(id);
  }
}
assert.deepEqual(datedBranches, branchIds);
assert.equal(new Set(debates.map((d) => d[2])).size, debates.length);
assert.equal(new Set(debates.map(([a, b]) => [a, b].sort().join("/"))).size, debates.length);
for (const [a, b, question, left, right] of debates) {
  assert(branchIds.has(a) && branchIds.has(b) && a !== b && question.endsWith("?") && left && right, question);
}
for (const branch of branches) {
  assert(relatedBranches(branch).length, "No related branch for " + branch.name);
  assert(questions[branch.id].endsWith("?"), branch.id);
  const currents = [...branch.sources, ...branch.offshoots];
  const guide = developments[branch.id];
  assert(guide?.steps.length >= 2, branch.id);
  const names = currents.map((item) => item.name).sort();
  assert.deepEqual(Object.keys(guide.relations).sort(), names, branch.id);
  assert.deepEqual(guide.steps.flatMap((step) => step.slice(2)).sort(), names, branch.id);
  assert(branch.sources.length && branch.offshoots.length && bankLabels(branch.id).length === 2);
  assert(
    [...Object.values(guide.changes), ...Object.values(guide.relations), ...guide.steps.flat()].every((s) => s.trim()),
  );
  const slugs = new Set(currents.map((item) => slugify(item.name)));
  assert(!slugs.has("trace-works") && ![...slugs].some((s) => s.startsWith("debate-")), branch.id);
  assert(slugs.size === currents.length && !slugs.has(""), branch.id);
  assert(branch.thinkers?.length, branch.id);
  for (const item of [branch, ...currents]) {
    for (const id of item.thinkers ?? []) assert(peopleById.has(id) && reading[id], item.name);
  }
}
assert.equal(new Set(trails.map((t) => t.id)).size, trails.length);
for (const trail of trails) {
  assert.equal(trail.bridges.length, trail.steps.length - 1);
  assert.equal(new Set(trail.steps).size, trail.steps.length);
  for (const id of trail.steps) assert(branchIds.has(id), id);
}
for (const [a, b, note] of contrasts) {
  assert(branchIds.has(a) && branchIds.has(b) && a !== b && note, a + " / " + b);
}
assert.equal(connectionsFor.historicalCycleCount(), 0, "Historical connections must be acyclic");
const { cycles, maxDepth } = connectionsFor.topologicalDepths();
assert.equal(cycles, 0, "Topological depth pass must find 0 historical cycles");
assert.equal(connectionsFor.connectedComponents().length, 1, "Thinker atlas must form a single connected graph");
assert.equal(branchGraph.connectedComponents().length, 1, "Branches of thought must form a single connected graph");
const atlasBridges = connectionsFor.bridgeEdges();
assert(decks.length > 0, "Symposium decks must not be empty");
let symposiumClues = 0;
for (const [theme, clues] of decks) {
  assert(theme.trim(), "Empty symposium deck theme");
  const entries = Object.entries(clues);
  assert(entries.length >= 3, `Symposium deck "${theme}" needs at least 3 entries`);
  for (const [id, clue] of entries) {
    assert(ids.has(Number(id)), `Unknown thinker ID ${id} in symposium deck "${theme}"`);
    assert(clue.trim(), `Empty clue for thinker ${id} in symposium deck "${theme}"`);
    symposiumClues++;
  }
}
console.log(
  branches.length,
  "branches,",
  trails.length,
  "branch journeys,",
  decks.length,
  `symposium decks (${symposiumClues} clues), 1 atlas component verified (0 historical cycles, max depth ${maxDepth}, ${atlasBridges.length} bridge edges)`,
);

assert.equal(amazonTag, "philosoflow-20");
assert.equal(amazonDisclosure, "As an Amazon Associate I earn from qualifying purchases.");
assert.equal(amazonUrl("Plato Republic"), "https://www.amazon.com/s?k=Plato+Republic&tag=philosoflow-20");
for (const book of books) {
  assert.equal(new URL(book.url).protocol, "https:", book.name);
  assert(
    book.topics.every((topic) => branchIds.has(topic)),
    book.name,
  );
  assert(
    book.ids.every((id) => people.some((p) => p.id === id)),
    book.name,
  );
  if (book.amazon) {
    const amazon = new URL(book.amazon);
    assert.equal(amazon.protocol, "https:", book.name);
    assert.equal(amazon.hostname, "www.amazon.com", book.name);
    assert.equal(amazon.searchParams.get("tag"), amazonTag, book.name);
    assert.equal([...amazon.searchParams.keys()].at(-1), "tag", book.name);
    assert(amazon.searchParams.get("k")?.trim(), book.name);
  }
}
for (const work of histories.flatMap(([, ...items]) => items)) {
  const amazon = amazonWorkUrl(work);
  assert(amazon, work[0]);
  assert.equal(new URL(amazon).searchParams.get("tag"), amazonTag, work[0]);
}
assert.equal(books.find((book) => book.key === "reading:26")?.url.includes("Augustine"), true);
assert.equal(books.find((book) => book.key === "reading:12")?.amazon, undefined);
for (const pick of picks.values()) {
  const matches = recommend([pick]);
  assert(matches.length, pick.key);
  assert(
    matches.every(({ book, reasons }) => book.key !== pick.key && reasons.length > 0),
    pick.key,
  );
  assert.equal(new Set(matches.map(({ book }) => book.key)).size, matches.length, pick.key);
}
assert.equal(search("The Republic", [])[0].name, "Republic");
assert.equal(search("Soren Kierkegaard", [])[0].name, "Søren Kierkegaard");
const stoicism = picks.get("branch:stoicism");
const marcus = picks.get("thinker:106");
assert.equal(recommend([stoicism, marcus])[0].book.name, "Meditations");
assert(recommend([stoicism], true).every(({ book }) => !book.topics.includes("stoicism")));
assert(recommend([marcus], true).every(({ book }) => !book.ids.includes(106)));
assert.equal(recommend([picks.get("branch:induction")])[0].book.guide, "/branches/induction/");
console.log(`${picks.size} Discover choices and ${books.length} readings verified`);
