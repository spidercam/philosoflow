import { indexConnections } from "./graph";
import {Edges, type EdgeHover} from "./edges";
import {Profile} from "./profile";
import {Library,useReader} from "./library";
import {relation} from "./map-layout";

import {Portrait,navClick} from "./common";
import {Timeline} from "./timeline";
import { useCallback,useLayoutEffect, useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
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

  CircleHelp,
  SlidersHorizontal,
  Check,
  Moon,
  Sun,

} from "lucide-react";
import "@fontsource-variable/source-sans-3/index.css";
import "@fontsource/eb-garamond/latin-500.css";
import "@fontsource/eb-garamond/latin-500-italic.css";
import { people, links, byId, type Person } from "./data";
import { allMaps, DEFAULT_MAP_INDEX, isFullTimelineMap, useNavigation } from "./navigation";
import "./style.css";
import "./polish.css";
import { flows } from "./flows";
import { mapPath, flowPath, thinkerPath } from "./slugs";
import {SearchPanel} from "./search-panel";
import { type SearchResult } from "./search";

const periods = [
  "Ancient",
  "Chinese",
  "South Asian",
  "Japanese",
  "Korean",
  "Greek",
  "Hebrew",
  "Roman",
  "Late Antiquity",
  "Medieval",
  "Early Modern",
  "Modern",
];
function matches(p: Person, filter: string) {
  return filter === "All" || p.tradition === filter || p.era === filter;
}

function App() {
  const {
    schools,setSchools,root,setRoot,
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
  } = useNavigation();
  const reader=useReader(panel==="Thinker"?selected:undefined);
  const [edge,setEdge]=useState<(typeof links)[number]>();
  const [returnTo,setReturnTo]=useState("");
  function library(tab:string){reader.switchTab(tab);reader.visit(undefined);setPanel("Library")}
  const inspect=useCallback((link:(typeof links)[number])=>{setEdge(link);setPanel("Connection")},[setPanel]);
  function close(){setPanel(panel==="Thinker"?returnTo:"");setReturnTo("");setHistory([])}
  const isTimelineMap = isFullTimelineMap(current);

  function showFlow(i: number, id?: number) {
    setPanel("");
    setTimeline(true);setIndex(false);setRoot(undefined);
    setIsHome(false);
    setCategory(i);
    setFocus(id);
  }

  function switchMap(i: number, focusPerson?: Person, asHome = false) {
    setTimeline(false);
    setRoot(undefined);setChapter(i);
    setIsHome(asHome);
    setHover(undefined);
    setHoveredEdge(undefined);
    setPanel("");
    setIndex(false);
    setTrad("All");
    setKind("All");
    reset();
    setTarget(focusPerson?.id);if(focusPerson)triggerGlide();
  }

  function center(width: number, title: string) {
    if (width < 950 && title === "Foundations") return 895;
    if (width < 950 && title === "The Good Life") return 550;
    return 700;
  }

  const [hover, setHover] = useState<number>();
  const [hoveredEdge, setHoveredEdge] = useState<EdgeHover>();
  const [scrolled, setScrolled] = useState(false);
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
      if(panel!=="Search")modal.current?.querySelector<HTMLElement>("h1")?.focus({preventScroll:true});
      if (panel === "Search") {
        modal.current?.querySelector("input")?.focus();
      }
    } else {
      if (modal.current?.open) modal.current?.close();
      setHistory([]);

    }
  }, [panel, selected]);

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

  const visible=useMemo(()=>people.filter(p=>(index||p.id in current.positions)&&matches(p,trad)).sort((a,b)=>index?0:current.positions[a.id][0]-current.positions[b.id][0]||current.positions[a.id][1]-current.positions[b.id][1]),[current,index,trad]);
  const shown=useMemo(()=>new Set(visible.map(p=>p.id)),[visible]);
  const rows=useMemo(()=>isTimelineMap&&trad!=="All"
    ? Array.from({length:Math.ceil(visible.length/2)},(_,i)=>visible.slice(i*2,i*2+2).map(p=>p.id))
    : current.rows.map(row=>row.filter(id=>shown.has(id))).filter(row=>row.length),
    [current,shown,isTimelineMap,trad,visible]);
  const [w, h] = size;
  const phone = w <= 740 || (w <= 1020 && h < 355);
  const phoneScale = Math.min(w / 400, h < 355 ? 0.96 : 1.2);
  const phonePositions=useMemo(()=>{const points:Record<number,[number,number]>={};
  rows.forEach((row, i) =>
    row.forEach((id, j) => {
      points[id] = [
        row.length === 1 ? 200 : 100 + j * 200,
        70 + i * 190,
      ];
    }),
  );
  return points},[rows]);
  const positions = phone ? phonePositions : current.positions;
  const worldW = isTimelineMap ? current.width : 1400;
  const worldH = isTimelineMap ? current.height : 640;
  const fit = Math.min(w / 1400, h / worldH);
  const scale = Math.max(root!==undefined?.55:isTimelineMap?.5:.65, fit) * zoom;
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
          isTimelineMap ? worldH / 2 : 320,
        ]
      : current.positions[target];
  const left = w / 2 - cx * scale;
  const top = h / 2 - cy * scale;
  const clampVal = (v: number, min: number, max: number) =>
    Math.min(max, Math.max(min, v));
  const fitsVertically = worldH * scale <= h + 2;
  const effectiveOffsetY = fitsVertically ? 0 : offset[1];
  const panBounds = isTimelineMap
    ? {
        minX: Math.min(0, w - 72 - left - worldW * scale),
        maxX: Math.max(0, 48 - left),
        minY: fitsVertically ? 0 : h - 16 - top - worldH * scale,
        maxY: fitsVertically ? 0 : 16 - top,
      }
    : {
        minX: w * 0.35 - left - 1250 * scale,
        maxX: w * 0.65 - left - 100 * scale,
        minY: fitsVertically ? 0 : h - 16 - top - worldH * scale,
        maxY: fitsVertically ? 0 : 16 - top,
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
    const clamped = clampVal(Math.round(next * 100) / 100, 0.5, 2);
    if (clamped === zoom) return;
    setOffset(([ox, oy]) =>
      clampOffset((ox * clamped) / zoom, (oy * clamped) / zoom),
    );
    setZoom(clamped);
  }
  const wheelZoomRef = useRef({ zoom, phone, changeZoom });
  wheelZoomRef.current = { zoom, phone, changeZoom };
  useEffect(() => {
    const el = map.current;
    if (!el) return;
    function onWheelZoom(e: WheelEvent) {
      const { zoom: z, phone: isPhone, changeZoom: applyZoom } = wheelZoomRef.current;
      if (isPhone || !(e.ctrlKey || e.metaKey) || !e.deltaY) return;
      e.preventDefault();
      const factor = Math.exp(-e.deltaY * 0.0025);
      const next = Math.round(z * factor * 20) / 20;
      const fallback = e.deltaY < 0 ? z + 0.05 : z - 0.05;
      applyZoom(next === z ? fallback : next);
    }
    el.addEventListener("wheel", onWheelZoom, { passive: false });
    return () => el.removeEventListener("wheel", onWheelZoom);
  }, [timeline]);
  function reset() {
    setTarget(undefined);
    setOffset([0, 0]);
    setZoom(1);
  }
  function open(p: Person) {
    if(panel!=="Thinker")setReturnTo(panel==="Library"||panel==="Connection"?panel:"");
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
  const scrubberTicks = useMemo(() => {
    if (!isTimelineMap) return [];
    const cols = new Map<number, number>();
    for (const p of visible) {
      const x = Math.round(positions[p.id][0]);
      cols.set(x, (cols.get(x) ?? 0) + 1);
    }
    return [...cols.entries()].map(([x, count]) => ({
      pct: clampVal((x / worldW) * 100, 1, 99),
      count: Math.min(count, 3),
    }));
  }, [isTimelineMap, visible, positions, worldW]);
  const viewRefWorldX = (Math.min(w * 0.2, 160) - (left + offset[0])) / scale;
  const activeEraName = isTimelineMap
    ? timelineProgress >= 0.99
      ? current.eras[current.eras.length - 1].name
      : current.eras.reduce(
          (active, eraBand, idx) =>
            viewRefWorldX >= (idx === 0 ? -Infinity : eraBand.startX - 48)
              ? eraBand.name
              : active,
          current.eras[0].name,
        )
    : undefined;
  const start=0;
  const height=rows.length*190+12;
  useLayoutEffect(() => {
    if (!phone || index || !map.current) return;
    const el = map.current;
    const y =
      target === undefined || !(target in phonePositions)
        ? 0
        : phonePositions[target][1] - start;
    el.scrollTop = y * phoneScale - el.clientHeight / 2;
    setScrolled(el.scrollTop > 24);
  }, [phone, index, chapter, root, trad, target, w, timeline]);
  const edges=useMemo(()=>current.links.filter(([a,b,,,d])=>shown.has(a)&&shown.has(b)&&(kind==="All"||(kind==="Critique"?relation(a,b,d)==="Critique":kind==="Shared"?d:!d))),[current,kind,shown]);
  const visibleConnections = useMemo(
    () => indexConnections([...shown], edges),
    [shown, edges],
  );
  const highlighted = useMemo(() => {
    if (hover === undefined) return;
    const ids = new Set([hover]);
    for (const [a, b] of visibleConnections(hover)) {
      ids.add(a);
      ids.add(b);
    }
    return ids;
  }, [hover, visibleConnections]);
  const related = (id: number) => highlighted === undefined || highlighted.has(id);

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
          <span>Philoso<i>flow</i></span>
        </a>
        <nav>
          <a
            href={isHome||root!==undefined ? "/" : mapPath(current.title)}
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
          <button onClick={()=>library("Journeys")}>Library</button>
          <button className="about-link" onClick={() => setPanel("About")}>About</button>
          <a href="/support/">Support</a>
        </nav>
        <div className="header-actions">
          <button
            className="search box"
            aria-label="Search thinkers"
            onClick={() => setPanel("Search")}
          >
            <Search />
            <span>Search thinkers…</span>
            <kbd>/</kbd>
          </button>
          <button
            className="box theme-toggle"
            aria-label={reader.book.night ? "Use day theme" : "Use evening theme"}
            title={reader.book.night ? "Switch to day theme" : "Switch to evening theme"}
            onClick={() => reader.set({ ...reader.book, night: !reader.book.night })}
          >
            {reader.book.night ? <Sun /> : <Moon />}
          </button>
        </div>
      </header>
      <main>
        {timeline ? (
          <Timeline explore={()=>library("Journeys")}
            category={category}
            focus={focus}
            choose={showFlow}
            open={open}
          />
        ) : (
          <>
            {!index && (
              <h1 className="sr-only">
                Philosoflow — {current.title}
              </h1>
            )}
            <section className="tools">
              {!index && (
                <div className="chapters" role="group" aria-label="Maps">
                  <button
                    className="chapter-picker"
                    aria-label={root===undefined?"Choose map · "+current.title:"Exit focus · "+current.title}
                    onClick={() => root===undefined?setPanel("Choose map"):switchMap(0,byId(root),true)}
                  >
                    <Network />
                    {current.title}
                    {root===undefined?<ChevronDown />:<X/>}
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
              {(trad !== "All" || (!index && kind !== "All")) && (
                <div className="active-filters" role="group" aria-label="Active filters">
                  {trad !== "All" && (
                    <button
                      className="filter-chip"
                      aria-label={`Remove ${trad} filter`}
                      onClick={() => {
                        setTrad("All");
                        reset();
                      }}
                    >
                      {trad}
                      <X />
                    </button>
                  )}
                  {!index && kind !== "All" && (
                    <button
                      className="filter-chip"
                      aria-label={`Remove ${kind === "Shared" ? "Shared ideas" : kind} filter`}
                      onClick={() => setKind("All")}
                    >
                      {kind === "Shared" ? "Shared ideas" : kind}
                      <X />
                    </button>
                  )}
                </div>
              )}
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
              {root!==undefined?<button onClick={()=>open(byId(root))}>View profile</button>:(index || !isGreekHebrewMap) && (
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
                onClick={() => {
                  if (visible.length)
                    open(visible[Math.floor(Math.random() * visible.length)]);
                }}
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
              onScroll={(e) => {
                if (phone) setScrolled(e.currentTarget.scrollTop > 24);
              }}
              onWheel={(e) => {
                if (phone || !isTimelineMap || e.ctrlKey || e.metaKey) return;
                const delta =
                  Math.abs(e.deltaX) >= Math.abs(e.deltaY)
                    ? e.deltaX
                    : e.deltaY;
                if (!delta) return;
                setGliding(false);
                setHoveredEdge(undefined);
                setOffset(([ox, oy]) => clampOffset(ox - delta, oy));
              }}
              onPointerDown={(e) => {
                if (
                  phone ||
                  (e.target as Element).closest(
                    "button, a, .timeline-bar, .edge",
                  )
                )
                  return;
                setGliding(false);
                setHoveredEdge(undefined);
                e.currentTarget.setPointerCapture(e.pointerId);
                drag.current = [e.clientX - offset[0], e.clientY - effectiveOffsetY];
              }}
              onPointerMove={(e) => {
                if (phone || !e.currentTarget.hasPointerCapture(e.pointerId))
                  return;
                setOffset(
                  clampOffset(
                    e.clientX - drag.current[0],
                    fitsVertically ? 0 : e.clientY - drag.current[1],
                  ),
                );
              }}
            >
              <div
                className="page-frame"
                style={phone ? { height: height * phoneScale } : undefined}
              >
                <div
                  className={(gliding ? "world gliding" : "world")+(zoom<.8?" overview":zoom>1.2?" detail":"")}
                  style={{
                    transform: phone
                      ? `translate(${(w - 400 * phoneScale) / 2}px,${-start * phoneScale}px) scale(${phoneScale})`
                      : "translate(" +
                        (left + offset[0]) +
                        "px," +
                        (top + effectiveOffsetY) +
                        "px) scale(" +
                        scale +
                        ")",
                  }}
                >
                  <svg
                    width={phone ? 400 : worldW}
                    height={phone ? rows.length * 190 : worldH}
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
                    <Edges edges={edges} positions={positions} routes={trad==="All"?current.routes:undefined} phone={phone} isTimelineMap={isTimelineMap} hover={hover} inspect={inspect} onHoverEdge={setHoveredEdge}/>
                  </svg>
                  {!index &&
                    (phone
                      ? rows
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
                        onFocus={(e)=>{
                         if(!e.currentTarget.matches(":focus-visible"))return;
                         setHover(p.id);
                         if(phone)return;
                         const [x,y]=positions[p.id];
                         const px=left+offset[0]+x*scale,py=top+offset[1]+y*scale;
                         if(px<100||px>w-100||py<60||py>h-155){
                          setOffset(clampOffset(w/2-left-x*scale,h/2-42-top-y*scale))
                         }
                        }}
                        onBlur={()=>setHover(undefined)}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setHover(p.id);
                        }}
                        onPointerLeave={() => setHover(undefined)}
                        onClick={(e) => navClick(e, () => open(p))}
                      >
                        <Portrait p={p} />
                        <strong>{schools ? p.school : p.name}</strong>
                        <small>{schools ? p.name : p.date}</small>
                        {!phone&&zoom>1.2&&<small>{schools?p.date:p.school}</small>}
                      </a>
                    ))}
                </div>
              </div>
              {!phone && hoveredEdge && (() => {
                const rect = map.current?.getBoundingClientRect();
                if (!rect) return null;
                const [a, b, , , d] = hoveredEdge.link;
                const tipX = clampVal(hoveredEdge.x - rect.left, 120, Math.max(120, rect.width - 120));
                const tipY = clampVal(hoveredEdge.y - rect.top - 16, 48, Math.max(48, rect.height - 24));
                return (
                  <div
                    className="edge-tooltip"
                    role="tooltip"
                    style={{ left: tipX, top: tipY }}
                  >
                    <strong>
                      {byId(a).name} {d ? "&" : "→"} {byId(b).name}
                    </strong>
                    <small>{relation(a, b, d)} · Click to read</small>
                  </div>
                );
              })()}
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
                    <span className="timeline-ticks" aria-hidden="true">
                      {current.eras.slice(1).map((band) => (
                        <span
                          key={band.name}
                          className="timeline-era-mark"
                          style={{
                            left: `${((band.startX - 48) / worldW) * 100}%`,
                          }}
                        />
                      ))}
                      {scrubberTicks.map((tick) => (
                        <span
                          key={tick.pct}
                          className="timeline-tick"
                          data-density={tick.count}
                          style={{ left: `${tick.pct}%` }}
                        />
                      ))}
                    </span>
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
                <h1 className="index-title">
                  <span>Thinker index</span>
                  <span className="index-count">{visible.length}</span>
                </h1>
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
                    title={scrolled ? "Back to top" : "Already at top"}
                    disabled={!scrolled}
                    onClick={() =>
                      map.current?.scrollTo({ top: 0, behavior: "smooth" })
                    }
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
                    <span className="zoom-level" aria-live="polite">
                      {Math.round(zoom * 100)}%
                    </span>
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
                <button aria-label="Browse connections" className="legend" onClick={() => setPanel("Connections")}>
                  <span hidden={kind === "Shared"}>{kind==="Critique"?"Critique":"Influence"}</span>
                  <span hidden={kind === "Influence"||kind==="Critique"}>Shared ideas</span>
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
        ref={modal} className={panel==="Library"?"library":""}
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === modal.current) close();
        }}
        aria-label={panel==="Thinker"?selected?.name:panel}
      >
        <div className="flow">
          <button
            className="close"
            aria-label="Close"
            onClick={close}
          >
            <X />
          </button>
          {selected && panel === "Thinker" ? (
            <>
              <Profile selected={selected} history={history} setHistory={setHistory} reader={reader} library={library} switchMap={switchMap} showFlow={showFlow} open={open} focus={()=>{switchMap(0,undefined,true);setRoot(selected.id);triggerGlide()}}/>
            </>
          ) : (
            <>
              <h1 tabIndex={-1}>{panel}</h1>
              {panel==="Library"?<Library reader={reader} open={open}/>:panel==="Connection"&&edge?<>
                <small>{relation(edge[0],edge[1],edge[4])}</small><h2>{byId(edge[0]).name} {edge[4]?"&":"→"} {byId(edge[1]).name}</h2>
                <p>{edge[3]}</p>
                <button className="box" onClick={()=>{reader.pairWith([edge[0],edge[1]]);library("Compare")}}>Compare thinkers <ArrowRight/></button>
                <h2>Explore and read</h2>
                {edge.slice(0,2).map(id=>{const p=byId(Number(id));return <div key={p.id}><button className="option" onClick={()=>open(p)}>{p.name}<ArrowRight/></button><a href={p.url} target="_blank" rel="noreferrer">Further reading · {p.name}</a></div>})}
              </>:panel==="Connections"?<>
                <p>Arrows follow reception. A dash and dot marks a critique. Dashes alone indicate a comparison.</p>
                <button className="box" onClick={()=>setPanel("Filters")}>Filter connections</button>
                {!edges.length&&<p>No connections match these filters.</p>}
                {edges.map(e=><button className="option path" key={e[0]+"-"+e[1]} onClick={()=>inspect(e)}><span>{byId(e[0]).name} {e[4]?"&":"→"} {byId(e[1]).name}<small>{relation(e[0],e[1],e[4])}</small></span><ArrowRight/></button>)}
              </>:panel === "Search" ? (
                <SearchPanel openSearchResult={openSearchResult}/>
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
                  {root===undefined&&<><h2>Tradition or period</h2>
                  {["All", ...options].map((t) => (
                    <button
                      className="option"
                      key={t} aria-pressed={trad===t}
                      onClick={() => {
                        setTrad(t);
                        reset();
                      }}
                    >
                      {t}
                      {trad === t && <Check />}
                    </button>
                  ))}
                  </>}
                  {!index && (
                    <>
                      <h2>Connections</h2>
                      {["All", "Influence", "Critique", "Shared"].map((k) => (
                        <button
                          className="option"
                          key={k} aria-pressed={kind===k}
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
                    Select a line or open the connection legend to read the evidence behind it. Use Library for guided journeys, comparisons, saved reading and the evening theme. Choose a historical map above the portraits, or select Flows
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
                    Philosoflow is free and ad-free.{" "}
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
