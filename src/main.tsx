import { useLayoutEffect, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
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
import { people, chapters, links, byId, type Person } from "./data";
import "./style.css";

function Portrait({ p }: { p: Person }) {
  return (
    <span className={"portrait " + p.tradition}>
      <span
        style={{
          backgroundImage: `url(/portraits/${p.id}.webp)`,
        }}
      />
    </span>
  );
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
function App() {
  const [index, setIndex] = useState(false),
    [query, setQuery] = useState("");
  const [panel, setPanel] = useState(""),
    [history, setHistory] = useState<Person[]>([]);
  const selected = history.at(-1);
  const [trad, setTrad] = useState("All"),
    [kind, setKind] = useState("All");
  const [chapter, setChapter] = useState(0);
  const current = chapters[chapter];
  const [target, setTarget] = useState<number>();
  function switchMap(i: number, focus?: Person) {
    setChapter(i);
    setHover(undefined);
    setPanel("");
    setIndex(false);
    setTrad("All");
    setKind("All");
    reset();
    setTarget(focus?.id);
  }
  function center(width: number, i: number) {
    return width < 950 ? (i === 0 ? 895 : 550) : 700;
  }
  const [schools, setSchools] = useState(false);
  const [hover, setHover] = useState<number>();
  const [zoom, setZoom] = useState(1),
    [offset, setOffset] = useState([0, 0]);
  const map = useRef<HTMLDivElement>(null),
    modal = useRef<HTMLDialogElement>(null);
  const drag = useRef<number[]>([]);
  const [size, setSize] = useState([innerWidth, innerHeight]);
  useEffect(() => {
    const observer = new ResizeObserver(
      ([e]) =>
        e.contentRect.width &&
        setSize([e.contentRect.width, e.contentRect.height]),
    );
    observer.observe(map.current!);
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
  }, []);
  useEffect(() => {
    if (panel) {
      modal.current?.showModal();
      modal.current?.scrollTo(0, 0);
      modal.current?.querySelector("input")?.focus();
    } else {
      modal.current?.close();
      setHistory([]);
      setQuery("");
    }
  }, [panel, selected]);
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
  const fit = Math.min(w / 1400, h / 640);
  const scale = Math.max(0.82, fit) * zoom;
  const [cx, cy] =
    target === undefined
      ? [center(w, chapter), 320]
      : current.positions[target];
  const left = w / 2 - cx * scale;
  const top = h / 2 - cy * scale;
  function changeZoom(next: number) {
    setOffset(offset.map((v) => (v * next) / zoom));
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
  const visible = people.filter(
    (p) =>
      (index || p.id in current.positions) &&
      (trad === "All" || trad === p.tradition),
  );
  const ys = index ? [70] : visible.map((p) => phonePositions[p.id][1]);
  const start = Math.min(...ys) - 70;
  const height = Math.max(...ys) + 125 - start;
  useLayoutEffect(() => {
    if (!phone || index || !map.current) return;
    const el = map.current;
    const y = target === undefined ? 0 : phonePositions[target][1] - start;
    el.scrollTop = y * phoneScale - el.clientHeight / 2;
  }, [phone, index, chapter, trad, target, w]);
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
          <button key={p.id} onClick={() => open(p)}>
            <Portrait p={p} />
            <span>
              <strong>{p.name}</strong>
              {p.school} · {p.date}
            </span>
            <ArrowRight />
          </button>
        ))}
        {!list.length && <p>No matches. Try a name, school or idea.</p>}
      </div>
    );
  }
  return (
    <>
      <header>
        <button
          className="brand"
          onClick={() => {
            switchMap(0);
            setIndex(false);
            setSchools(false);
            setTrad("All");
            setKind("All");
          }}
        >
          <img src="./temple.svg" alt="" />
          Philosophy <i>Flow</i>
        </button>
        <nav>
          {["Map", "Index", "About"].map((v, i) => (
            <button
              key={v}
              aria-pressed={+index === i}
              onClick={() => (i === 2 ? setPanel("About") : setIndex(!!i))}
            >
              {i === 0 ? <Network /> : i === 1 ? <List /> : null}
              {v}
            </button>
          ))}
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
        <section className="tools">
          {!index && (
            <div className="chapters" role="group" aria-label="Maps">
              {chapters.map((c, i) => (
                <button
                  key={c.title}
                  aria-pressed={chapter === i}
                  onClick={() => {
                    switchMap(i);
                    map.current?.scrollTo(0, 0);
                  }}
                >
                  {c.title}
                </button>
              ))}
            </div>
          )}
          <button
            className="box filters"
            aria-label="Filters"
            onClick={() => setPanel("Filters")}
          >
            <SlidersHorizontal />
            <span>Filters</span>
            {kind !== "All" ? " •" : ""}
          </button>
          {["Greek", "Hebrew"].map((t) => (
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
          className={phone ? "map vertical" : "map"}
          hidden={index}
          ref={map}
          onPointerDown={(e) => {
            if (phone || (e.target as Element).closest("button")) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = [e.clientX - offset[0], e.clientY - offset[1]];
          }}
          onPointerMove={(e) => {
            if (phone || !e.currentTarget.hasPointerCapture(e.pointerId))
              return;
            const clamp = (v: number, min: number, max: number) =>
              Math.min(max, Math.max(min, v));
            setOffset([
              clamp(
                e.clientX - drag.current[0],
                w * 0.35 - left - 1250 * scale,
                w * 0.65 - left - 100 * scale,
              ),
              clamp(
                e.clientY - drag.current[1],
                h * 0.35 - top - 520 * scale,
                h * 0.65 - top - 100 * scale,
              ),
            ]);
          }}
        >
          <div
            className="page-frame"
            style={phone ? { height: height * phoneScale } : undefined}
          >
            <div
              className="world"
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
                width={phone ? 400 : 1400}
                height={phone ? current.rows.length * 190 : 640}
                aria-hidden="true"
              >
                <defs>
                  {["Greek", "Hebrew"].map((t) => (
                    <marker
                      key={t}
                      id={t}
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
                {edges.map(([a, b, c, , d]) => {
                  const from = byId(a);
                  const [fx, fy] = positions[a],
                    [tx, ty] = positions[b];
                  const [x, y] = c.split(" ").slice(-2).map(Number);
                  const angle = Math.atan2(ty - y, tx - x);
                  return (
                    <path
                      key={a + "-" + b}
                      className={from.tradition}
                      opacity={
                        hover === undefined || [a, b].includes(hover) ? 1 : 0.16
                      }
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
                      markerEnd={d ? undefined : "url(#" + from.tradition + ")"}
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
                  <button
                    className="node"
                    key={p.id}
                    style={{
                      left: positions[p.id][0],
                      top: positions[p.id][1],
                      opacity: related(p.id) ? 1 : 0.34,
                    }}
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setHover(p.id);
                    }}
                    onPointerLeave={() => setHover(undefined)}
                    onClick={() => open(p)}
                  >
                    <Portrait p={p} />
                    <strong>{schools ? p.school : p.name}</strong>
                    <small>{schools ? p.name : p.date}</small>
                  </button>
                ))}
            </div>
          </div>
        </div>
        {index ? (
          <article>
            <h1>Thinker index</h1>
            {listing([...visible].sort((a, b) => a.name.localeCompare(b.name)))}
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
      </main>
      <dialog
        ref={modal}
        onCancel={() => setPanel("")}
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
              <Portrait p={selected} />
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
                      : "Further reading"}{" "}
                <ArrowUpRight />
              </a>
              <div className="locate">
                {chapters.map(
                  (c, i) =>
                    selected.id in c.positions && (
                      <button
                        key={c.title}
                        className="box"
                        onClick={() => switchMap(i, selected)}
                      >
                        <Network />
                        {c.title}
                      </button>
                    ),
                )}
              </div>
              <h2>Connections</h2>
              {links
                .filter(([a, b]) => [a, b].includes(selected.id))
                .map(([a, b, , note, d]) => {
                  const other = byId(a === selected.id ? b : a);
                  return (
                    <button
                      key={other.id}
                      className="connection"
                      onClick={() => open(other)}
                    >
                      <span>
                        {d
                          ? "Shared ideas with"
                          : a === selected.id
                            ? "Influenced"
                            : "Influenced by"}{" "}
                        <strong>{other.name}</strong> <ArrowRight />
                      </span>
                      {note}
                    </button>
                  );
                })}
            </>
          ) : (
            <>
              <h1>{panel}</h1>
              {panel === "Search" ? (
                <>
                  <input
                    type="search"
                    aria-label="Search"
                    placeholder="Name, school or idea"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                  {listing(
                    people.filter((p) =>
                      [p.name, p.school, p.summary, p.tradition]
                        .join(" ")
                        .toLowerCase()
                        .includes(query.trim().toLowerCase()),
                    ),
                  )}
                </>
              ) : panel === "Filters" ? (
                <>
                  <h2>Tradition</h2>
                  {["All", "Greek", "Hebrew"].map((t) => (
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
                    Choose a map above the portraits. Foundations follows early
                    Greek and Hebrew thought. The Good Life explores virtue,
                    pleasure and wisdom. Turn on Schools to see the traditions
                    and themes associated with each thinker. Select a portrait
                    to explore a thinker’s ideas and follow their connections.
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
                    This first collection follows ancient Greek philosophy and
                    Hebrew prophetic and wisdom traditions into Alexandria. Read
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
