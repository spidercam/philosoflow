import { useEffect, useMemo, useRef, useState } from "react";
import { people, chapters, byId, type Chapter, type Person } from "./data";
import { fullTimeline, type FullTimelineMap } from "./timeline-map";

import { flows } from "./flows";
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  mapSlug,
  flowSlug,
  thinkerSlug,
  mapPath,
  flowPath,
  thinkerPath,
  truncateDescription,
} from "./slugs";
type MapEntry = Chapter | FullTimelineMap;
export const allMaps: MapEntry[] = [fullTimeline, ...chapters];
export const DEFAULT_MAP_INDEX = 0; // Full Timeline (Foundations sits right below it)
export function isFullTimelineMap(m: MapEntry): m is FullTimelineMap {
  return "isFullTimeline" in m && m.isFullTimeline;
}

type ParsedRoute =
  | { kind: "home"; chapterIndex: number; fromLegacyHash?: boolean }
  | { kind: "map"; chapterIndex: number; fromLegacyHash?: boolean }
  | { kind: "flow"; flowIndex: number; fromLegacyHash?: boolean }
  | { kind: "thinker"; person: Person; chapterIndex: number };

function parseLocation(pathname: string, hash: string): ParsedRoute {
  const clean = pathname.replace(/\/+$/, "") || "/";

  const mapMatch = clean.match(/^\/maps\/([^/]+)$/);
  if (mapMatch) {
    const idx = allMaps.findIndex((c) => mapSlug(c.title) === mapMatch[1]);
    if (idx >= 0) return { kind: "map", chapterIndex: idx };
  }

  const flowMatch = clean.match(/^\/flows\/([^/]+)$/);
  if (flowMatch) {
    const idx = flows.findIndex((f) => flowSlug(f.theme) === flowMatch[1]);
    if (idx >= 0) return { kind: "flow", flowIndex: idx };
  }

  const thinkerMatch = clean.match(/^\/thinkers\/([^/]+)$/);
  if (thinkerMatch) {
    const person = people.find((p) => thinkerSlug(p.name) === thinkerMatch[1]);
    if (person) {
      const chIdx = chapters.findIndex((c) => person.id in c.positions);
      return {
        kind: "thinker",
        person,
        chapterIndex: chIdx >= 0 ? chIdx + 1 : DEFAULT_MAP_INDEX,
      };
    }
  }

  if (hash && hash.length > 1) {
    const h = hash.slice(1).toLowerCase();
    const fIdx = flows.findIndex((f) => flowSlug(f.theme) === h);
    if (fIdx >= 0)
      return { kind: "flow", flowIndex: fIdx, fromLegacyHash: true };
    const mIdx = allMaps.findIndex((c) => mapSlug(c.title) === h);
    if (mIdx >= 0)
      return { kind: "map", chapterIndex: mIdx, fromLegacyHash: true };
  }

  return { kind: "home", chapterIndex: DEFAULT_MAP_INDEX };
}

function updateHead(title: string, description: string, canonicalPath: string) {
  document.title = title;
  const desc = document.querySelector<HTMLMetaElement>(
    'meta[name="description"]',
  );
  if (desc) desc.content = description;
  const canonical = document.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );
  if (canonical) canonical.href = SITE_URL + canonicalPath;
}

export function useNavigation() {
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState([0, 0]);
  const initialRoute = useMemo(
    () => parseLocation(location.pathname, location.hash),
    [],
  );

  const [timeline, setTimeline] = useState(initialRoute.kind === "flow");
  const [category, setCategory] = useState(
    initialRoute.kind === "flow" ? initialRoute.flowIndex : 0,
  );
  const [focus, setFocus] = useState<number>();
  const [index, setIndex] = useState(false);
  const [panel, setPanel] = useState(
    initialRoute.kind === "thinker" ? "Thinker" : "",
  );
  const [history, setHistory] = useState<Person[]>(
    initialRoute.kind === "thinker" ? [initialRoute.person] : [],
  );
  const selected = history.at(-1);
  const [trad, setTrad] = useState("All");
  const [kind, setKind] = useState("All");
  const [chapter, setChapter] = useState(
    initialRoute.kind === "map" || initialRoute.kind === "thinker"
      ? initialRoute.chapterIndex
      : DEFAULT_MAP_INDEX,
  );
  const [isHome, setIsHome] = useState(initialRoute.kind === "home");
  const current = allMaps[chapter];
  const isGreekHebrewMap =
    current.title === "Foundations" || current.title === "The Good Life";
  const [target, setTarget] = useState<number | undefined>(
    initialRoute.kind === "thinker" ? initialRoute.person.id : undefined,
  );

  const skipNextPush = useRef(true);

  // Normalize legacy #hash URLs on initial load
  useEffect(() => {
    if (
      (initialRoute.kind === "flow" || initialRoute.kind === "map") &&
      initialRoute.fromLegacyHash
    ) {
      const normalized =
        initialRoute.kind === "flow"
          ? flowPath(flows[initialRoute.flowIndex].theme)
          : mapPath(allMaps[initialRoute.chapterIndex].title);
      window.history.replaceState(null, "", normalized);
    }
  }, [initialRoute]);

  function applyRoute(route: ParsedRoute) {
    skipNextPush.current = true;
    if (route.kind === "flow") {
      setPanel("");
      setHistory([]);
      setIndex(false);
      setIsHome(false);
      setTimeline(true);
      setCategory(route.flowIndex);
      setFocus(undefined);
    } else if (route.kind === "thinker") {
      setTimeline(false);
      setIndex(false);
      setIsHome(false);
      setChapter(route.chapterIndex);
      setTarget(route.person.id);
      setHistory([route.person]);
      setPanel("Thinker");
    } else {
      setTimeline(false);
      setPanel("");
      setHistory([]);
      setIndex(false);
      setChapter(route.chapterIndex);
      setIsHome(route.kind === "home");
      setTrad("All");
      setKind("All");
      setTarget(undefined);
      setOffset([0, 0]);
      setZoom(1);
    }
  }

  useEffect(() => {
    function onPopState() {
      applyRoute(parseLocation(location.pathname, location.hash));
    }
    window.addEventListener("popstate", onPopState);
    window.addEventListener("hashchange", onPopState);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("hashchange", onPopState);
    };
  }, []);

  // Compute current canonical path + head metadata
  const currentPath =
    panel === "Thinker" && selected
      ? thinkerPath(selected.name)
      : timeline
        ? flowPath(flows[category].theme)
        : isHome || index
          ? "/"
          : mapPath(current.title);

  useEffect(() => {
    if (skipNextPush.current) {
      skipNextPush.current = false;
    } else if (location.pathname !== currentPath) {
      window.history.pushState(null, "", currentPath);
    }

    if (panel === "Thinker" && selected) {
      updateHead(
        `${selected.name} (${selected.date}) — ${selected.school} | ${SITE_NAME}`,
        truncateDescription(selected.summary),
        thinkerPath(selected.name),
      );
    } else if (timeline) {
      const f = flows[category];
      updateHead(
        `${f.theme} (${f.title}) — ${SITE_NAME}`,
        `${f.question} Trace ${f.title.toLowerCase()} across ${f.steps.length} thinkers from antiquity to modern thought.`,
        flowPath(f.theme),
      );
    } else if (isHome || index) {
      updateHead(DEFAULT_TITLE, DEFAULT_DESCRIPTION, "/");
    } else {
      const ids = Object.keys(current.positions).map(Number);
      const sample = ids
        .slice(0, 4)
        .map((id) => byId(id).name)
        .join(", ");
      updateHead(
        `${current.title} — ${SITE_NAME}`,
        `Explore ${ids.length} thinkers in ${current.title} (${sample}, and more) on Philosophy Flow’s interactive philosophy map.`,
        mapPath(current.title),
      );
    }
  }, [currentPath, panel, selected, timeline, category, isHome, index, current]);

  return {
    timeline,
    setTimeline,
    category,
    setCategory,
    focus,
    setFocus,
    index,
    setIndex,
    panel,
    setPanel,
    history,
    setHistory,
    trad,
    setTrad,
    kind,
    setKind,
    chapter,
    setChapter,
    isHome,
    setIsHome,
    target,
    setTarget,
    zoom,
    setZoom,
    offset,
    setOffset,
    selected,
    current,
    isGreekHebrewMap,
  };
}
