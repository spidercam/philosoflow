import { useLayoutEffect, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Orbit,
  Eye,
  HeartHandshake,
  Scale,
  Waypoints,
  GitBranch,
  ChevronDown,
  ArrowUp,
  Network,
  List,
  Search,
  Shuffle,
  Minus,
  Plus,
  Maximize,
  X,
  ArrowRight,
  ArrowUpRight,
  CircleHelp,
  SlidersHorizontal,
  Check,
  ChevronLeft,
} from "lucide-react";
import "@fontsource-variable/source-sans-3/index.css";
import "@fontsource/eb-garamond/latin-500.css";
import "@fontsource/eb-garamond/latin-500-italic.css";
import { people, chapters, links, byId, type Chapter, type Person } from "./data";
import { fullTimeline, type FullTimelineMap } from "./timeline-map";
import "./style.css";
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
import { runSearch, type SearchResult } from "./search";

function Portrait({ p, eager = false }: { p: Person; eager?: boolean }) {
  return (
    <span className={"portrait " + p.tradition}>
      <span className="portrait-frame">
        <img
          src={`/portraits/${p.id}.webp`}
          alt={p.name}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </span>
    </span>
  );
}

function navClick(e: React.MouseEvent, fn: () => void) {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
    return;
  e.preventDefault();
  fn();
}

// Map coordinates use a 400-unit column on phones. Start descending
// lines below the caption and stop short of the destination portrait.
function phonePath(x: number, y: number, u: number, v: number) {
  if (y === v) return "M" + x + " " + y + "H" + (u - Math.sign(u - x) * 49);
  return (
    "M" +
    x +
    " " +
    (y + 95) +
    " C" +
    x +
    " " +
    (y + 130) +
    " " +
    u +
    " " +
    (v - 82) +
    " " +
    u +
    " " +
    (v - 49)
  );
}

const icons = [Orbit, Eye, HeartHandshake, Scale, Waypoints];
const periods = [
  "Ancient",
  "Chinese",
  "South Asian",
  "Japanese",
  "Korean",
  "Greek",
  "Hebrew",
  "Late Antiquity",
  "Medieval",
  "Early Modern",
  "Modern",
];
const era = (who: Person) => who.era;

type MapEntry = Chapter | FullTimelineMap;
const allMaps: MapEntry[] = [fullTimeline, ...chapters];
const DEFAULT_MAP_INDEX = 0; // Full Timeline (Foundations sits right below it)
function isFullTimelineMap(m: MapEntry): m is FullTimelineMap {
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

function matches(p: Person, filter: string) {
  return filter === "All" || p.tradition === filter || p.era === filter;
}

function Timeline({
  category,
  focus,
  choose,
  open,
}: {
  category: number;
  focus?: number;
  choose: (i: number) => void;
  open: (p: Person) => void;
}) {
  const flow = flows[category];
  const eras = [...new Set(flow.steps.map(([id]) => era(byId(id))))];
  function jump(id: number) {
    const el = list.current!;
    const node = el.querySelector<HTMLElement>(`[data-id="${id}"]`);
    if (node) {
      el.scrollTop = node.offsetTop - 12;
      node.querySelector<HTMLElement>("a, button")?.focus({
        preventScroll: true,
      });
    }
  }
  const list = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    const el = list.current!;
    const node = el.querySelector<HTMLElement>('[data-focus="true"]');
    el.scrollTop = node ? node.offsetTop - 24 : 0;
  }, [category, focus]);
  const nextIdx = (category + 1) % flows.length;
  return (
    <div className="timeline">
      <aside>
        <h2>Branches of philosophy</h2>
        <div className="subjects">
          {flows.map(({ theme, title }, i) => {
            const Icon = icons[i];
            return (
              <a
                key={title}
                href={flowPath(theme)}
                aria-label={title + " · " + theme}
                aria-current={category === i ? "page" : undefined}
                onClick={(e) =>
                  navClick(e, () => {
                    choose(i);
                    list.current?.scrollTo(0, 0);
                  })
                }
              >
                <Icon />
                <span>
                  {theme}
                  <small>{title}</small>
                </span>
              </a>
            );
          })}
        </div>
      </aside>
      <article ref={list} className="stream" aria-label={flow.title}>
        <div className="intro">
          <span>{flow.title}</span>
          <h1>{flow.question}</h1>
          <p>
            Follow the question through time. Select a thinker to see influences
            and related ideas.
          </p>
          <div className="eras">
            {eras.map((e) => (
              <button
                key={e}
                onClick={() =>
                  jump(flow.steps.find(([id]) => era(byId(id)) === e)![0])
                }
              >
                {e}
              </button>
            ))}
          </div>
        </div>
        <ol>
          {flow.steps.map(([id, concept, description], i) => {
            const p = byId(id);
            const prev = i ? byId(flow.steps[i - 1][0]) : undefined;

            return (
              <li key={id} data-id={id} data-focus={focus === id}>
                {(!prev || era(prev) !== era(p)) && <h2>{era(p)}</h2>}
                <a
                  className="step-link"
                  href={thinkerPath(p.name)}
                  onClick={(e) => navClick(e, () => open(p))}
                >
                  <Portrait p={p} />
                  <span className="passage">
                    <span className="who">
                      {p.name}
                      <small>{p.date}</small>
                    </span>
                    <strong>{concept}</strong>
                    <span>{description}</span>
                  </span>
                  <ArrowRight />
                </a>
                <div className="responses">
                  {links
                    .filter(
                      ([a, b, , , d]) =>
                        a === id &&
                        !d &&
                        flow.steps.slice(i + 1).some(([next]) => b === next),
                    )
                    .map(([, b, , note]) => (
                      <button key={b} title={note} onClick={() => jump(b)}>
                        Follow to {byId(b).name}
                        <ArrowRight />
                      </button>
                    ))}
                </div>
              </li>
            );
          })}
        </ol>
        <a
          className="box next-flow"
          href={flowPath(flows[nextIdx].theme)}
          onClick={(e) => navClick(e, () => choose(nextIdx))}
        >
          Next · {flows[nextIdx].title}
          <ArrowRight />
        </a>
      </article>
    </div>
  );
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

function App() {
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
  const [query, setQuery] = useState("");
  const [activeIdx, setActiveIdx] = useState(0);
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
  const isTimelineMap = isFullTimelineMap(current);
  const isGreekHebrewMap =
    current.title === "Foundations" || current.title === "The Good Life";
  const [target, setTarget] = useState<number | undefined>(
    initialRoute.kind === "thinker" ? initialRoute.person.id : undefined,
  );

  const skipNextPush = useRef(true);
  const searchListRef = useRef<HTMLDivElement>(null);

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

  function showFlow(i: number, id?: number) {
    setPanel("");
    setTimeline(true);
    setIsHome(false);
    setCategory(i);
    setFocus(id);
  }

  function switchMap(i: number, focusPerson?: Person, asHome = false) {
    setTimeline(false);
    setChapter(i);
    setIsHome(asHome);
    setHover(undefined);
    setPanel("");
    setIndex(false);
    setTrad("All");
    setKind("All");
    reset();
    setTarget(focusPerson?.id);
  }

  function center(width: number, title: string) {
    if (width < 950 && title === "Foundations") return 895;
    if (width < 950 && title === "The Good Life") return 550;
    return 700;
  }
  const [schools, setSchools] = useState(false);
  const [hover, setHover] = useState<number>();
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState([0, 0]);
  const [gliding, setGliding] = useState(false);
  const glideTimer = useRef<number | undefined>(undefined);
  const map = useRef<HTMLDivElement>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const drag = useRef<number[]>([]);
  const scrubTrack = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState([innerWidth, innerHeight]);
  useEffect(() => {
    const observer = new ResizeObserver(
      ([e]) =>
        e.contentRect.width &&
        setSize([e.contentRect.width, e.contentRect.height]),
    );
    if (map.current) observer.observe(map.current);
    function keys(e: KeyboardEvent) {
      if (e.key === "/" && !modal.current?.open) {
        e.preventDefault();
        setPanel("Search");
      }
    }
    window.addEventListener("keydown", keys);
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", keys);
    };
  }, [timeline]);

  useEffect(() => {
    if (panel) {
      if (!modal.current?.open) modal.current?.showModal();
      modal.current?.scrollTo(0, 0);
      if (panel === "Search") {
        setActiveIdx(0);
        modal.current?.querySelector("input")?.focus();
      }
    } else {
      if (modal.current?.open) modal.current?.close();
      setHistory([]);
      setQuery("");
      setActiveIdx(0);
    }
  }, [panel, selected]);

  const searchResults = useMemo(
    () => (panel === "Search" ? runSearch(query) : []),
    [panel, query],
  );

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  function openSearchResult(item: SearchResult) {
    if (item.kind === "thinker") {
      open(item.person);
    } else if (item.kind === "map") {
      switchMap(item.index);
      map.current?.scrollTo(0, 0);
    } else {
      showFlow(item.index);
    }
  }

  function handleSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!searchResults.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = (activeIdx + 1) % searchResults.length;
      setActiveIdx(next);
      searchListRef.current
        ?.querySelectorAll<HTMLElement>("a")
        [next]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev =
        (activeIdx - 1 + searchResults.length) % searchResults.length;
      setActiveIdx(prev);
      searchListRef.current
        ?.querySelectorAll<HTMLElement>("a")
        [prev]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      openSearchResult(searchResults[activeIdx] ?? searchResults[0]);
    }
  }

  const visible = people.filter(
    (p) => (index || p.id in current.positions) && matches(p, trad),
  );
  const [w, h] = size;
  const phone = w <= 740 || (w <= 1020 && h < 355);
  const phoneScale = Math.min(w / 400, h < 355 ? 0.96 : 1.2);
  const phonePositions: Record<number, [number, number]> = {};
  current.rows.forEach((row, i) =>
    row.forEach((id, j) => {
      phonePositions[id] = [
        row.length === 1 ? 200 : 100 + j * 200,
        70 + i * 190,
      ];
    }),
  );
  const positions = phone ? phonePositions : current.positions;
  const worldW = isTimelineMap ? current.width : 1400;
  const worldH = isTimelineMap ? current.height : 640;
  const fit = Math.min(w / 1400, h / worldH);
  const scale = Math.max(0.82, fit) * zoom;
  const defaultTimelineX = useMemo(() => {
    if (!isTimelineMap) return 700;
    if (trad !== "All" && visible.length) {
      const firstX = Math.min(...visible.map((p) => current.positions[p.id][0]));
      return Math.max(firstX - 140 + (w / 2 - 48) / scale, 220);
    }
    return Math.min(worldW / 2, Math.max(480, (w / 2 - 36) / scale));
  }, [isTimelineMap, trad, visible, current, w, scale, worldW]);
  const [cx, cy] =
    target === undefined || !(target in current.positions)
      ? [
          isTimelineMap ? defaultTimelineX : center(w, current.title),
          isTimelineMap ? worldH / 2 + 12 : 320,
        ]
      : current.positions[target];
  const left = w / 2 - cx * scale;
  const top = h / 2 - cy * scale;
  const clampVal = (v: number, min: number, max: number) =>
    Math.min(max, Math.max(min, v));
  const panBounds = isTimelineMap
    ? {
        minX: Math.min(0, w - 72 - left - worldW * scale),
        maxX: Math.max(0, 48 - left),
        minY: h * 0.35 - top - (worldH - 120) * scale,
        maxY: h * 0.65 - top - 100 * scale,
      }
    : {
        minX: w * 0.35 - left - 1250 * scale,
        maxX: w * 0.65 - left - 100 * scale,
        minY: h * 0.35 - top - 520 * scale,
        maxY: h * 0.65 - top - 100 * scale,
      };
  function clampOffset(nx: number, ny: number): [number, number] {
    return [
      clampVal(
        nx,
        Math.min(panBounds.minX, panBounds.maxX),
        Math.max(panBounds.minX, panBounds.maxX),
      ),
      clampVal(
        ny,
        Math.min(panBounds.minY, panBounds.maxY),
        Math.max(panBounds.minY, panBounds.maxY),
      ),
    ];
  }
  function triggerGlide() {
    window.clearTimeout(glideTimer.current);
    setGliding(true);
    glideTimer.current = window.setTimeout(() => setGliding(false), 360);
  }
  function panToWorldX(worldX: number, animate = true) {
    if (animate) triggerGlide();
    const desiredOffsetX = 64 - left - worldX * scale;
    setOffset(([, oy]) => clampOffset(desiredOffsetX, oy));
  }
  function changeZoom(next: number) {
    setOffset(([ox, oy]) =>
      clampOffset((ox * next) / zoom, (oy * next) / zoom),
    );
    setZoom(next);
  }
  function reset() {
    setTarget(undefined);
    setOffset([0, 0]);
    setZoom(1);
  }
  function open(p: Person) {
    setHistory(panel === "Thinker" ? [...history, p] : [p]);
    setPanel("Thinker");
    setHover(undefined);
  }
  const options = periods.filter(
    (t) =>
      index || people.some((p) => matches(p, t) && p.id in current.positions),
  );
  // Timeline scrubber metrics (0 = left/Ancient, 1 = right/Modern)
  const timelineSpan = Math.max(1, panBounds.maxX - panBounds.minX);
  const timelineProgress = isTimelineMap
    ? clampVal((panBounds.maxX - offset[0]) / timelineSpan, 0, 1)
    : 0;
  const timelineThumbRatio = isTimelineMap
    ? clampVal(w / (worldW * scale), 0.08, 1)
    : 1;
  const viewCenterWorldX = (w / 2 - (left + offset[0])) / scale;
  const activeEraName = isTimelineMap
    ? (current.eras.find(
        (eraBand) =>
          viewCenterWorldX >= eraBand.startX && viewCenterWorldX <= eraBand.endX,
      )?.name ??
      (viewCenterWorldX < current.eras[0].startX
        ? current.eras[0].name
        : current.eras[current.eras.length - 1].name))
    : undefined;
  const ys = index ? [70] : visible.map((p) => phonePositions[p.id][1]);
  const start = Math.min(...ys) - 70;
  const height = Math.max(...ys) + 125 - start;
  useLayoutEffect(() => {
    if (!phone || index || !map.current) return;
    const el = map.current;
    const y =
      target === undefined || !(target in phonePositions)
        ? 0
        : phonePositions[target][1] - start;
    el.scrollTop = y * phoneScale - el.clientHeight / 2;
  }, [phone, index, chapter, trad, target, w, timeline]);
  const edges = current.links.filter(
    ([a, b, , , d]) =>
      [a, b].every((id) => visible.includes(byId(id))) &&
      (kind === "All" || (kind === "Shared") === !!d),
  );
  const related = (id: number) =>
    hover === undefined ||
    id === hover ||
    edges.some(([a, b]) => [a, b].includes(hover) && [a, b].includes(id));

  function listing(list: Person[]) {
    return (
      <div className="listing">
        {list.map((p) => (
          <a
            key={p.id}
            href={thinkerPath(p.name)}
            onClick={(e) => navClick(e, () => open(p))}
          >
            <Portrait p={p} />
            <span>
              <strong>{p.name}</strong>
              {p.school} · {p.date}
            </span>
            <ArrowRight />
          </a>
        ))}
        {!list.length && <p>No matches. Try a name, school or idea.</p>}
      </div>
    );
  }

  return (
    <>
      <header>
        <a
          className="brand"
          href="/"
          onClick={(e) =>
            navClick(e, () => {
              switchMap(DEFAULT_MAP_INDEX, undefined, true);
              setIndex(false);
              setSchools(false);
              setTrad("All");
              setKind("All");
            })
          }
        >
          <img src="/temple.svg" alt="" />
          Philosophy <i>Flow</i>
        </a>
        <nav>
          <a
            href={isHome ? "/" : mapPath(current.title)}
            aria-current={!timeline && !index ? "page" : undefined}
            onClick={(e) =>
              navClick(e, () => {
                setTimeline(false);
                if (index) {
                  setTrad("All");
                  setKind("All");
                  reset();
                }
                setIndex(false);
              })
            }
          >
            <Network />
            Map
          </a>
          <a
            href={flowPath(flows[category].theme)}
            aria-current={timeline ? "page" : undefined}
            onClick={(e) => navClick(e, () => showFlow(category))}
          >
            <GitBranch />
            Flows
          </a>
          <button
            aria-pressed={index && !timeline}
            onClick={() => {
              setTimeline(false);
              if (!index) {
                setTrad("All");
                setKind("All");
                reset();
              }
              setIndex(true);
            }}
          >
            <List />
            Index
          </button>
          <button onClick={() => setPanel("About")}>About</button>
          <a href="/support/">Support</a>
        </nav>
        <button
          className="search box"
          aria-label="Search thinkers"
          onClick={() => setPanel("Search")}
        >
          <Search />
          <span>Search thinkers…</span>
          <kbd>/</kbd>
        </button>
      </header>
      <main>
        {timeline ? (
          <Timeline
            category={category}
            focus={focus}
            choose={showFlow}
            open={open}
          />
        ) : (
          <>
            {!index && (
              <h1 className="sr-only">
                Philosophy Flow — {current.title}
              </h1>
            )}
            <section className="tools">
              {!index && (
                <div className="chapters" role="group" aria-label="Maps">
                  <button
                    className="chapter-picker"
                    aria-label={"Choose map · " + current.title}
                    onClick={() => setPanel("Choose map")}
                  >
                    <Network />
                    {current.title}
                    <ChevronDown />
                  </button>
                </div>
              )}
              <button
                className="box filters"
                aria-label="Filters"
                onClick={() => setPanel("Filters")}
              >
                <SlidersHorizontal />
                <span>Filters</span>
                {kind !== "All" || trad !== "All" ? " •" : ""}
              </button>
              {!index &&
                isGreekHebrewMap &&
                ["Greek", "Hebrew"].map((t) => (
                  <button
                    key={t}
                    className={t}
                    aria-pressed={trad === "All" || trad === t}
                    onClick={() => {
                      setTrad(trad === t ? "All" : t);
                      reset();
                    }}
                  >
                    <b />
                    {t}
                  </button>
                ))}
              {(index || !isGreekHebrewMap) && (
                <button className="period" onClick={() => setPanel("Filters")}>
                  {trad === "All" ? "All periods" : trad}
                  <ChevronDown />
                </button>
              )}
              {!index && (
                <button
                  className="schools"
                  aria-pressed={schools}
                  onClick={() => setSchools(!schools)}
                >
                  <span className="switch" />
                  Schools
                </button>
              )}
              <button
                className="random"
                aria-label="Random thinker"
                onClick={() =>
                  open(visible[Math.floor(Math.random() * visible.length)])
                }
              >
                <Shuffle />
                <span>Random thinker</span>
              </button>
            </section>
            <div
              className={
                (phone ? "map vertical" : "map") +
                (isTimelineMap ? " full-timeline" : "")
              }
              hidden={index}
              ref={map}
              onWheel={(e) => {
                if (phone || !isTimelineMap) return;
                const delta =
                  Math.abs(e.deltaX) >= Math.abs(e.deltaY)
                    ? e.deltaX
                    : e.deltaY;
                if (!delta) return;
                setGliding(false);
                setOffset(([ox, oy]) => clampOffset(ox - delta, oy));
              }}
              onPointerDown={(e) => {
                if (
                  phone ||
                  (e.target as Element).closest(
                    "button, a, .timeline-bar",
                  )
                )
                  return;
                setGliding(false);
                e.currentTarget.setPointerCapture(e.pointerId);
                drag.current = [e.clientX - offset[0], e.clientY - offset[1]];
              }}
              onPointerMove={(e) => {
                if (phone || !e.currentTarget.hasPointerCapture(e.pointerId))
                  return;
                setOffset(
                  clampOffset(
                    e.clientX - drag.current[0],
                    e.clientY - drag.current[1],
                  ),
                );
              }}
            >
              <div
                className="page-frame"
                style={phone ? { height: height * phoneScale } : undefined}
              >
                <div
                  className={gliding ? "world gliding" : "world"}
                  style={{
                    transform: phone
                      ? `translate(${(w - 400 * phoneScale) / 2}px,${-start * phoneScale}px) scale(${phoneScale})`
                      : "translate(" +
                        (left + offset[0]) +
                        "px," +
                        (top + offset[1]) +
                        "px) scale(" +
                        scale +
                        ")",
                  }}
                >
                  <svg
                    width={phone ? 400 : worldW}
                    height={phone ? current.rows.length * 190 : worldH}
                    aria-hidden="true"
                  >
                    <defs>
                      {periods.map((t) => (
                        <marker
                          key={t}
                          id={t.replaceAll(" ", "-")}
                          orient="auto"
                          markerWidth="10"
                          markerHeight="10"
                          refX="9"
                          refY="5"
                        >
                          <path
                            className={t}
                            fill="var(--line)"
                            d="M0 1 10 5 0 9 3 5Z"
                          />
                        </marker>
                      ))}
                    </defs>
                    {!phone && isTimelineMap && (
                      <g className="timeline-ruler">
                        {current.eras.map((band, idx) => (
                          <g key={band.name}>
                            {idx > 0 && (
                              <line
                                className="era-divider"
                                x1={band.startX - 48}
                                y1={18}
                                x2={band.startX - 48}
                                y2={worldH - 22}
                              />
                            )}
                            <text
                              className="era-title"
                              x={band.startX + 12}
                              y={32}
                            >
                              {band.name}
                            </text>
                            <text
                              className="era-years"
                              x={band.startX + 12}
                              y={50}
                            >
                              {band.years}
                            </text>
                          </g>
                        ))}
                        <line
                          className="axis-line"
                          x1={48}
                          y1={64}
                          x2={worldW - 58}
                          y2={64}
                        />
                        {current.ticks.map((tick) => (
                          <g key={tick.x}>
                            <line
                              className="tick-line"
                              x1={tick.x}
                              y1={59}
                              x2={tick.x}
                              y2={69}
                            />
                            <text
                              className="tick-label"
                              x={tick.x}
                              y={84}
                              textAnchor="middle"
                            >
                              {tick.label}
                            </text>
                          </g>
                        ))}
                      </g>
                    )}
                    {edges.map(([a, b, c, , d]) => {
                      const from = byId(a);
                      const [fx, fy] = positions[a],
                        [tx, ty] = positions[b];
                      const [x, y] = c.split(" ").slice(-2).map(Number);
                      const angle = Math.atan2(ty - y, tx - x);
                      const isLongSpan =
                        !phone &&
                        isTimelineMap &&
                        Math.hypot(tx - fx, ty - fy) > 1100;
                      const edgeOpacity =
                        hover !== undefined
                          ? [a, b].includes(hover)
                            ? 1
                            : 0.1
                          : isLongSpan
                            ? 0.24
                            : isTimelineMap
                              ? 0.82
                              : 1;
                      return (
                        <path
                          key={a + "-" + b}
                          className={from.tradition}
                          opacity={edgeOpacity}
                          d={
                            phone
                              ? (current.routes[a + "-" + b] ??
                                phonePath(fx, fy, tx, ty))
                              : "M" +
                                fx +
                                " " +
                                fy +
                                c +
                                " " +
                                (tx - 53 * Math.cos(angle)) +
                                " " +
                                (ty - 53 * Math.sin(angle))
                          }
                          stroke="var(--line)"
                          strokeWidth="1.65"
                          fill="none"
                          strokeDasharray={d ? "6 6" : ""}
                          markerEnd={
                            d
                              ? undefined
                              : "url(#" +
                                from.tradition.replaceAll(" ", "-") +
                                ")"
                          }
                        />
                      );
                    })}
                  </svg>
                  {!index &&
                    (phone
                      ? current.rows
                          .flat()
                          .map(byId)
                          .filter((p) => visible.includes(p))
                      : visible
                    ).map((p) => (
                      <a
                        className="node"
                        key={p.id}
                        href={thinkerPath(p.name)}
                        style={{
                          left: positions[p.id][0],
                          top: positions[p.id][1],
                          opacity: related(p.id) ? 1 : 0.34,
                        }}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setHover(p.id);
                        }}
                        onPointerLeave={() => setHover(undefined)}
                        onClick={(e) => navClick(e, () => open(p))}
                      >
                        <Portrait p={p} />
                        <strong>{schools ? p.school : p.name}</strong>
                        <small>{schools ? p.name : p.date}</small>
                      </a>
                    ))}
                </div>
              </div>
              {!phone && isTimelineMap && !index && (
                <div
                  className="timeline-bar"
                  role="region"
                  aria-label="Timeline navigation"
                >
                  <div className="timeline-eras">
                    {current.eras.map((band) => (
                      <button
                        key={band.name}
                        className={
                          activeEraName === band.name ? "active" : undefined
                        }
                        aria-current={
                          activeEraName === band.name ? "true" : undefined
                        }
                        onClick={() => panToWorldX(band.startX)}
                      >
                        {band.name}
                      </button>
                    ))}
                  </div>
                  <div
                    ref={scrubTrack}
                    className="timeline-scrubber"
                    role="slider"
                    aria-label="Pan timeline"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={Math.round(timelineProgress * 100)}
                    tabIndex={0}
                    onKeyDown={(e) => {
                      const step = 320;
                      if (e.key === "ArrowRight") {
                        e.preventDefault();
                        setOffset(([ox, oy]) => clampOffset(ox - step, oy));
                      } else if (e.key === "ArrowLeft") {
                        e.preventDefault();
                        setOffset(([ox, oy]) => clampOffset(ox + step, oy));
                      }
                    }}
                    onPointerDown={(e) => {
                      e.stopPropagation();
                      const el = scrubTrack.current;
                      if (!el) return;
                      setGliding(false);
                      el.setPointerCapture(e.pointerId);
                      const applyScrub = (clientX: number) => {
                        const rect = el.getBoundingClientRect();
                        const ratio = clampVal(
                          (clientX - rect.left) / rect.width,
                          0,
                          1,
                        );
                        const nextX = panBounds.maxX - ratio * timelineSpan;
                        setOffset(([, oy]) => clampOffset(nextX, oy));
                      };
                      applyScrub(e.clientX);
                    }}
                    onPointerMove={(e) => {
                      const el = scrubTrack.current;
                      if (!el || !el.hasPointerCapture(e.pointerId)) return;
                      e.stopPropagation();
                      const rect = el.getBoundingClientRect();
                      const ratio = clampVal(
                        (e.clientX - rect.left) / rect.width,
                        0,
                        1,
                      );
                      const nextX = panBounds.maxX - ratio * timelineSpan;
                      setOffset(([, oy]) => clampOffset(nextX, oy));
                    }}
                  >
                    <span
                      className="timeline-thumb"
                      style={{
                        width: `${timelineThumbRatio * 100}%`,
                        left: `${timelineProgress * (1 - timelineThumbRatio) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              )}
            </div>
            {index ? (
              <article>
                <h1>Thinker index</h1>
                {listing(
                  [...visible].sort((a, b) => a.name.localeCompare(b.name)),
                )}
              </article>
            ) : (
              <footer>
                {phone ? (
                  <button
                    className="box help"
                    aria-label="Back to top"
                    onClick={() => map.current?.scrollTo(0, 0)}
                  >
                    <ArrowUp />
                  </button>
                ) : (
                  <div className="box zoom">
                    <button
                      aria-label="Zoom out"
                      disabled={zoom <= 0.5}
                      onClick={() => changeZoom(zoom - 0.25)}
                    >
                      <Minus />
                    </button>
                    <button
                      aria-label="Zoom in"
                      disabled={zoom >= 2}
                      onClick={() => changeZoom(zoom + 0.25)}
                    >
                      <Plus />
                    </button>
                    <button aria-label="Reset view" onClick={reset}>
                      <Maximize />
                    </button>
                  </div>
                )}
                <button className="legend" onClick={() => setPanel("Filters")}>
                  <span hidden={kind === "Shared"}>Influence</span>
                  <span hidden={kind === "Influence"}>Shared ideas</span>
                </button>
                <button
                  className="box help"
                  aria-label="Map help"
                  onClick={() => setPanel("About")}
                >
                  <CircleHelp />
                </button>
              </footer>
            )}
          </>
        )}
      </main>
      <dialog
        ref={modal}
        onCancel={(e) => {
          e.preventDefault();
          setPanel("");
        }}
        onClick={(e) => {
          if (e.target === modal.current) setPanel("");
        }}
        aria-label={selected?.name || panel}
      >
        <div className="flow">
          <button
            className="close"
            aria-label="Close"
            onClick={() => setPanel("")}
          >
            <X />
          </button>
          {selected && panel === "Thinker" ? (
            <>
              {history.length > 1 && (
                <button onClick={() => setHistory(history.slice(0, -1))}>
                  <ChevronLeft />
                  {history.at(-2)?.name}
                </button>
              )}
              <Portrait p={selected} eager />
              <h1>{selected.name}</h1>
              <p className="meta">
                {selected.date} · {selected.tradition} · {selected.school}
              </p>
              <p>{selected.summary}</p>
              <a href={selected.url} target="_blank" rel="noreferrer">
                {selected.url.includes("usccb")
                  ? "Read the biblical text"
                  : selected.url.includes("iep.utm.edu")
                    ? "Internet Encyclopedia of Philosophy"
                    : selected.url.includes("stanford.edu")
                      ? "Stanford Encyclopedia of Philosophy"
                      : selected.url.includes("columbia.edu")
                        ? "Annihilation of Caste · Columbia University"
                        : selected.url.includes("britannica.com")
                          ? "Encyclopædia Britannica"
                          : selected.url.includes("wikipedia.org")
                            ? "Wikipedia"
                            : "Further reading"}{" "}
                <ArrowUpRight />
              </a>
              <div className="locate">
                {chapters.map(
                  (c, i) =>
                    selected.id in c.positions && (
                      <a
                        key={c.title}
                        className="box"
                        href={mapPath(c.title)}
                        onClick={(e) =>
                          navClick(e, () => switchMap(i + 1, selected))
                        }
                      >
                        <Network />
                        {c.title}
                      </a>
                    ),
                )}
                {flows.map(
                  (f, i) =>
                    f.steps.some(([id]) => id === selected.id) && (
                      <a
                        key={f.theme}
                        className="box"
                        href={flowPath(f.theme)}
                        onClick={(e) =>
                          navClick(e, () => showFlow(i, selected.id))
                        }
                      >
                        <GitBranch />
                        {f.theme}
                      </a>
                    ),
                )}
              </div>
              <h2 className="connections-heading">Connections</h2>
              <div className="connections">
                {links
                  .filter(([a, b]) => [a, b].includes(selected.id))
                  .map(([a, b, , note, d]) => {
                    const other = byId(a === selected.id ? b : a);
                    const relation = d
                      ? "Shared ideas"
                      : a === selected.id
                        ? "Influenced"
                        : "Influenced by";
                    return (
                      <a
                        key={other.id}
                        className="connection"
                        href={thinkerPath(other.name)}
                        onClick={(e) => navClick(e, () => open(other))}
                      >
                        <span className="connection-head">
                          <span className="connection-meta">
                            <span
                              className={
                                d
                                  ? "connection-rel shared"
                                  : "connection-rel"
                              }
                            >
                              {relation}
                            </span>
                            <strong className="connection-name">
                              {other.name}
                            </strong>
                          </span>
                          <ArrowRight className="connection-arrow" />
                        </span>
                        <span className="connection-note">{note}</span>
                      </a>
                    );
                  })}
              </div>
            </>
          ) : (
            <>
              <h1>{panel}</h1>
              {panel === "Search" ? (
                <>
                  <input
                    type="search"
                    aria-label="Search"
                    placeholder="Thinker, school, map, flow, or idea"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleSearchKeyDown}
                  />
                  <div className="listing" ref={searchListRef} role="listbox">
                    {searchResults.map((item, i) => {
                      const isActive = i === activeIdx;
                      if (item.kind === "thinker") {
                        const p = item.person;
                        return (
                          <a
                            key={`t-${p.id}`}
                            href={item.href}
                            role="option"
                            aria-selected={isActive}
                            className={isActive ? "active" : undefined}
                            onMouseEnter={() => setActiveIdx(i)}
                            onClick={(e) =>
                              navClick(e, () => openSearchResult(item))
                            }
                          >
                            <Portrait p={p} />
                            <span className="result-body">
                              <strong>{p.name}</strong>
                              <span>
                                {p.school} · {p.date}
                              </span>
                              {item.context && (
                                <small className="match-context">
                                  {item.context}
                                </small>
                              )}
                            </span>
                            <ArrowRight />
                          </a>
                        );
                      }
                      return (
                        <a
                          key={`${item.kind}-${item.index}`}
                          href={item.href}
                          role="option"
                          aria-selected={isActive}
                          className={isActive ? "active" : undefined}
                          onMouseEnter={() => setActiveIdx(i)}
                          onClick={(e) =>
                            navClick(e, () => openSearchResult(item))
                          }
                        >
                          <span className="result-icon">
                            {item.kind === "map" ? <Network /> : <GitBranch />}
                          </span>
                          <span className="result-body">
                            <strong>{item.title}</strong>
                            <span>{item.subtitle}</span>
                          </span>
                          <ArrowRight />
                        </a>
                      );
                    })}
                    {!searchResults.length && (
                      <p>No matches. Try a name, school, map, flow or idea.</p>
                    )}
                  </div>
                </>
              ) : panel === "Choose map" ? (
                <div className="map-options">
                  {allMaps.map((c, i) => {
                    const count = Object.keys(c.positions).length;
                    const active = chapter === i;
                    return (
                      <div key={c.title} className={i === 0 ? "map-option-featured" : undefined}>
                        {i === 1 && <h2 className="map-options-heading">By era &amp; region</h2>}
                        <a
                          className={active ? "option active" : "option"}
                          href={mapPath(c.title)}
                          aria-current={active ? "page" : undefined}
                          onClick={(e) =>
                            navClick(e, () => {
                              switchMap(i);
                              map.current?.scrollTo(0, 0);
                            })
                          }
                        >
                          <span className="option-label">
                            <strong>{c.title}</strong>
                            <small>
                              {i === 0
                                ? `All eras · ${count} thinkers`
                                : `${count} thinkers`}
                            </small>
                          </span>
                          {active && <Check />}
                        </a>
                      </div>
                    );
                  })}
                </div>
              ) : panel === "Filters" ? (
                <>
                  <h2>Tradition or period</h2>
                  {["All", ...options].map((t) => (
                    <button
                      className="option"
                      key={t}
                      onClick={() => {
                        setTrad(t);
                        reset();
                      }}
                    >
                      {t}
                      {trad === t && <Check />}
                    </button>
                  ))}
                  {!index && (
                    <>
                      <h2>Connections</h2>
                      {["All", "Influence", "Shared"].map((k) => (
                        <button
                          className="option"
                          key={k}
                          onClick={() => setKind(k)}
                        >
                          {k === "Shared" ? "Shared ideas" : k}
                          {kind === k && <Check />}
                        </button>
                      ))}
                    </>
                  )}
                  <button className="apply" onClick={() => setPanel("")}>
                    Show {visible.length} thinkers
                  </button>
                </>
              ) : (
                <>
                  <h2>How to read the map</h2>
                  <p>
                    Choose a historical map above the portraits, or select Flows
                    to trace a question through different eras. Foundations
                    follows early Greek and Hebrew thought. The Good Life
                    explores virtue, pleasure and wisdom. Turn on Schools to see
                    the traditions and themes associated with each thinker.
                    Select a portrait to explore a thinker’s ideas and follow
                    their connections.
                    {phone
                      ? "Scroll down to follow connections."
                      : "Drag the map to move around."}{" "}
                    Use the Index for an alphabetical list.
                  </p>
                  <p>
                    Arrows trace influence, including teaching, criticism and
                    engagement with earlier texts. Dashed lines connect shared
                    ideas where direct transmission is uncertain.
                  </p>
                  <h2>Scope and sources</h2>
                  <p>
                    The maps trace selected Chinese, South Asian, Korean,
                    Japanese, Greek, Hebrew, Islamic, Jewish, Christian and
                    modern philosophical traditions through the twentieth
                    century. Each flow follows a recurring question. Timeline
                    order shows chronology, not necessarily influence. Read
                    {phone
                      ? "down the map, following the arrows within each strand."
                      : "roughly from left to right within each strand."}{" "}
                    Spacing follows connections, so check the dates for
                    chronology.
                  </p>
                  <p>
                    Dates may indicate a lifetime or a period of activity. The
                    portraits and landscape are AI-generated illustrations. Each
                    entry links to further reading. For Ben Sira’s reception of
                    the prophets, see{" "}
                    <a href="https://bible.usccb.org/bible/sirach/49">
                      Sirach 49
                    </a>
                    .
                  </p>
                  <p>
                    Philosophy Flow is free and ad-free.{" "}
                    <a href="/support/">Support the site</a>.
                  </p>
                </>
              )}
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
