import { useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { amazonDisclosure } from "./amazon";
import { AmazonLink } from "./amazon-link";
import { ArrowUpRight, Plus, Search, Shuffle, X } from "./icons";
import { limit, picks, recommend, search } from "./recommendations";
import { SiteHeader } from "./site-header";
import "@fontsource-variable/source-sans-3/index.css";
import "@fontsource/eb-garamond/latin-500.css";
import "./page-base.css";
import "./discover.css";

const params = new URLSearchParams(location.search);
const initial = [...new Set(params.getAll("pick"))].flatMap((key) => picks.get(key) ?? []).slice(0, limit);
const starters = [
  "thinker:6",
  "branch:stoicism",
  "reading:53",
  "thinker:62",
  "branch:existentialism",
  "work:fairness",
].map((key) => picks.get(key)!);

function Discover() {
  const [selected, setSelected] = useState(initial);
  const [outside, setOutside] = useState(params.has("outside"));
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(6);
  const [notice, setNotice] = useState("");
  const [examples, setExamples] = useState(starters);
  const shuffleId = useRef(0);
  const input = useRef<HTMLInputElement>(null);
  const submit = useRef<HTMLButtonElement>(null);
  const [submitted, setSubmitted] = useState(initial.length > 0 && params.has("results"));
  const options = search(query, selected);
  const expanded = open && !!query.trim();
  const results = useMemo(() => (submitted ? recommend(selected, outside) : []), [selected, outside, submitted]);
  const visible = results.slice(0, shown);
  function change(next: typeof selected, filter = outside, showResults = false) {
    setSubmitted(showResults);
    if (!next.length) filter = false;
    setSelected(next);
    setOutside(filter);
    setNotice("");
    setShown(6);
    setQuery("");
    setOpen(false);
    setActive(0);
    const url = new URL(location.href);
    if (showResults) url.searchParams.set("results", "1");
    else url.searchParams.delete("results");
    url.searchParams.delete("pick");
    for (const p of next) url.searchParams.append("pick", p.key);
    if (filter) url.searchParams.set("outside", "1");
    else url.searchParams.delete("outside");
    history.replaceState(null, "", url);
  }
  function choose(p: (typeof selected)[number]) {
    change([...selected, p]);
    requestAnimationFrame(() => (selected.length + 1 === limit ? submit : input).current?.focus());
  }
  async function shuffle() {
    const id = ++shuffleId.current;
    const pool = [...picks.values()];
    const next = starters.map((p) => {
      const group = pool.filter((item) => item.kind === p.kind);
      const item = group[Math.floor(Math.random() * group.length)];
      pool.splice(pool.indexOf(item), 1);
      return item;
    });
    // Keep the current cards visible until the latest shuffle's portraits are ready.
    await Promise.allSettled(
      next.map((p) => {
        const image = new Image();
        image.src = `/portraits/${p.ids[0]}.webp`;
        return image.decode();
      }),
    );
    if (id === shuffleId.current) setExamples(next);
  }
  return (
    <>
      <SiteHeader current="discover" />
      <main className="discover" id="main-content" tabIndex={-1}>
        <h1>Discover books</h1>
        <p>Choose up to five thinkers, philosophies or works to find your next read.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (selected.length && !query.trim()) change(selected, outside, true);
          }}
        >
          <div
            className="picker"
            onClick={(e) => {
              if (e.target === e.currentTarget) input.current?.focus();
            }}
          >
            <Search />
            {selected.map((p) => (
              <button
                key={p.key}
                type="button"
                aria-label={`Remove ${p.name}`}
                onClick={() => {
                  change(selected.filter((item) => item !== p));
                  requestAnimationFrame(() => input.current?.focus());
                }}
              >
                {p.name}
                <X />
              </button>
            ))}

            <input
              ref={input}
              role="combobox"
              aria-label="Search thinkers, philosophies or works"
              aria-expanded={expanded}
              aria-controls="matches"
              aria-autocomplete="list"
              aria-activedescendant={expanded && options[active] ? `option-${active}` : undefined}
              placeholder={
                selected.length === limit
                  ? "Remove a pick to add another"
                  : selected.length
                    ? "Add another…"
                    : "Try Plato, Stoicism or Meditations…"
              }
              disabled={selected.length === limit}
              value={query}
              onFocus={() => setOpen(true)}
              onBlur={() => setOpen(false)}
              onChange={(e) => {
                setQuery(e.target.value);
                setOpen(true);
                setActive(0);
              }}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return;
                if (e.key === "Backspace" && !query && selected.length) change(selected.slice(0, -1));
                if (e.key === "Escape") setOpen(false);
                if (e.key === "Enter" && query.trim()) {
                  e.preventDefault();
                  if (options[active]) choose(options[active]);
                }
                if ((e.key === "ArrowDown" || e.key === "ArrowUp") && options.length) {
                  e.preventDefault();
                  setOpen(true);
                  const index = (active + (e.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
                  setActive(index);
                  document.getElementById(`option-${index}`)?.scrollIntoView({ block: "nearest" });
                }
              }}
            />
            <div id="matches" role="listbox" aria-label="Suggestions" hidden={!expanded}>
              {options.map((p, i) => (
                <div
                  role="option"
                  tabIndex={-1}
                  aria-selected={active === i}
                  id={`option-${i}`}
                  key={p.key}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(p)}
                >
                  <span>
                    {p.name}
                    <small>{p.detail}</small>
                  </span>
                  <small>{p.kind}</small>
                </div>
              ))}
              {!options.length && <p>No matches. Try another name or title.</p>}
            </div>
          </div>
          <div className="pick-actions">
            {selected.length > 0 && (
              <>
                <label>
                  <input
                    type="checkbox"
                    checked={outside}
                    onChange={(e) => change(selected, e.target.checked, submitted)}
                  />{" "}
                  Only show other thinkers
                </label>
                <button
                  type="button"
                  onClick={() => {
                    change([]);
                    requestAnimationFrame(() => input.current?.focus());
                  }}
                >
                  Clear all
                </button>
              </>
            )}
            <button className="find-books" type="submit" ref={submit} disabled={!selected.length || !!query.trim()}>
              Find books
            </button>
          </div>
        </form>
        {selected.length === 0 && (
          <>
            <div className="row">
              <h2>Starting points</h2>
              <button type="button" className="shuffle" onClick={shuffle}>
                <Shuffle />
                Shuffle
              </button>
            </div>
            <div className="starters">
              {examples.map((p) => (
                <button type="button" key={p.key} title={p.name} onClick={() => choose(p)}>
                  <img src={`/portraits/${p.ids[0]}.webp`} alt="" />
                  <span>
                    <small>{p.kind}</small>
                    <span className="starter-name">{p.name}</span>
                  </span>
                  <Plus />
                </button>
              ))}
            </div>
          </>
        )}
        {submitted && (
          <>
            <div className="row">
              <h2 aria-live="polite">
                {results.length} {results.length === 1 ? "recommendation" : "recommendations"}
              </h2>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(location.href);
                    setNotice("Link copied.");
                  } catch {
                    setNotice("Copy the address in your browser to share these picks.");
                  }
                }}
              >
                Copy link
              </button>
            </div>
            <div role="status">{notice}</div>
            {!results.length && <p>Try including your selected thinkers or adding another pick.</p>}
            {visible.some(({ book }) => book.amazon) && (
              <small>Amazon links are affiliate links. {amazonDisclosure}</small>
            )}
            {visible.map(({ book, reasons }) => (
              <article key={book.key}>
                <img src={`/portraits/${book.ids[0]}.webp`} alt="" loading="lazy" />
                <div>
                  <small>{book.detail}</small>
                  <h3>
                    <a href={book.guide}>{book.name}</a>
                  </h3>
                  <p>{book.question}</p>
                  <small>{reasons.filter((reason) => reason !== book.question).join(" · ")}</small>
                  <div className="links">
                    <a href={book.guide}>Reading guide</a>
                    <a href={book.url} target="_blank" rel="noreferrer">
                      {book.action}
                      <ArrowUpRight />
                    </a>
                    <AmazonLink href={book.amazon} title={book.name} />
                  </div>
                </div>
              </article>
            ))}
            {shown < results.length && (
              <button type="button" className="more" onClick={() => setShown(shown + 6)}>
                Show more
              </button>
            )}
          </>
        )}
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<Discover />);
