import { amazonBookUrl, amazonWorkUrl } from "./amazon.ts";
import { histories, historyByBranch, type Work, workUrl } from "./branch-history.ts";
import { categories } from "./categories.ts";
import { byId, people } from "./data.ts";
import { connectionsFor } from "./graph.ts";
import { reading } from "./reading.ts";
import { branchPath, slugify, thinkerPath } from "./slugs.ts";
import { branches } from "./traditions.ts";

export const limit = 5;
type Pick = {
  key: string;
  name: string;
  kind: "Thinker" | "Philosophy" | "Work";
  detail: string;
  ids: number[];
  search: string;
};
type Book = Pick & {
  question: string;
  topics: string[];
  url: string;
  action: string;
  guide: string;
  amazon?: string;
};
export const picks = new Map<string, Pick>();
export const books: Book[] = [];
const normalize = (s: string) => slugify(s).replaceAll("-", "");
function add(key: string, name: string, kind: Pick["kind"], detail: string, ids: number[], extra = ""): Pick {
  const pick = { key, name, kind, detail, ids, search: normalize([name, extra].join(" ")) };
  picks.set(key, pick);
  return pick;
}
for (const p of people) add(`thinker:${p.id}`, p.name, "Thinker", p.school, [p.id], p.aliases);

// A profile can point to a witness or a traditional text. Keep its original
// credit and use these IDs for connections only, never to infer authorship.
const subjects: Record<string, number[]> = {
  "zeno-s-paradoxes": [127, 7],
  atomism: [23, 130, 7],
  "no-self": [66],
  "buddhist-ethics": [66],
  cynicism: [17, 18, 19],
  "stoic-logic": [22, 20],
  confucianism: [57],
  mohism: [60],
  "school-of-names": [158],
  daoism: [63],
  stoicism: [105],
};
// Merge sections of the same book, retaining all its topic connections.
const sameBook: Record<string, string> = {
  rationalism: "dualism",
  induction: "causation",
  "natural-law": "thomism",
  "zeno-s-paradoxes": "aristotelianism",
  "stoic-logic": "cynicism",
};
const titles: Record<string, string> = {
  aristotelianism: "Physics",
  causation: "An Enquiry Concerning Human Understanding",
  thomism: "Summa Theologiae",
  cynicism: "Lives of Eminent Philosophers",
};
const grouped = new Map<string, Work[]>();
for (const [, ...works] of histories)
  for (const work of works) {
    const key = sameBook[work[0]] ?? work[0];
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key)!.push(work);
  }
for (const [id, works] of grouped) {
  const work = works.find((w) => w[0] === id)!;
  const [, date, author, title, edition] = work;
  const ids = [
    ...new Set(works.flatMap(([topic, , credit]) => subjects[topic] ?? [people.find((p) => p.name === credit)!.id])),
  ];
  if (id === "cynicism") ids.push(134); // Aristippus appears in Book II of the same collection.
  const credit = id === "cynicism" ? "Diogenes Laertius" : author;
  const pick = add(`work:${id}`, titles[id] ?? title, "Work", `${credit} · ${date}`, ids, credit);
  books.push({
    ...pick,
    topics: works.map((w) => w[0]),
    question: historyByBranch.get(id)!.question,
    guide: branchPath(id),
    url: workUrl(work),
    action: edition ? "Open edition" : "Find in a library",
    amazon: amazonWorkUrl(work),
  });
}

// Profiles whose starting passage is already represented above. A different
// work by the same thinker (e.g. Sartre's lecture) remains a separate choice.
const covered = new Set([
  134, 4, 6, 7, 25, 212, 30, 127, 23, 130, 186, 33, 144, 34, 167, 66, 68, 226, 136, 35, 38, 177, 114, 118, 120, 121,
  124, 24, 105, 17, 18, 19, 20, 57, 64, 40, 126, 60, 32, 44, 122, 172, 264, 204, 201, 42, 91, 74, 55, 197, 198, 70, 47,
  158, 63, 49, 163, 164,
]);
const related: Record<number, string[]> = {
  39: ["social-contract", "republicanism"],
  43: ["idealism"],
  53: ["feminism", "existentialism"],
  62: ["daoism"],
  104: ["stoicism"],
  106: ["stoicism"],
  115: ["phenomenology"],
  116: ["existentialism"],
};
const shortTitles: Record<number, string> = {
  0: "Aristotle, Metaphysics",
  3: "Plato, Apology",
  26: "Confessions",
  39: "The Social Contract",
  43: "Phenomenology of Spirit",
  46: "Fear and Trembling",
  48: "On the Genealogy of Morality",
  51: "Philosophical Investigations",
  52: "The Souls of Black Folk",
  53: "The Second Sex",
  54: "The Human Condition",
  62: "Daodejing",
  104: "Moral Letters to Lucilius",
  106: "Meditations",
  115: "Being and Time",
  117: "The Myth of Sisyphus",
};
for (const p of people) {
  if (covered.has(p.id)) continue;
  const [passage, question] = reading[p.id];
  const ids = p.id === 0 ? [0, 4, 7] : p.id === 3 ? [3, 6] : [p.id];
  const pick = add(
    `reading:${p.id}`,
    shortTitles[p.id] ?? passage,
    "Work",
    p.id === 0 ? "On Thales and the Pythagoreans" : `Reading for ${p.name}`,
    ids,
    p.name,
  );
  const url =
    p.id === 106
      ? "https://www.gutenberg.org/ebooks/2680"
      : shortTitles[p.id]
        ? `https://search.worldcat.org/search?q=${encodeURIComponent(
            pick.name.toLowerCase().includes(p.name.toLowerCase()) ? pick.name : `${pick.name} ${p.name}`,
          )}`
        : p.url;
  books.push({
    ...pick,
    topics: related[p.id] ?? [],
    question,
    guide: thinkerPath(p.name),
    url,
    action: p.id === 106 ? "Open edition" : shortTitles[p.id] ? "Find in a library" : "Further reading",
    amazon: amazonBookUrl({ key: pick.key, name: pick.name, detail: pick.detail, url, ids }),
  });
}
for (const b of branches) {
  const ids = [
    ...new Set([
      ...(b.thinkers ?? []),
      ...books
        .filter((w) => w.topics.includes(b.id))
        .flatMap((w) => (w.key.startsWith("work:") ? (subjects[b.id] ?? w.ids) : w.ids)),
    ]),
  ];
  add(`branch:${b.id}`, b.name, "Philosophy", b.category, ids, b.id);
}

for (const { theme, title, question } of categories) {
  const ids = branches.filter((b) => b.category === theme).flatMap((b) => picks.get(`branch:${b.id}`)!.ids);
  add(`category:${theme}`, title, "Philosophy", question, [...new Set(ids)], theme);
}

// Include schools named on profiles even when they have no separate branch page.
for (const p of people) {
  const slug = slugify(p.school);
  if (branches.some((b) => slugify(b.name) === slug)) continue;
  const key = `school:${slug}`;
  const school = picks.get(key) ?? add(key, p.school, "Philosophy", "School or topic", []);
  school.ids.push(p.id);
}

export function search(query: string, selected: Pick[]) {
  const q = normalize(query.trim().replace(/^(The|An|A) +(?=\S)/i, ""));
  if (!q) return [];
  function rank(p: Pick) {
    const label = normalize(p.name.replace(/^(The|An|A) /, ""));
    return label === q ? 0 : label.startsWith(q) ? 1 : label.includes(q) ? 2 : 3;
  }
  return [...picks.values()]
    .filter((p) => !selected.includes(p) && p.search.includes(q))
    .sort((a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name))
    .slice(0, 12);
}

export function recommend(selected: Pick[], outside = false) {
  const excluded = new Set(selected.map((p) => p.key));
  const sources = new Set(selected.flatMap((p) => p.ids));
  // Score only the strongest connection per pick, so a large school can't
  // outweigh several independent interests just by having many members.
  const matches = selected.map((p) => {
    const neighbors = new Map<number, string>();
    for (const id of p.ids) for (const [a, b, , note] of connectionsFor(id)) neighbors.set(a === id ? b : a, note);
    const topics = books.find((w) => w.key === p.key)?.topics ?? [];
    const threads = histories.filter(([, ...ws]) => ws.some(([t]) => topics.includes(t) || `branch:${t}` === p.key));
    return (w: Book) => {
      if (w.topics.some((t) => `branch:${t}` === p.key)) return { score: 12, reason: p.name };
      if (p.key.startsWith("category:") && w.topics.some((t) => picks.get(`branch:${t}`)?.detail === p.key.slice(9)))
        return { score: 10, reason: p.name };
      const shared = w.ids.find((id) => p.ids.includes(id));
      if (shared !== undefined)
        return { score: p.kind === "Thinker" ? 12 : 8, reason: `Read alongside ${byId(shared).name}` };
      const topic = w.topics.find((t) => topics.includes(t));
      if (topic) return { score: 7, reason: picks.get(`branch:${topic}`)!.name };
      const neighbor = w.ids.find((id) => neighbors.has(id));
      if (neighbor !== undefined) return { score: 4, reason: neighbors.get(neighbor)! };
      const thread = threads.find(([, ...ws]) => ws.some(([t]) => w.topics.includes(t)));
      if (thread) return { score: 3, reason: thread[0] };
    };
  });
  return books
    .flatMap((book) => {
      if (excluded.has(book.key) || (outside && book.ids.some((id) => sources.has(id)))) return [];
      const topic = book.topics.find((t) => excluded.has(`branch:${t}`));
      if (topic && topic !== book.topics[0]) {
        const { work, question } = historyByBranch.get(topic)!;
        book = {
          ...book,
          question,
          guide: branchPath(topic),
          url: workUrl(work),
          action: work[4] ? "Open edition" : "Find in a library",
          amazon: amazonWorkUrl(work),
        };
      }
      const hits = matches.map((match) => match(book)).filter((hit) => hit !== undefined);
      return hits.length
        ? [{ book, score: hits.reduce((sum, h) => sum + h.score, 0), reasons: [...new Set(hits.map((h) => h.reason))] }]
        : [];
    })
    .sort((a, b) => b.score - a.score);
}
