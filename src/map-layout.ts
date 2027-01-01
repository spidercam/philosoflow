import { byId, type Chapter } from "./data.ts";
import { connectionsFor } from "./graph.ts";

export function neighborhood(id: number): Chapter {
  const positions: Chapter["positions"] = { [id]: [700, 300] };
  const adjacent = connectionsFor(id);
  const ids = adjacent.map(([a, b]) => (a === id ? b : a));
  ids.forEach((n, i) => {
    const angle = (2 * Math.PI * i) / ids.length;
    positions[n] = [Math.round(700 + 455 * Math.cos(angle)), Math.round(300 + 214 * Math.sin(angle))];
  });
  return {
    title: byId(id).name,
    positions,
    rows: [[id], ...ids.flatMap((_, i) => (i % 2 ? [] : [ids.slice(i, i + 2)]))],
    routes: {},
    links: adjacent.map(([a, b, , note, d]) => {
      const [x, y] = positions[a],
        [u, v] = positions[b];
      return [a, b, `C${x} ${y} ${(x + u) / 2} ${(y + v) / 2}`, note, d];
    }),
  };
}

export function phonePath(x: number, y: number, u: number, v: number, lane = 0) {
  if (y === v) return `M${x} ${y}H${u - Math.sign(u - x) * 49}`;
  const dir = Math.sign(v - y);
  if (Math.abs(v - y) > 190 || dir < 0) {
    // Use the gutters between columns for long links. Enter from the side
    // to avoid drawing lines through a portrait or its caption.
    const mid = 186 + (lane % 5) * 7;
    const start = x === 200 ? y + dir * 105 : y;
    const end = u === 200 ? v - dir * (dir > 0 ? 49 : 101) : v;
    return `M${x} ${start} Q${mid} ${start} ${mid} ${start + dir * 32} V${end - dir * 32} Q${mid} ${end} ${u === 200 ? u : u - Math.sign(u - mid) * 49} ${end}`;
  }
  return `M${x} ${y + 95} C${x} ${y + 130} ${u} ${v - 82} ${u} ${v - 49}`;
}

const challenges = new Set([
  "138-141",
  "218-217",
  "73-227",
  "84-265",
  "33-144",
  "35-146",
  "33-174",
  "99-31",
  "30-99",
  "28-108",
  "93-30",
  "33-94",
  "178-308",
  "100-110",
  "45-271",
  "115-79",
  "64-83",
  "72-288",
  "66-289",
  "166-181",
  "40-194",
  "172-201",
  "35-219",
  "290-280",
  "122-281",
  "280-282",
  "33-297",
  "45-311",
  "55-311",
  "275-311",
  "55-312",
  "55-172",
  "116-167",
  "123-124",
  "96-43",
  "116-117",
  "179-51",
  "310-309",
  "313-314",
  "266-267",
  "286-285",
  "285-74",
  "290-291",
  "161-279",
  "278-277",
  "262-264",
  "249-250",
  "7-251",
  "251-252",
  "211-251",
  "234-241",
  "240-241",
  "64-243",
  "243-244",
  "244-245",
  "70-224",
  "224-71",
  "64-233",
  "27-218",
  "216-30",
  "221-168",
  "50-182",
  "33-189",
  "44-191",
  "55-197",
  "49-184",
  "180-206",
  "55-198",
  "55-202",
  "38-177",
  "178-42",
  "36-176",
  "115-168",
  "33-145",
  "152-45",
  "151-152",
  "151-45",
  "165-166",
  "127-7",
  "6-7",
  "27-28",
  "34-36",
  "35-37",
  "32-39",
  "39-42",
  "33-35",
  "40-43",
  "43-46",
  "64-65",
  "60-59",
  "58-59",
  "72-73",
  "46-89",
  "60-58",
  "35-36",
  "44-55",
  "56-86",
  "38-90",
  "224-72",
  "69-72",
  "323-324",
  "325-30",
  "98-325",
  "327-328",
  "326-329",
]);
const indirect = new Set([
  "67-285",
  "158-63",
  "259-61",
  "301-26",
  "302-14",
  "84-303",
  "9-14",
  "224-225",
  "57-242",
  "84-215",
  "7-270",
  "75-77",
  "157-63",
  "135-136",
  "75-238",
  "84-214",
  "0-1",
  "3-268",
  "43-292",
  "251-254",
  "25-257",
  "229-239",
  "58-243",
  "66-226",
  "233-65",
  "4-6",
  "12-13",
  "84-8",
  "25-26",
  "75-76",
  "66-76",
  "66-74",
  "58-81",
]);
export function relation(a: number, b: number, shared = false) {
  if (shared) return "Shared ideas";
  if (challenges.has(a + "-" + b)) return "Critique";
  return indirect.has(a + "-" + b) ? "Tradition & reception" : "Influence";
}

export function relationshipLabel(a: number, b: number, shared: boolean | undefined, viewer: number) {
  const source = viewer === a;
  switch (relation(a, b, shared)) {
    case "Shared ideas":
      return "Shared ideas";
    case "Critique":
      return source ? "Challenged by" : "Critiqued";
    case "Tradition & reception":
      return source ? "Received by" : "Draws on";
    default:
      return source ? "Influenced" : "Influenced by";
  }
}
