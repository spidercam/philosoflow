import { lazy, Suspense, useEffect, useState } from "react";
import { useBranchSaves } from "./branch-saves";
import { Portrait } from "./common";
import { byId, type Person } from "./data";
import { flows } from "./flows";
import { connectionsFor } from "./graph";
import { ArrowRight, Bookmark, BookOpen, Check, Columns2, Moon, Network, Sun } from "./icons";
import { journeys } from "./journeys";
import { emptyRecordBook as empty, type useReader } from "./reader";
import { excerpts, glossary, names, reading } from "./reading";

const Comparison = lazy(() => import("./comparison"));
const GuideAmazon = lazy(() => import("./guide-amazon").then((m) => ({ default: m.GuideAmazon })));

export { useReader } from "./reader";

type Reader = ReturnType<typeof useReader>;
type Open = (p: Person) => void;
export function Library({ reader: r, open }: { reader: Reader; open: Open }) {
  const { book: b, journey: i, tab } = r;
  const discoveries = useBranchSaves();
  const [confirm, ask] = useState(false);
  const j = i === undefined ? undefined : journeys[i];
  const n = i === undefined ? 0 : (b.progress[i] ?? 0);
  const step = j?.steps[n];
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll modal to top when switching tab, journey, or step
  useEffect(() => {
    document.querySelector("dialog")?.scrollTo(0, 0);
  }, [n, i, tab]);
  const path = (k: number) => (
    <button type="button" className="option path" key={k} onClick={() => r.go(k)}>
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
            type="button"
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
              <button type="button" onClick={() => r.visit(undefined)}>
                ‹ All journeys
              </button>
              <button type="button" aria-pressed={b.paths.includes(i)} onClick={() => r.toggle("paths", i)}>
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
                <button type="button" className="author" onClick={() => open(byId(step[0]))}>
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
              {n > 0 && (
                <button type="button" onClick={() => r.go(i, n - 1)}>
                  Previous
                </button>
              )}
              <button type="button" className="box" onClick={() => r.go(i, step ? n + 1 : 0)}>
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
      {tab === "Compare" && (
        <Suspense fallback={<p role="status">Loading comparison…</p>}>
          <Comparison reader={r} open={open} />
        </Suspense>
      )}
      {tab === "Notebook" && (
        <>
          <p>Saved on this device. Your 40 most recently viewed thinkers appear here, newest first.</p>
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
                  <button type="button" aria-label={"Remove " + item.title} onClick={() => discoveries.toggle(item)}>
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
              <h2>{field === "saved" ? "Bookmarks" : "Recently viewed"}</h2>
              {b[field].length ? (
                (field === "recent" ? b.recent : b.saved).map((id, k) => (
                  <button type="button" className="option" key={k} onClick={() => open(byId(id))}>
                    {byId(id).name} <ArrowRight />
                  </button>
                ))
              ) : (
                <p>{field === "saved" ? "Save a profile to bookmark it." : "Open a thinker to begin."}</p>
              )}
            </div>
          ))}
          <button
            type="button"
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
          {confirm && (
            <button type="button" onClick={() => ask(false)}>
              Cancel
            </button>
          )}
        </>
      )}
      {tab === "Glossary" &&
        glossary.map(([term, body, id]) => (
          <div className="definition" key={term}>
            <strong>{term}</strong>
            <p>{body}</p>
            <button type="button" onClick={() => open(byId(id))}>
              {byId(id).name} <ArrowRight />
            </button>
          </div>
        ))}
      <button type="button" className="theme" onClick={() => r.set({ ...b, night: !b.night })}>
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
  return (
    <>
      <div className="actions">
        <button type="button" aria-pressed={saved} onClick={() => r.toggle("saved", p.id)}>
          {saved ? <Check /> : <Bookmark />}
          {saved ? "Saved" : "Save"}
        </button>
        <button
          type="button"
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
        <button type="button" onClick={focus}>
          <Network />
          Focus map
        </button>
      </div>
      <details className="guide flow">
        <summary>
          <BookOpen /> Reading guide
        </summary>
        {names[p.id] && <p>{names[p.id]}</p>}
        <h2>Where to start</h2>
        <p>{work}</p>
        <p>{prompt}</p>
        <Suspense fallback={null}>
          <GuideAmazon id={p.id} title={work} author={p.name} url={p.url} />
        </Suspense>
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
        <button type="button" onClick={() => library("Glossary")}>
          Browse glossary <ArrowRight />
        </button>
      </details>
    </>
  );
}
