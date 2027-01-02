import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { byId, type Chapter, chapters, type Person, people } from "./data";
import { flows } from "./flows";

import { neighborhood } from "./map-layout";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  flowPath,
  flowSlug,
  mapPath,
  mapSlug,
  SITE_NAME,
  SITE_URL,
  thinkerPath,
  thinkerSlug,
  truncateDescription,
} from "./slugs";
import { type FullTimelineMap, fullTimeline } from "./timeline-map";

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
    if (fIdx >= 0) return { kind: "flow", flowIndex: fIdx, fromLegacyHash: true };
    const mIdx = allMaps.findIndex((c) => mapSlug(c.title) === h);
    if (mIdx >= 0) return { kind: "map", chapterIndex: mIdx, fromLegacyHash: true };
  }

  return { kind: "home", chapterIndex: DEFAULT_MAP_INDEX };
}

function updateHead(title: string, description: string, canonicalPath: string) {
  document.title = title;
  const desc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (desc) desc.content = description;
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) canonical.href = SITE_URL + canonicalPath;
}

function view(route: ParsedRoute) {
  const query = new URLSearchParams(location.search);
  const index = query.get("view") === "index";
  const number = (key: string, limit: number) => Math.min(limit, Math.max(-limit, Number(query.get(key)) || 0));
  const id = (key: string) => query.has(key) && byId(Number(query.get(key)))?.id;
  const center = id("focus");
  const root = route.kind === "home" && !index && typeof center === "number" ? center : undefined;
  const chapter = "chapterIndex" in route ? route.chapterIndex : 0;
  const filter = query.get("period") || "All";
  const map = allMaps[chapter];
  const valid = people.some((p) => (index || p.id in map.positions) && (p.era === filter || p.tradition === filter));
  const kind = query.get("links") || "All";
  const target = id("at");
  const rawPanel = query.get("panel");
  const panel =
    rawPanel === "library" ? "Library" : rawPanel === "about" ? "About" : rawPanel === "search" ? "Search" : "";
  return {
    index,
    panel,
    root,
    schools: query.has("schools"),
    kind: ["Shared", "Influence", "Critique"].includes(kind) ? kind : "All",
    trad: valid && root === undefined ? filter : "All",
    zoom: Math.max(0.5, number("zoom", 2) || 1),
    offset: [number("x", 20000), number("y", 2000)],
    target: typeof target === "number" && target in map.positions ? target : undefined,
  };
}

export function useNavigation() {
  const initialRoute = useMemo(() => parseLocation(location.pathname, location.hash), []);
  const initial = useMemo(() => view(initialRoute), [initialRoute]);
  const [zoom, setZoom] = useState(initial.zoom);
  const [offset, setOffset] = useState(initial.offset);
  const [root, setRoot] = useState(initial.root);
  const [schools, setSchools] = useState(initial.schools);
  const [timeline, setTimeline] = useState(initialRoute.kind === "flow");
  const [category, setCategory] = useState(initialRoute.kind === "flow" ? initialRoute.flowIndex : 0);
  const [focus, setFocus] = useState<number>();
  const [index, setIndex] = useState(initial.index);
  const [panel, setPanel] = useState(initialRoute.kind === "thinker" ? "Thinker" : initial.panel);
  const [history, setHistory] = useState<Person[]>(initialRoute.kind === "thinker" ? [initialRoute.person] : []);
  const selected = history.at(-1);
  const [trad, setTrad] = useState(initial.trad);
  const [kind, setKind] = useState(initial.kind);
  const [chapter, setChapter] = useState(
    initialRoute.kind === "map" || initialRoute.kind === "thinker" ? initialRoute.chapterIndex : DEFAULT_MAP_INDEX,
  );
  const [isHome, setIsHome] = useState(initialRoute.kind === "home");
  const current = useMemo(() => (root === undefined ? allMaps[chapter] : neighborhood(root)), [chapter, root]);
  const isGreekHebrewMap = current.title === "Foundations" || current.title === "The Good Life";
  const [target, setTarget] = useState<number | undefined>(
    initialRoute.kind === "thinker" ? initialRoute.person.id : initial.target,
  );

  const skipNextPush = useRef(true);

  // Normalize legacy #hash URLs on initial load
  useEffect(() => {
    if ((initialRoute.kind === "flow" || initialRoute.kind === "map") && initialRoute.fromLegacyHash) {
      const normalized =
        initialRoute.kind === "flow"
          ? flowPath(flows[initialRoute.flowIndex].theme)
          : mapPath(allMaps[initialRoute.chapterIndex].title);
      window.history.replaceState(null, "", normalized);
    }
  }, [initialRoute]);

  const applyRoute = useCallback((route: ParsedRoute) => {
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
      setRoot(undefined);
      setTrad("All");
      setKind("All");
      setZoom(1);
      setOffset([0, 0]);
      setTarget(route.person.id);
      setHistory([route.person]);
      setPanel("Thinker");
    } else {
      setTimeline(false);
      setPanel("");
      setHistory([]);
      const v = view(route);
      setIndex(v.index);
      setRoot(v.root);
      setSchools(v.schools);
      setChapter(route.chapterIndex);
      setIsHome(route.kind === "home");
      setTrad(v.trad);
      setKind(v.kind);
      setTarget(v.target);
      setOffset(v.offset);
      setZoom(v.zoom);
    }
  }, []);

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
  }, [applyRoute]);

  // Compute current canonical path + head metadata
  const currentPath =
    panel === "Thinker" && selected
      ? thinkerPath(selected.name)
      : timeline
        ? flowPath(flows[category].theme)
        : isHome || index
          ? "/"
          : mapPath(current.title);

  const showingMap = !timeline && !(panel === "Thinker" && selected);
  const params = new URLSearchParams();
  if (showingMap) {
    if (index) params.set("view", "index");
    if (trad !== "All") params.set("period", trad);
    if (!index) {
      if (root !== undefined) params.set("focus", String(root));
      if (kind !== "All") params.set("links", kind);
      if (schools) params.set("schools", "1");
      if (target !== undefined) params.set("at", String(target));
      if (zoom !== 1) params.set("zoom", String(zoom));
      if (Math.round(offset[0])) params.set("x", String(Math.round(offset[0])));
      if (Math.round(offset[1])) params.set("y", String(Math.round(offset[1])));
    }
  }
  const url = currentPath + (params.size ? "?" + params : "");
  const pageKey = currentPath + (showingMap ? (index ? "index" : (root ?? "")) : "");
  const previous = useRef(pageKey);
  const hasOffset = offset.some(Boolean);
  useEffect(() => {
    const push = previous.current !== pageKey;
    previous.current = pageKey;
    if (skipNextPush.current) {
      skipNextPush.current = false;
      return;
    }
    if (push) {
      window.history.pushState(null, "", url);
      return;
    }
    // Coalesce wheel/drag events to stay below browser history rate limits.
    const update = () => {
      if (location.pathname === currentPath && location.pathname + location.search !== url)
        window.history.replaceState(window.history.state, "", url);
    };
    if (!hasOffset) {
      update();
      return;
    }
    const timer = setTimeout(update, 150);
    return () => clearTimeout(timer);
  }, [url, pageKey, currentPath, hasOffset]);

  useEffect(() => {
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
        `Explore ${ids.length} thinkers in ${current.title} (${sample}, and more) on Philosoflow’s interactive philosophy map.`,
        mapPath(current.title),
      );
    }
  }, [panel, selected, timeline, category, isHome, index, current]);

  return {
    root,
    setRoot,
    schools,
    setSchools,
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
