import { useEffect, useMemo, useState } from "react";
import { useBranchSaves } from "./branch-saves";
import { Portrait } from "./common";
import { byId, type Person, people } from "./data";
import { flows } from "./flows";
import { connectionsFor } from "./graph";
import { ArrowLeftRight, ArrowRight, Bookmark, BookOpen, Check, Columns2, Moon, Network, Search, Sun } from "./icons";
import { journeys } from "./journeys";
import { relation } from "./map-layout";
import { excerpts, glossary, names, reading } from "./reading";
import { normalizeText } from "./slugs";

const sorted = [...people].sort((a, b) => a.name.localeCompare(b.name));
const key = "philosophy-flow.reader.v1";
type RecordBook = {
  saved: number[];
  recent: number[];
  paths: number[];
  progress: number[];
  last: number | null;
  night: boolean;
};
const empty: RecordBook = { saved: [], recent: [], paths: [], progress: [], last: null, night: false };
function restore(): RecordBook {
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? "null");
    const ids = (list: unknown, valid: (n: number) => unknown) =>
      Array.isArray(list) ? list.filter((n) => Number.isInteger(n) && valid(n)) : [];
    if (data)
      return {
        saved: ids(data.saved, byId),
        recent: ids(data.recent, byId),
        paths: ids(data.paths, (n) => journeys[n]),
        night: data.night === true,
        last: Number.isInteger(data.last) && journeys[data.last] ? data.last : null,
        progress: journeys.map((j, i) => {
          const n = data.progress?.[i];
          return Number.isInteger(n) && n >= 0 && n <= j.steps.length ? n : 0;
        }),
      };
  } catch {}
  return empty;
}
export function useReader(person?: Person) {
  const [book, set] = useState(restore);
  const [temporary, warn] = useState(false);
  const [pair, pairWith] = useState([6, 7]);
  const [journey, visit] = useState<number>();
  const [tab, switchTab] = useState(() =>
    new URLSearchParams(location.search).get("tab") === "notebook" ? "Notebook" : "Journeys",
  );
  useEffect(() => {
    document.documentElement.dataset.theme = book.night ? "evening" : "day";
    try {
      localStorage.setItem(key, JSON.stringify(book));
    } catch {
      warn(true);
    }
  }, [book]);
  useEffect(() => {
    if (person) set((b) => (b.recent[0] === person.id ? b : { ...b, recent: [person.id, ...b.recent].slice(0, 40) }));
  }, [person]);
  function toggle(field: "saved" | "paths", id: number) {
    set((b) => ({ ...b, [field]: b[field].includes(id) ? b[field].filter((n) => n !== id) : [id, ...b[field]] }));
  }
  function go(i: number, n = book.progress[i] ?? 0) {
    visit(i);
    switchTab("Journeys");
    set((b) => ({ ...b, last: i, progress: journeys.map((_, k) => (i === k ? n : (b.progress[k] ?? 0))) }));
  }
  return { book, set, temporary, pair, pairWith, journey, visit, tab, switchTab, toggle, go };
}
type Reader = ReturnType<typeof useReader>;
type Open = (p: Person) => void;
function ConnectionPath({ from, to, open, historical }: { from: number; to: number; open: Open; historical: boolean }) {
  const { path, reverse } = useMemo(() => {
    const path = connectionsFor.shortestPath(from, to, historical ? "historical" : "all");
    const reverse = historical && !path.length && connectionsFor.shortestPath(to, from, "historical").length > 0;
    return { path, reverse };
  }, [from, to, historical]);
  if (historical && !path.length)
    return (
      <p role="status">
        The atlas has no historical path from {byId(from).name} to {byId(to).name}.{" "}
        {reverse
          ? "Swap thinkers to follow the arrows in the other direction."
          : "Turn off the filter to include shared ideas and follow arrows in either direction."}
      </p>
    );
  if (!path.length) return <p>No connection between these thinkers is recorded in the atlas yet.</p>;
  if (path.length === 1) {
    const [, , , note, comparison] = path[0];
    return (
      <div className="inset">
        <h2>{comparison ? "Shared ideas" : "Historical connection"}</h2>
        <p>{note}</p>
      </div>
    );
  }
  let current = from;
  return (
    <details className="guide connection-path" key={from + "-" + to}>
      <summary>Trace the connection · {path.length} links</summary>
      <ol>
        {path.map(([a, b, , note, comparison]) => {
          const previous = current;
          current = a === previous ? b : a;
          const next = byId(current);
          return (
            <li key={current}>
              <small>{relation(a, b, comparison)}</small>
              <strong>
                {byId(previous).name} {comparison ? "·" : a === previous ? "→" : "←"} {next.name}
              </strong>
              <p>{note}</p>
              {current !== to && (
                <button onClick={() => open(next)}>
                  Read about {next.name} <ArrowRight />
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </details>
  );
}
function SharedLineage({ from, to, open }: { from: number; to: number; open: Open }) {
  const { ancestors, descendants } = useMemo(
    () => ({
      ancestors: connectionsFor.sharedLineage(from, to, "ancestors"),
      descendants: connectionsFor.sharedLineage(from, to, "descendants"),
    }),
    [from, to],
  );
  if (!ancestors.length && !descendants.length) return null;
  const summary =
    ancestors.length && descendants.length
      ? `Shared lineage · ${ancestors.length} ${ancestors.length === 1 ? "influence" : "influences"}, ${descendants.length} ${descendants.length === 1 ? "heir" : "heirs"}`
      : ancestors.length
        ? `Shared influences · ${ancestors.length}`
        : `Shared legacy · ${descendants.length}`;
  const list = (title: string, ids: number[]) =>
    ids.length ? (
      <>
        <p className="lineage-heading">
          <strong>{title}</strong>
        </p>
        <div className="lineage-list">
          {ids.slice(0, 8).map((id) => {
            const p = byId(id);
            return (
              <button key={id} className="box" onClick={() => open(p)}>
                {p.name} <ArrowRight />
              </button>
            );
          })}
        </div>
      </>
    ) : null;
  return (
    <details className="guide shared-lineage" key={`lineage-${from}-${to}`}>
      <summary>{summary}</summary>
      {list("Common historical influences", ancestors)}
      {list("Thinkers influenced by both", descendants)}
    </details>
  );
}
function Comparison({ reader: r, open }: { reader: Reader; open: Open }) {
  const [query, setQuery] = useState("");
  const [historical, setHistorical] = useState(false);
  const pair = r.pair.map(byId);
  const qNorm = normalizeText(query.trim());

  const shared = flows.filter((f) => pair.every((p) => f.steps.some(([id]) => id === p.id)));
  const matchesQuery = (p: Person) => !qNorm || normalizeText(`${p.name} ${p.school} ${p.tradition}`).includes(qNorm);
  return (
    <>
      <div className="compare-bar">
        <label className="compare-search">
          <Search aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter thinkers by name or school…"
            aria-label="Filter thinkers to compare"
          />
        </label>
        <button className="box swap-btn" aria-label="Swap thinkers" onClick={() => r.pairWith([r.pair[1], r.pair[0]])}>
          <ArrowLeftRight />
          Swap
        </button>
      </div>
      <div className="duo">
        {pair.map((p, i) => {
          const options = sorted.filter((q) => q.id === p.id || matchesQuery(q));
          return (
            <div key={i}>
              <Portrait p={p} eager />
              <select
                aria-label={i ? "Second thinker" : "First thinker"}
                value={p.id}
                onChange={(e) => r.pairWith(r.pair.map((v, k) => (i === k ? +e.target.value : v)))}
              >
                {options.map((q) => (
                  <option key={q.id} disabled={q.id === r.pair[1 - i]} value={q.id}>
                    {q.name}
                  </option>
                ))}
              </select>
              <small>
                {p.date} · {p.school}
              </small>
            </div>
          );
        })}
      </div>
      <label className="path-filter">
        <input type="checkbox" checked={historical} onChange={(e) => setHistorical(e.target.checked)} />
        Follow historical arrows only
      </label>
      <ConnectionPath from={r.pair[0]} to={r.pair[1]} open={open} historical={historical} />
      <SharedLineage from={r.pair[0]} to={r.pair[1]} open={open} />
      {shared.map((f) => (
        <div key={f.theme}>
          <h2>{f.question}</h2>
          <div className="duo">
            {pair.map((p) => {
              const [, label, body] = f.steps.find(([id]) => id === p.id)!;
              return (
                <div key={p.id}>
                  <strong>{label}</strong>
                  <p>{body}</p>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <h2>What problem does each address?</h2>
      <div className="duo">
        {pair.map((p) => (
          <div key={p.id}>
            <strong>{p.name}</strong>
            <p>{p.summary}</p>
          </div>
        ))}
      </div>
      <h2>Test each position</h2>
      <div className="duo">
        {pair.map((p) => (
          <div key={p.id}>
            <p>{reading[p.id][1]}</p>
            <a href={p.url} target="_blank" rel="noreferrer">
              {reading[p.id][0]} · Further reading
            </a>
            <button onClick={() => open(p)}>
              Read profile <ArrowRight />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
export function Library({ reader: r, open }: { reader: Reader; open: Open }) {
  const { book: b, journey: i, tab } = r;
  const discoveries = useBranchSaves();
  const [confirm, ask] = useState(false);
  const j = i === undefined ? undefined : journeys[i];
  const n = i === undefined ? 0 : (b.progress[i] ?? 0);
  const step = j?.steps[n];
  useEffect(() => {
    document.querySelector("dialog")?.scrollTo(0, 0);
  }, [n, i, tab]);
  const path = (k: number) => (
    <button className="option path" key={k} onClick={() => r.go(k)}>
      <span>
        <strong>{journeys[k].question}</strong>
        <small>
          {journeys[k].steps.length} perspectives ·{" "}
          {b.progress[k] === journeys[k].steps.length
            ? "Reflection"
            : b.progress[k]
              ? "Resume at " + (b.progress[k] + 1)
              : "Start"}
        </small>
      </span>
      <ArrowRight />
    </button>
  );
  return (
    <>
      <div className="shelf">
        {["Journeys", "Compare", "Notebook", "Glossary"].map((t) => (
          <button
            aria-pressed={tab === t}
            key={t}
            onClick={() => {
              r.switchTab(t);
              r.visit(undefined);
            }}
          >
            {t}
          </button>
        ))}
      </div>
      {(r.temporary || discoveries.temporary) && (
        <p role="status">Storage unavailable. Changes will last for this visit only.</p>
      )}
      {tab === "Journeys" &&
        (i !== undefined && j ? (
          <div className="lesson flow" key={i + "-" + n}>
            <div className="actions">
              <button onClick={() => r.visit(undefined)}>‹ All journeys</button>
              <button aria-pressed={b.paths.includes(i)} onClick={() => r.toggle("paths", i)}>
                <Bookmark />
                {b.paths.includes(i) ? "Saved" : "Save journey"}
              </button>
            </div>
            <h2>{j.question}</h2>
            <progress aria-label="Journey progress" max={j.steps.length + 1} value={n + 1} />
            <p>{j.start}</p>
            {step ? (
              <>
                <small>
                  Perspective {n + 1} of {j.steps.length}
                </small>
                <button className="author" onClick={() => open(byId(step[0]))}>
                  <Portrait p={byId(step[0])} eager />
                  <strong>{byId(step[0]).name}</strong>
                  <ArrowRight />
                </button>
                <p>{step[1]}</p>
                <p className="inset">{reading[step[0]][1]}</p>
                <small>Read alongside · {reading[step[0]][0]}</small>
              </>
            ) : (
              <>
                <h2>For reflection</h2>
                <p>{j.end}</p>
              </>
            )}
            <div className="actions">
              {n > 0 && <button onClick={() => r.go(i, n - 1)}>Previous</button>}
              <button className="box" onClick={() => r.go(i, step ? n + 1 : 0)}>
                {!step ? "Read again" : n + 1 === j.steps.length ? "Reflect" : "Next perspective"} <ArrowRight />
              </button>
            </div>
          </div>
        ) : (
          <>
            <p>
              Choose a question. Read each perspective, pause over the thought experiment and decide where you stand.
            </p>
            <div>{journeys.map((_, k) => path(k))}</div>
          </>
        ))}
      {tab === "Compare" && <Comparison reader={r} open={open} />}
      {tab === "Notebook" && (
        <>
          <p>Saved on this device. Your last 40 profile visits form a reading trail, newest first.</p>
          {b.last !== null && (
            <>
              <h2>Continue reading</h2>
              {path(b.last)}
            </>
          )}
          <h2>Saved branches and currents</h2>
          {discoveries.items.length ? (
            discoveries.items.map((item) => {
              const [id, current] = item.hash.slice(1).split("/");
              return (
                <div className="actions" key={item.hash}>
                  <a href={`/branches/${id}/${current ? "#" + current : ""}`}>{item.title}</a>
                  <button aria-label={"Remove " + item.title} onClick={() => discoveries.toggle(item)}>
                    Remove
                  </button>
                </div>
              );
            })
          ) : (
            <p>
              Save a discovery on the <a href="/branches/">Branches page</a> to find it here.
            </p>
          )}
          <h2>Saved journeys</h2>
          {b.paths.length ? b.paths.map(path) : <p>Choose Save journey while reading to keep it here.</p>}
          {(["saved", "recent"] as const).map((field) => (
            <div key={field}>
              <h2>{field === "saved" ? "Bookmarks" : "Reading trail"}</h2>
              {b[field].length ? (
                (field === "recent" ? b.recent : b.saved).map((id, k) => (
                  <button className="option" key={k} onClick={() => open(byId(id))}>
                    {byId(id).name} <ArrowRight />
                  </button>
                ))
              ) : (
                <p>{field === "saved" ? "Save a profile to bookmark it." : "Open a thinker to begin."}</p>
              )}
            </div>
          ))}
          <button
            onClick={() => {
              if (confirm) {
                discoveries.clear();
                r.set({ ...empty, night: b.night });
                ask(false);
              } else ask(true);
            }}
          >
            {confirm ? "Confirm clearing bookmarks, progress and history" : "Clear reading data"}
          </button>
          {confirm && <button onClick={() => ask(false)}>Cancel</button>}
        </>
      )}
      {tab === "Glossary" &&
        glossary.map(([term, body, id]) => (
          <div className="definition" key={term}>
            <strong>{term}</strong>
            <p>{body}</p>
            <button onClick={() => open(byId(id))}>
              {byId(id).name} <ArrowRight />
            </button>
          </div>
        ))}
      <button className="theme" onClick={() => r.set({ ...b, night: !b.night })}>
        {b.night ? <Sun /> : <Moon />} Switch to {b.night ? "day" : "evening"} theme
      </button>
    </>
  );
}

export function ProfileTools({
  p,
  reader: r,
  focus,
  library,
}: {
  p: Person;
  reader: Reader;
  focus: () => void;
  library: (tab: string) => void;
}) {
  const saved = r.book.saved.includes(p.id);
  const [work, prompt] = reading[p.id],
    quote = excerpts[p.id];
  const [speaking, speak] = useState(false);
  useEffect(
    () => () => {
      if (speaking) window.speechSynthesis?.cancel();
    },
    [speaking],
  );
  return (
    <>
      <div className="actions">
        <button aria-pressed={saved} onClick={() => r.toggle("saved", p.id)}>
          {saved ? <Check /> : <Bookmark />}
          {saved ? "Saved" : "Save"}
        </button>
        <button
          onClick={() => {
            const partner = connectionsFor(p.id)[0]
              ?.slice(0, 2)
              .find((id) => id !== p.id) as number | undefined;
            r.pairWith([p.id, partner ?? (p.id === 6 ? 7 : 6)]);
            library("Compare");
          }}
        >
          <Columns2 />
          Compare
        </button>
        <button onClick={focus}>
          <Network />
          Focus map
        </button>
      </div>
      <details className="guide flow">
        <summary>
          <BookOpen /> Reading guide
        </summary>
        {names[p.id] && <p>{names[p.id]}</p>}
        {"speechSynthesis" in window && (
          <button
            onClick={() => {
              if (speaking) {
                speak(false);
                return;
              }
              const u = new SpeechSynthesisUtterance(p.name);
              u.rate = 0.82;
              u.lang =
                ({ Chinese: "zh-CN", Japanese: "ja-JP", Korean: "ko-KR" } as Record<string, string>)[p.tradition] ??
                "en-US";
              u.onend = u.onerror = () => speak(false);
              speak(true);
              speechSynthesis.speak(u);
            }}
          >
            {speaking ? "Stop" : "Hear name"} · device voice
          </button>
        )}
        <h2>Where to start</h2>
        <p>{work}</p>
        <p>{prompt}</p>
        {quote && (
          <blockquote>
            “{quote[0]}”
            <a target="_blank" rel="noreferrer" href={quote[2]}>
              {quote[1]}
            </a>
          </blockquote>
        )}
        {flows.flatMap((f) =>
          f.steps
            .filter(([id]) => id === p.id)
            .map(([, idea, text]) => (
              <div key={f.theme}>
                <h2>{idea}</h2>
                <p>{text}</p>
              </div>
            )),
        )}
        <button onClick={() => library("Glossary")}>
          Browse glossary <ArrowRight />
        </button>
      </details>
    </>
  );
}
