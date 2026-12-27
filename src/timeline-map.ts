import { people, links, byId, type Chapter, type Person } from "./data.ts";

export type TimelineEraBand = {
  name: string;
  years: string;
  startX: number;
  endX: number;
};

export type TimelineTick = {
  x: number;
  label: string;
};

export type FullTimelineMap = Chapter & {
  width: number;
  height: number;
  eras: TimelineEraBand[];
  ticks: TimelineTick[];
  isFullTimeline: true;
};

const ERA_ORDER = [
  { name: "Ancient", years: "c. 1300 BCE – 50 CE" },
  { name: "Late Antiquity", years: "200 – 550 CE" },
  { name: "Medieval", years: "600 – 1350" },
  { name: "Early Modern", years: "1470 – 1800" },
  { name: "Modern", years: "1750 – present" },
] as const;

const ROW_YS = [164, 354, 544] as const;
const COL_STEP = 224;
const ERA_GAP = 96;
const PAD_LEFT = 140;
const PAD_RIGHT = 150;
const CANVAS_HEIGHT = 680;

function sortYear(date: string): number {
  const s = date.toLowerCase();
  const isBce = s.includes("bce");

  // Mixed BCE–CE range, e.g. "c. 20 BCE–50 CE"
  const mixed = s.match(/(\d+)\s*bce\s*[–-]\s*(\d+)\s*ce/);
  if (mixed) return -Number(mixed[1]);

  // Century patterns, e.g. "trad. 10th c. BCE", "early 5th c. BCE", "5th–4th c. BCE", "7th c."
  const cent = s.match(
    /(\d+)(?:st|nd|rd|th)(?:[–-](\d+)(?:st|nd|rd|th))?\s*c\./,
  );
  if (cent) {
    const c1 = Number(cent[1]);
    const c2 = cent[2] ? Number(cent[2]) : c1;
    const avg = (c1 + c2) / 2;
    let yr = isBce ? -(avg * 100 - 40) : avg * 100 - 60;
    if (s.includes("early")) yr -= 30;
    if (s.includes("late")) yr += 30;
    return Math.round(yr);
  }

  // Death-only date, e.g. "d. 233 BCE"
  const death = s.match(/d\.\s*(\d+)/);
  if (death) {
    const n = Number(death[1]);
    return isBce ? -(n + 45) : n - 45;
  }

  // Explicit lifespan range, e.g. "1872–1970" -> use birth year so teachers precede students
  const range = s.match(/(\d+)\s*[–-]\s*(\d+)/);
  if (range) {
    const start = Number(range[1]);
    return isBce ? -start : start;
  }

  // Single year, e.g. "c. 760 BCE"
  const single = s.match(/(\d+)/);
  if (single) {
    const n = Number(single[1]);
    return isBce ? -n : n;
  }
  return 0;
}

function formatTickYear(year: number): string {
  if (year < 0) {
    const rounded = Math.round(Math.abs(year) / 50) * 50 || 50;
    return `${rounded} BCE`;
  }
  if (year < 1000) {
    const rounded = Math.round(year / 50) * 50 || 50;
    return `${rounded} CE`;
  }
  if (year < 1800) {
    return String(Math.round(year / 25) * 25);
  }
  return String(Math.round(year / 10) * 10);
}

function lanePreference(p: Person): number {
  if (
    p.tradition === "Chinese" ||
    p.tradition === "South Asian" ||
    p.tradition === "Korean" ||
    p.tradition === "Japanese" ||
    p.tradition === "Hebrew"
  ) {
    return 2;
  }
  return 0;
}

function assignRows(chunk: Person[]): [number, Person][] {
  // Place Western traditions toward upper rows (0, 1) and Hebrew/Asian toward lower row (2)
  const ordered = [...chunk].sort(
    (a, b) => lanePreference(a) - lanePreference(b) || a.id - b.id,
  );
  if (ordered.length === 1) {
    const row = lanePreference(ordered[0]) === 2 ? 2 : 1;
    return [[row, ordered[0]]];
  }
  if (ordered.length === 2) {
    const firstIsLower = lanePreference(ordered[0]) === 2;
    const secondIsLower = lanePreference(ordered[1]) === 2;
    if (firstIsLower && secondIsLower) {
      return [
        [1, ordered[0]],
        [2, ordered[1]],
      ];
    }
    if (!firstIsLower && secondIsLower) {
      return [
        [0, ordered[0]],
        [2, ordered[1]],
      ];
    }
    return [
      [0, ordered[0]],
      [1, ordered[1]],
    ];
  }
  return [
    [0, ordered[0]],
    [1, ordered[1]],
    [2, ordered[2]],
  ];
}

function buildCurve(
  fx: number,
  fy: number,
  tx: number,
  ty: number,
): string {
  const dx = tx - fx;
  const dy = ty - fy;

  // Same column: arc cleanly to the right around the portrait
  if (Math.abs(dx) < 12) {
    const bulge = fx + 84;
    return `C${bulge} ${Math.round(fy + dy * 0.25)} ${bulge} ${Math.round(ty - dy * 0.25)}`;
  }

  // Same row (or nearly same row)
  if (Math.abs(dy) < 42) {
    if (Math.abs(dx) <= COL_STEP + 30) {
      const mid = Math.round((fx + tx) / 2);
      return `C${mid} ${fy} ${mid} ${ty}`;
    }
    // Arc above for top/middle rows, below for bottom row so curves clear intervening portraits
    const arc = Math.min(108, Math.round(58 + Math.abs(dx) * 0.032));
    const dir = fy > 440 ? 1 : -1;
    const x1 = Math.round(fx + dx * 0.28);
    const x2 = Math.round(tx - dx * 0.28);
    const cy = Math.round((fy + ty) / 2 + dir * arc);
    return `C${x1} ${cy} ${x2} ${cy}`;
  }

  // Different rows: smooth S-curve
  const x1 = Math.round(fx + dx * 0.42);
  const x2 = Math.round(tx - dx * 0.42);
  return `C${x1} ${fy} ${x2} ${ty}`;
}

function createFullTimeline(): FullTimelineMap {
  const positions: Record<number, [number, number]> = {};
  const eras: TimelineEraBand[] = [];
  const ticks: TimelineTick[] = [];
  const rows: number[][] = [];
  const chronologicalIds: number[] = [];

  let cursorX = PAD_LEFT;
  let colIndex = 0;

  for (let eraIdx = 0; eraIdx < ERA_ORDER.length; eraIdx++) {
    const { name, years } = ERA_ORDER[eraIdx];
    const eraPeople = people
      .filter((p) => p.era === name)
      .sort((a, b) => sortYear(a.date) - sortYear(b.date) || a.id - b.id);

    const startX = cursorX - Math.round(COL_STEP / 2) + 20;
    let lastTickX = -Infinity;
    let lastTickLabel = "";

    for (let i = 0; i < eraPeople.length; i += 3) {
      const chunk = eraPeople.slice(i, i + 3);
      const assigned = assignRows(chunk);
      const stagger = colIndex % 2 === 1 ? 14 : -10;

      for (const [row, p] of assigned) {
        positions[p.id] = [cursorX, ROW_YS[row] + stagger];
        chronologicalIds.push(p.id);
      }

      const tickLabel = formatTickYear(sortYear(chunk[0].date));
      if (cursorX - lastTickX >= COL_STEP * 1.8 && tickLabel !== lastTickLabel) {
        ticks.push({ x: cursorX, label: tickLabel });
        lastTickX = cursorX;
        lastTickLabel = tickLabel;
      }

      cursorX += COL_STEP;
      colIndex += 1;
    }

    const endX = cursorX - Math.round(COL_STEP / 2) - 20;
    eras.push({ name, years, startX, endX });

    if (eraIdx < ERA_ORDER.length - 1) {
      cursorX += ERA_GAP;
    }
  }

  // Mobile vertical rows in chronological order (2 per row)
  for (let i = 0; i < chronologicalIds.length; i += 2) {
    rows.push(chronologicalIds.slice(i, i + 2));
  }

  // Build curves for every link in the dataset
  const seen = new Set<string>();
  const timelineLinks: Chapter["links"] = [];
  for (const [a, b, , note, shared] of links) {
    if (!(a in positions) || !(b in positions)) continue;
    const key = a < b ? `${a}-${b}` : `${b}-${a}`;
    if (seen.has(key)) continue;
    seen.add(key);

    const [fx, fy] = positions[a];
    const [tx, ty] = positions[b];
    timelineLinks.push([a, b, buildCurve(fx, fy, tx, ty), note, shared]);
  }

  const width = cursorX - COL_STEP + PAD_RIGHT;

  return {
    title: "Full Timeline",
    positions,
    links: timelineLinks,
    rows,
    routes: {},
    width,
    height: CANVAS_HEIGHT,
    eras,
    ticks,
    isFullTimeline: true,
  };
}

export const fullTimeline: FullTimelineMap = createFullTimeline();
export const fullTimelinePeopleCount = Object.keys(fullTimeline.positions).length;
export const byTimelineId = byId;
