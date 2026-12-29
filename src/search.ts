import { chapters, type Person, people } from "./data.ts";
import { flows } from "./flows.ts";
import { connectionsFor } from "./graph.ts";
import { flowPath, mapPath, normalizeText, thinkerPath } from "./slugs.ts";
import { fullTimeline } from "./timeline-map.ts";

export type SearchResult =
  | {
      kind: "thinker";
      person: Person;
      href: string;
      score: number;
      context?: string;
    }
  | {
      kind: "map";
      index: number;
      title: string;
      subtitle: string;
      href: string;
      score: number;
      context?: string;
    }
  | {
      kind: "flow";
      index: number;
      title: string;
      subtitle: string;
      href: string;
      score: number;
      context?: string;
    };

type IndexedThinker = {
  person: Person;
  href: string;
  name: string;
  nameWords: string[];
  aliases: string;
  aliasWords: string[];
  school: string;
  meta: string;
  maps: { title: string; norm: string }[];
  flowConcepts: { label: string; norm: string }[];
  flowDescriptions: { text: string; norm: string }[];
  connectionNotes: { text: string; norm: string }[];
  summary: string;
  all: string;
};

type IndexedMap = {
  index: number;
  title: string;
  subtitle: string;
  href: string;
  titleNorm: string;
  titleWords: string[];
  all: string;
};

type IndexedFlow = {
  index: number;
  title: string;
  subtitle: string;
  href: string;
  themeNorm: string;
  titleNorm: string;
  questionNorm: string;
  all: string;
};

function regionExtras(tradition: string): string {
  if (tradition === "South Asian") return "Indian philosophy India";
  if (tradition === "Chinese") return "China";
  if (tradition === "Japanese") return "Japan";
  if (tradition === "Korean") return "Korea";
  return "";
}

const indexedThinkers: IndexedThinker[] = people.map((p) => {
  const name = normalizeText(p.name);
  const aliases = normalizeText(p.aliases);
  const school = normalizeText(p.school);
  const meta = normalizeText([p.tradition, p.era, p.date, regionExtras(p.tradition)].join(" "));
  const thinkerMaps = chapters
    .filter((c) => p.id in c.positions)
    .map((c) => ({ title: c.title, norm: normalizeText(c.title) }));
  const flowConcepts: { label: string; norm: string }[] = [];
  const flowDescriptions: { text: string; norm: string }[] = [];
  for (const f of flows) {
    for (const [id, concept, description] of f.steps) {
      if (id === p.id) {
        flowConcepts.push({
          label: `${f.theme}: ${concept}`,
          norm: normalizeText(`${concept} ${f.title} ${f.theme}`),
        });
        flowDescriptions.push({
          text: description,
          norm: normalizeText(description),
        });
      }
    }
  }
  const connectionNotes = connectionsFor(p.id).map(([, , , note]) => ({ text: note, norm: normalizeText(note) }));
  const summary = normalizeText(p.summary);

  const all = [
    name,
    aliases,
    school,
    meta,
    ...thinkerMaps.map((m) => m.norm),
    ...flowConcepts.map((c) => c.norm),
    ...flowDescriptions.map((d) => d.norm),
    ...connectionNotes.map((n) => n.norm),
    summary,
  ].join(" ");

  return {
    person: p,
    href: thinkerPath(p.name),
    name,
    nameWords: name.split(/[^a-z0-9]+/).filter(Boolean),
    aliases,
    aliasWords: aliases.split(/[^a-z0-9]+/).filter(Boolean),
    school,
    meta,
    maps: thinkerMaps,
    flowConcepts,
    flowDescriptions,
    connectionNotes,
    summary,
    all,
  };
});

const indexedMaps: IndexedMap[] = [fullTimeline, ...chapters].map((c, index) => {
  const count = Object.keys(c.positions).length;
  const titleNorm = normalizeText(c.title);
  const extra = index === 0 ? " all eras chronological overview" : "";
  return {
    index,
    title: c.title,
    subtitle: `Map · ${count} thinkers`,
    href: mapPath(c.title),
    titleNorm,
    titleWords: titleNorm.split(/[^a-z0-9]+/).filter(Boolean),
    all: normalizeText(`map chapter ${c.title}${extra}`),
  };
});

const indexedFlows: IndexedFlow[] = flows.map((f, index) => {
  const themeNorm = normalizeText(f.theme);
  const titleNorm = normalizeText(f.title);
  const questionNorm = normalizeText(f.question);
  return {
    index,
    title: `${f.theme} · ${f.title}`,
    subtitle: f.question,
    href: flowPath(f.theme),
    themeNorm,
    titleNorm,
    questionNorm,
    all: normalizeText(`flow branch ${f.theme} ${f.title} ${f.question}`),
  };
});

function excerptAround(original: string, token: string, maxLen = 78): string {
  const norm = normalizeText(original);
  const idx = norm.indexOf(token);
  if (idx < 0) return original.slice(0, maxLen);
  const start = Math.max(0, idx - 26);
  const end = Math.min(original.length, start + maxLen);
  const adjStart = start > 0 ? original.indexOf(" ", start) + 1 : 0;
  const safeStart = adjStart > 0 && adjStart < idx ? adjStart : start;
  let slice = original.slice(safeStart, end).trim();
  if (end < original.length) {
    const lastSpace = slice.lastIndexOf(" ");
    if (lastSpace > 30) slice = slice.slice(0, lastSpace);
    slice += "…";
  }
  return (safeStart > 0 ? "…" : "") + slice;
}

export function runSearch(rawQuery: string): SearchResult[] {
  const q = normalizeText(rawQuery).trim();
  if (!q) {
    return [
      ...indexedThinkers
        .map(({ person, href }) => ({
          kind: "thinker" as const,
          person,
          href,
          score: 0,
        }))
        .sort((a, b) => a.person.name.localeCompare(b.person.name, "en")),
      ...indexedMaps.map(({ index, title, subtitle, href }) => ({
        kind: "map" as const,
        index,
        title,
        subtitle,
        href,
        score: 0,
      })),
      ...indexedFlows.map(({ index, title, subtitle, href }) => ({
        kind: "flow" as const,
        index,
        title,
        subtitle,
        href,
        score: 0,
      })),
    ];
  }

  const tokens = q.split(/\s+/).filter(Boolean);
  const full = tokens.join(" ");
  const results: SearchResult[] = [];

  for (const t of indexedThinkers) {
    if (!tokens.every((tok) => t.all.includes(tok))) continue;

    let score = 0;
    if (t.name === full) score += 1200;
    else if (t.name.startsWith(full)) score += 750;
    else if (t.nameWords.some((w) => w === full)) score += 680;
    else if (t.nameWords.some((w) => w.startsWith(full))) score += 520;
    else if (t.aliasWords.some((w) => w === full)) score += 480;
    else if (t.aliasWords.some((w) => w.startsWith(full))) score += 380;

    let matchedName = false;
    let matchedAlias = false;
    let matchedSchool = false;
    let matchedFlowConcept: string | undefined;
    let matchedMap: string | undefined;
    let matchedSnippet: string | undefined;

    for (const tok of tokens) {
      if (t.nameWords.some((w) => w.startsWith(tok))) {
        score += 140;
        matchedName = true;
      } else if (t.name.includes(tok)) {
        score += 90;
        matchedName = true;
      } else if (t.aliasWords.some((w) => w.startsWith(tok))) {
        score += 110;
        matchedAlias = true;
      } else if (t.aliases.includes(tok)) {
        score += 75;
        matchedAlias = true;
      } else if (t.school.includes(tok)) {
        score += 60;
        matchedSchool = true;
      } else {
        const fc = t.flowConcepts.find((c) => c.norm.includes(tok));
        if (fc) {
          score += 50;
          if (!matchedFlowConcept) matchedFlowConcept = fc.label;
        } else {
          const mp = t.maps.find((m) => m.norm.includes(tok));
          if (mp) {
            score += 35;
            if (!matchedMap) matchedMap = mp.title;
          } else if (t.meta.includes(tok)) {
            score += 30;
          } else if (t.summary.includes(tok)) {
            score += 20;
            if (!matchedSnippet) matchedSnippet = excerptAround(t.person.summary, tok);
          } else {
            const fd = t.flowDescriptions.find((d) => d.norm.includes(tok));
            if (fd) {
              score += 18;
              if (!matchedSnippet) matchedSnippet = excerptAround(fd.text, tok);
            } else {
              const cn = t.connectionNotes.find((n) => n.norm.includes(tok));
              if (cn) {
                score += 14;
                if (!matchedSnippet) matchedSnippet = excerptAround(cn.text, tok);
              }
            }
          }
        }
      }
    }

    let context: string | undefined;
    if (!matchedName || tokens.length > 1) {
      if (matchedFlowConcept) context = `Flow · ${matchedFlowConcept}`;
      else if (matchedSchool) context = `School · ${t.person.school}`;
      else if (matchedAlias && t.person.aliases) context = `Also known as ${t.person.aliases}`;
      else if (matchedMap) context = `Map · ${matchedMap}`;
      else if (matchedSnippet) context = matchedSnippet;
    }

    results.push({
      kind: "thinker",
      person: t.person,
      href: t.href,
      score,
      context,
    });
  }

  for (const m of indexedMaps) {
    if (!tokens.every((tok) => m.all.includes(tok))) continue;
    let score = 0;
    if (m.titleNorm === full) score += 620;
    else if (m.titleNorm.startsWith(full)) score += 420;
    else if (m.titleWords.some((w) => w.startsWith(full))) score += 320;
    for (const tok of tokens) {
      if (m.titleWords.some((w) => w.startsWith(tok))) score += 90;
      else if (m.titleNorm.includes(tok)) score += 55;
      else score += 20;
    }
    results.push({
      kind: "map",
      index: m.index,
      title: m.title,
      subtitle: m.subtitle,
      href: m.href,
      score,
    });
  }

  for (const f of indexedFlows) {
    if (!tokens.every((tok) => f.all.includes(tok))) continue;
    let score = 0;
    if (f.themeNorm === full || f.titleNorm === full) score += 640;
    else if (f.themeNorm.startsWith(full) || f.titleNorm.startsWith(full)) score += 440;
    for (const tok of tokens) {
      if (f.themeNorm.startsWith(tok) || f.titleNorm.startsWith(tok)) score += 95;
      else if (f.themeNorm.includes(tok) || f.titleNorm.includes(tok)) score += 60;
      else if (f.questionNorm.includes(tok)) score += 35;
      else score += 20;
    }
    results.push({
      kind: "flow",
      index: f.index,
      title: f.title,
      subtitle: f.subtitle,
      href: f.href,
      score,
    });
  }

  results.sort((a, b) => b.score - a.score);
  return results;
}
