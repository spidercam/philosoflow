import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createRoot } from "react-dom/client";
import { navClick, Portrait } from "./common";
import { type EdgeHover, Edges } from "./edges";
import { connectionsFor, indexConnections } from "./graph";
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  CircleHelp,
  Maximize,
  Minus,
  Network,
  Plus,
  Shuffle,
  SlidersHorizontal,
  X,
} from "./icons";
import { relation } from "./map-layout";
import { MapModal } from "./map-modal";
import { useReader } from "./reader";
import { TimelineBar } from "./timeline-bar";
import { clampVal, useMapViewport } from "./use-map-viewport";
import "@fontsource-variable/source-sans-3/index.css";
import "@fontsource/eb-garamond/latin-500.css";
import { byId, type links, type Person, people } from "./data";
import { DEFAULT_MAP_INDEX, isFullTimelineMap, useNavigation } from "./navigation";
import "./style.css";
import "./polish.css";
import { flows } from "./flows";
import type { SearchResult } from "./search";
import { SiteHeader } from "./site-header";
import { flowPath, mapPath, thinkerPath } from "./slugs";

const Timeline = lazy(() => import("./timeline").then((m) => ({ default: m.Timeline })));

interface EdgeTooltipHandle {
  move: (x: number, y: number) => void;
}

function EdgeTooltip({
  link,
  mapRef,
  handleRef,
}: {
  link?: EdgeHover["link"];
  mapRef: React.RefObject<HTMLDivElement | null>;
  handleRef: React.RefObject<EdgeTooltipHandle | null>;
}) {
  const tipRef = useRef<HTMLDivElement>(null);
  const posRef = useRef<{ x: number; y: number } | undefined>(undefined);

  const position = useCallback(
    (x: number, y: number) => {
      posRef.current = { x, y };
      const tip = tipRef.current;
      const rect = mapRef.current?.getBoundingClientRect();
      if (!tip || !rect) return;
      const tipX = clampVal(x - rect.left, 158, rect.width - 158);
      const tipY = clampVal(y - rect.top - 16, 86, Math.max(86, rect.height - 24));
      tip.style.left = `${tipX}px`;
      tip.style.top = `${tipY}px`;
    },
    [mapRef],
  );

  useImperativeHandle(handleRef, () => ({ move: position }), [position]);

  useLayoutEffect(() => {
    if (link && posRef.current) {
      position(posRef.current.x, posRef.current.y);
    }
  }, [link, position]);

  if (!link) return null;
  const [a, b, , , d] = link;
  return (
    <div ref={tipRef} className="edge-tooltip" role="tooltip">
      <strong>
        {byId(a).name} {d ? "&" : "→"} {byId(b).name}
      </strong>
      <small>{relation(a, b, d)} · Click to read</small>
    </div>
  );
}

const periods = [
  "Ancient",
  "African",
  "Latin American",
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
  const navigation = useNavigation();
  const {
    schools,
    setSchools,
    root,
    setRoot,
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
    offset,
    setOffset,
    selected,
    current,
    isGreekHebrewMap,
  } = navigation;
  const reader = useReader(panel === "Thinker" ? selected : undefined);
  const [edge, setEdge] = useState<(typeof links)[number]>();
  const [returnTo, setReturnTo] = useState("");
  function library(tab: string) {
    reader.switchTab(tab);
    reader.visit(undefined);
    setPanel("Library");
  }
  const inspect = useCallback(
    (link: (typeof links)[number]) => {
      setEdge(link);
      setPanel("Connection");
    },
    [setPanel],
  );
  function close() {
    setPanel(panel === "Thinker" ? returnTo : "");
    setReturnTo("");
    setHistory([]);
  }
  const isTimelineMap = isFullTimelineMap(current);

  function showFlow(i: number, id?: number) {
    setPanel("");
    setTimeline(true);
    setIndex(false);
    setRoot(undefined);
    setIsHome(false);
    setCategory(i);
    setFocus(id);
  }

  function switchMap(i: number, focusPerson?: Person, asHome = false) {
    setTimeline(false);
    setRoot(undefined);
    setChapter(i);
    setIsHome(asHome);
    setHover(undefined);
    setHoveredEdgeLink(undefined);
    setPanel("");
    setIndex(false);
    setTrad("All");
    setKind("All");
    reset();
    setTarget(focusPerson?.id);
    if (focusPerson) triggerGlide();
  }

  const [hover, setHover] = useState<number>();
  const [hoveredEdgeLink, setHoveredEdgeLink] = useState<EdgeHover["link"]>();
  const edgeTooltipRef = useRef<EdgeTooltipHandle>(null);
  const handleEdgeHoverMove = useCallback((x: number, y: number) => {
    edgeTooltipRef.current?.move(x, y);
  }, []);
  const [scrolled, setScrolled] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const drag = useRef<number[]>([]);
  useEffect(() => {
    function keys(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPanel("Search");
        return;
      }
      if (e.key !== "/" || e.ctrlKey || e.altKey || e.metaKey || modal.current?.open) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.matches("input, textarea, select") || target.isContentEditable)) return;
      e.preventDefault();
      setPanel("Search");
    }
    window.addEventListener("keydown", keys);
    return () => window.removeEventListener("keydown", keys);
  }, [setPanel]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll modal to top when switching thinkers while panel stays "Thinker"
  useEffect(() => {
    if (panel) {
      if (!modal.current?.open) modal.current?.showModal();
      modal.current?.scrollTo(0, 0);
      if (panel !== "Search") modal.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: true });
      if (panel === "Search") {
        modal.current?.querySelector("input")?.focus();
      }
    } else {
      if (modal.current?.open) modal.current?.close();
      setHistory([]);
    }
  }, [panel, selected, setHistory]);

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

  const visible = useMemo(
    () =>
      people
        .filter((p) => (index || p.id in current.positions) && matches(p, trad))
        .sort((a, b) =>
          index
            ? 0
            : current.positions[a.id][0] - current.positions[b.id][0] ||
              current.positions[a.id][1] - current.positions[b.id][1],
        ),
    [current, index, trad],
  );
  const shown = useMemo(() => new Set(visible.map((p) => p.id)), [visible]);
  const {
    map,
    world,
    liveOffset,
    applyLivePan,
    flushLivePan,
    rows,
    w,
    h,
    phone,
    phoneScale,
    phonePositions,
    positions,
    worldW,
    worldH,
    scale,
    left,
    top,
    fitsVertically,
    effectiveOffsetY,
    panBounds,
    clampOffset,
    gliding,
    setGliding,
    triggerGlide,
    panToWorldX,
    changeZoom,
    reset,
  } = useMapViewport(navigation, visible, shown);

  function open(p: Person) {
    if (panel !== "Thinker") setReturnTo(panel === "Library" || panel === "Connection" ? panel : "");
    setHistory(panel === "Thinker" ? [...history, p] : [p]);
    setPanel("Thinker");
    setHover(undefined);
  }
  const options = periods.filter((t) => index || people.some((p) => matches(p, t) && p.id in current.positions));
  const start = 0;
  const height = rows.length * 190 + 12;
  useLayoutEffect(() => {
    if (timeline || !phone || index || !map.current) return;
    const el = map.current;
    const y = target === undefined || !(target in phonePositions) ? 0 : phonePositions[target][1] - start;
    el.scrollTop = y * phoneScale - el.clientHeight / 2;
    setScrolled(el.scrollTop > 24);
  }, [phone, index, phonePositions, phoneScale, target, timeline, map]);
  const edges = useMemo(
    () =>
      current.links.filter(
        ([a, b, , , d]) =>
          shown.has(a) &&
          shown.has(b) &&
          (kind === "All" || (kind === "Critique" ? relation(a, b, d) === "Critique" : kind === "Shared" ? d : !d)),
      ),
    [current, kind, shown],
  );
  const visibleConnections = useMemo(
    () => (isTimelineMap && trad === "All" && kind === "All" ? connectionsFor : indexConnections([...shown], edges)),
    [isTimelineMap, trad, kind, shown, edges],
  );
  const hoveredLink = !phone && isTimelineMap ? hoveredEdgeLink : undefined;
  const highlighted = useMemo(() => {
    if (hoveredLink) return new Set([hoveredLink[0], hoveredLink[1]]);
    if (hover === undefined) return;
    const ids = new Set([hover]);
    for (const [a, b] of visibleConnections(hover)) {
      ids.add(a);
      ids.add(b);
    }
    return ids;
  }, [hover, hoveredLink, visibleConnections]);
  const related = (id: number) => highlighted === undefined || highlighted.has(id);

  function listing(list: Person[]) {
    return (
      <div className="listing">
        {list.map((p) => (
          <a key={p.id} href={thinkerPath(p.name)} onClick={(e) => navClick(e, () => open(p))}>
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
      <SiteHeader
        current={timeline ? "flows" : index ? "index" : "map"}
        night={reader.book.night}
        onToggleNight={() => reader.set({ ...reader.book, night: !reader.book.night })}
        onBrandClick={(e) =>
          navClick(e, () => {
            switchMap(DEFAULT_MAP_INDEX, undefined, true);
            setIndex(false);
            setSchools(false);
            setTrad("All");
            setKind("All");
          })
        }
        mapHref={isHome || root !== undefined ? "/" : mapPath(current.title)}
        onMapClick={(e) =>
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
        flowsHref={flowPath(flows[category].theme)}
        onFlowsClick={(e) => navClick(e, () => showFlow(category))}
        onIndexClick={() => {
          setTimeline(false);
          if (!index) {
            setTrad("All");
            setKind("All");
            reset();
          }
          setIndex(true);
        }}
        onLibraryClick={() => library("Journeys")}
        onAboutClick={() => setPanel("About")}
        onSearchClick={() => setPanel("Search")}
      />
      <main id="main-content" tabIndex={-1}>
        {timeline ? (
          <Suspense
            fallback={
              <p className="modal-loading" role="status">
                Loading…
              </p>
            }
          >
            <Timeline
              explore={() => library("Journeys")}
              category={category}
              focus={focus}
              choose={showFlow}
              open={open}
            />
          </Suspense>
        ) : (
          <>
            {!index && <h1 className="sr-only">Philosoflow — {current.title}</h1>}
            <section className="tools">
              {!index && (
                <div className="chapters" role="group" aria-label="Maps">
                  <button
                    type="button"
                    className="chapter-picker"
                    aria-label={root === undefined ? "Choose map · " + current.title : "Exit focus · " + current.title}
                    onClick={() => (root === undefined ? setPanel("Choose map") : switchMap(0, byId(root), true))}
                  >
                    <Network />
                    {current.title}
                    {root === undefined ? <ChevronDown /> : <X />}
                  </button>
                </div>
              )}
              <button type="button" className="box filters" aria-label="Filters" onClick={() => setPanel("Filters")}>
                <SlidersHorizontal />
                <span>Filters</span>
                {kind !== "All" || trad !== "All" ? " •" : ""}
              </button>
              {(trad !== "All" || (!index && kind !== "All")) && (
                <div className="active-filters" role="group" aria-label="Active filters">
                  {trad !== "All" && (
                    <button
                      type="button"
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
                      type="button"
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
                    type="button"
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
              {root !== undefined ? (
                <button type="button" onClick={() => open(byId(root))}>
                  View profile
                </button>
              ) : phone && isTimelineMap && !index && trad === "All" ? (
                <label className="period era-picker">
                  Jump to era <ChevronDown />
                  <select
                    aria-label="Jump to era"
                    value=""
                    onChange={(event) => {
                      const row = rows.findIndex((ids) => ids.some((id) => byId(id).era === event.target.value));
                      if (row >= 0) map.current?.scrollTo({ top: row * 190 * phoneScale });
                    }}
                  >
                    <option value="" disabled>
                      Jump to era
                    </option>
                    {current.eras.map((band) => (
                      <option key={band.name} value={band.name}>
                        {band.name} · {band.years}
                      </option>
                    ))}
                  </select>
                </label>
              ) : (
                (index || !isGreekHebrewMap) && (
                  <button type="button" className="period" onClick={() => setPanel("Filters")}>
                    {trad === "All" ? "All periods" : trad}
                    <ChevronDown />
                  </button>
                )
              )}
              {!index && (
                <button type="button" className="schools" aria-pressed={schools} onClick={() => setSchools(!schools)}>
                  <span className="switch" />
                  Schools
                </button>
              )}
              <button
                type="button"
                className="random"
                aria-label="Random thinker"
                onClick={() => {
                  if (visible.length) open(visible[Math.floor(Math.random() * visible.length)]);
                }}
              >
                <Shuffle />
                <span>Random thinker</span>
              </button>
            </section>
            <div
              className={(phone ? "map vertical" : "map") + (isTimelineMap ? " full-timeline" : "")}
              hidden={index}
              ref={map}
              tabIndex={index ? undefined : 0}
              role="region"
              aria-label={
                phone
                  ? "Philosophy map. Use arrow keys to scroll."
                  : "Philosophy map. Use arrow keys to pan, plus and minus to zoom, and 0 to reset the view."
              }
              onKeyDown={(e) => {
                if (index || e.target !== e.currentTarget || modal.current?.open) return;
                if (e.ctrlKey || e.metaKey || e.altKey) return;
                const key = e.key;
                if (key === "ArrowLeft" || key === "ArrowRight" || key === "ArrowUp" || key === "ArrowDown") {
                  e.preventDefault();
                  const step = e.shiftKey ? 160 : 72;
                  const dx = key === "ArrowLeft" ? step : key === "ArrowRight" ? -step : 0;
                  const dy = key === "ArrowUp" ? step : key === "ArrowDown" ? -step : 0;
                  if (phone) {
                    map.current?.scrollBy({ top: -dy, left: -dx });
                    return;
                  }
                  setGliding(false);
                  setHoveredEdgeLink(undefined);
                  setOffset(([ox, oy]) => clampOffset(ox + dx, oy + dy));
                  return;
                }
                if (phone) return;
                if (key === "+" || key === "=") {
                  e.preventDefault();
                  changeZoom(zoom + 0.25);
                } else if (key === "-" || key === "_") {
                  e.preventDefault();
                  changeZoom(zoom - 0.25);
                } else if (key === "0") {
                  e.preventDefault();
                  reset();
                }
              }}
              onScroll={(e) => {
                if (phone) setScrolled(e.currentTarget.scrollTop > 24);
              }}
              onWheel={(e) => {
                if (phone || !isTimelineMap || e.ctrlKey || e.metaKey) return;
                const delta = Math.abs(e.deltaX) >= Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
                if (!delta) return;
                setGliding(false);
                setHoveredEdgeLink(undefined);
                const [ox, oy] = liveOffset.current;
                applyLivePan(ox - delta, oy, 120);
              }}
              onPointerDown={(e) => {
                if (phone || (e.target as Element).closest("button, a, .timeline-bar, .edge")) return;
                setGliding(false);
                setHoveredEdgeLink(undefined);
                e.currentTarget.setPointerCapture(e.pointerId);
                const [ox, oy] = liveOffset.current;
                drag.current = [e.clientX - ox, e.clientY - (fitsVertically ? 0 : oy)];
              }}
              onPointerMove={(e) => {
                if (phone || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
                applyLivePan(e.clientX - drag.current[0], fitsVertically ? 0 : e.clientY - drag.current[1]);
              }}
              onPointerUp={(e) => {
                if (phone || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
                flushLivePan();
              }}
              onPointerCancel={(e) => {
                if (phone || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
                flushLivePan();
              }}
            >
              <div className="page-frame" style={phone ? { height: height * phoneScale } : undefined}>
                <div
                  ref={world}
                  className={
                    (gliding ? "world gliding" : "world") + (zoom < 0.8 ? " overview" : zoom > 1.2 ? " detail" : "")
                  }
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
                  <svg width={phone ? 400 : worldW} height={phone ? rows.length * 190 : worldH} aria-hidden="true">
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
                          <path className={t} fill="var(--line)" d="M0 1 10 5 0 9 3 5Z" />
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
                            <text className="era-title" x={band.startX + 12} y={32}>
                              {band.name}
                            </text>
                            <text className="era-years" x={band.startX + 12} y={50}>
                              {band.years}
                            </text>
                          </g>
                        ))}
                        <line className="axis-line" x1={48} y1={64} x2={worldW - 58} y2={64} />
                        {current.ticks.map((tick) => (
                          <g key={tick.x}>
                            <line className="tick-line" x1={tick.x} y1={59} x2={tick.x} y2={69} />
                            <text className="tick-label" x={tick.x} y={84} textAnchor="middle">
                              {tick.label}
                            </text>
                          </g>
                        ))}
                      </g>
                    )}
                    <Edges
                      edges={edges}
                      positions={positions}
                      routes={trad === "All" ? current.routes : undefined}
                      phone={phone}
                      isTimelineMap={isTimelineMap}
                      hover={hover}
                      hoveredLink={hoveredLink}
                      inspect={inspect}
                      onHoverLink={setHoveredEdgeLink}
                      onHoverMove={handleEdgeHoverMove}
                    />
                  </svg>
                  {!index &&
                    (phone
                      ? rows
                          .flat()
                          .map(byId)
                          .filter((p) => shown.has(p.id))
                      : visible
                    ).map((p) => (
                      <a
                        className={hoveredLink && related(p.id) ? "node endpoint" : "node"}
                        key={p.id}
                        href={thinkerPath(p.name)}
                        style={{
                          left: positions[p.id][0],
                          top: positions[p.id][1],
                          opacity: related(p.id) ? 1 : 0.34,
                        }}
                        onFocus={(e) => {
                          if (!e.currentTarget.matches(":focus-visible")) return;
                          setHover(p.id);
                          if (phone) return;
                          const [x, y] = positions[p.id];
                          const px = left + offset[0] + x * scale,
                            py = top + offset[1] + y * scale;
                          if (px < 100 || px > w - 100 || py < 60 || py > h - 155) {
                            setOffset(clampOffset(w / 2 - left - x * scale, h / 2 - 42 - top - y * scale));
                          }
                        }}
                        onBlur={() => setHover(undefined)}
                        onPointerEnter={(e) => {
                          if (e.pointerType === "mouse") setHover(p.id);
                        }}
                        onPointerLeave={() => setHover(undefined)}
                        onClick={(e) => navClick(e, () => open(p))}
                      >
                        <Portrait p={p} />
                        <strong>{schools ? p.school : p.name}</strong>
                        <small>{schools ? p.name : p.date}</small>
                        {!phone && zoom > 1.2 && <small>{schools ? p.date : p.school}</small>}
                      </a>
                    ))}
                </div>
              </div>
              {!phone && <EdgeTooltip link={hoveredEdgeLink} mapRef={map} handleRef={edgeTooltipRef} />}
              {!phone && isTimelineMap && !index && (
                <TimelineBar
                  eras={current.eras}
                  visible={visible}
                  positions={positions}
                  worldW={worldW}
                  w={w}
                  scale={scale}
                  left={left}
                  offset={offset}
                  panBounds={panBounds}
                  setGliding={setGliding}
                  triggerGlide={triggerGlide}
                  setOffset={setOffset}
                  clampOffset={clampOffset}
                  panToWorldX={panToWorldX}
                />
              )}
            </div>
            {index ? (
              <article>
                <h1 className="index-title">
                  <span>Thinker index</span>
                  <span className="index-count">{visible.length}</span>
                </h1>
                {listing([...visible].sort((a, b) => a.name.localeCompare(b.name)))}
              </article>
            ) : (
              <footer>
                {phone ? (
                  <button
                    type="button"
                    className="box help"
                    aria-label="Back to top"
                    title={scrolled ? "Back to top" : "Already at top"}
                    disabled={!scrolled}
                    onClick={() => map.current?.scrollTo({ top: 0, behavior: "smooth" })}
                  >
                    <ArrowUp />
                  </button>
                ) : (
                  <div className="box zoom">
                    <button
                      type="button"
                      aria-label="Zoom out"
                      title="Zoom out"
                      disabled={zoom <= 0.5}
                      onClick={() => changeZoom(zoom - 0.25)}
                    >
                      <Minus />
                    </button>
                    <span className="zoom-level" aria-live="polite">
                      {Math.round(zoom * 100)}%
                    </span>
                    <button
                      type="button"
                      aria-label="Zoom in"
                      title="Zoom in"
                      disabled={zoom >= 2}
                      onClick={() => changeZoom(zoom + 0.25)}
                    >
                      <Plus />
                    </button>
                    <button type="button" aria-label="Reset view" title="Reset view" onClick={reset}>
                      <Maximize />
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  className="legend"
                  title="Browse connections"
                  onClick={() => setPanel("Connections")}
                >
                  <span hidden={kind === "Shared"}>{kind === "Critique" ? "Critique" : "Influence"}</span>
                  <span hidden={kind === "Influence" || kind === "Critique"}>Shared ideas</span>
                </button>
                <button
                  type="button"
                  className="box help"
                  aria-label="Map help"
                  title="Map help"
                  onClick={() => setPanel("About")}
                >
                  <CircleHelp />
                </button>
              </footer>
            )}
          </>
        )}
      </main>
      <MapModal
        modal={modal}
        map={map}
        panel={panel}
        setPanel={setPanel}
        close={close}
        selected={selected}
        history={history}
        setHistory={setHistory}
        reader={reader}
        library={library}
        switchMap={switchMap}
        showFlow={showFlow}
        open={open}
        focusThinker={(id) => {
          switchMap(0, undefined, true);
          setRoot(id);
          triggerGlide();
        }}
        edge={edge}
        edges={edges}
        inspect={inspect}
        openSearchResult={openSearchResult}
        chapter={chapter}
        root={root}
        options={options}
        trad={trad}
        setTrad={setTrad}
        kind={kind}
        setKind={setKind}
        index={index}
        visibleCount={visible.length}
        reset={reset}
        phone={phone}
      />
    </>
  );
}
if (!document.querySelector("main.reference")) {
  createRoot(document.getElementById("root")!).render(<App />);
}
