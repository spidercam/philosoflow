import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { navClick, Portrait } from "./common";
import { people } from "./data";
import { ArrowRight, GitBranch, Network } from "./icons";
import { runSearch, type SearchResult } from "./search";

const scopes = { all: "All", thinker: "Thinkers", map: "Maps", flow: "Flows" } as const;
// Portrait IDs are assigned in publication order.
const newest = people
  .map((p) => p.id)
  .sort((a, b) => b - a)
  .slice(0, 12);
const shelves = { added: "Recently added", viewed: "Recently viewed" } as const;
type Scope = keyof typeof scopes | keyof typeof shelves;

export function SearchPanel({
  recent,
  compare,
  openSearchResult,
}: {
  recent: number[];
  compare: () => void;
  openSearchResult: (item: SearchResult) => void;
}) {
  const searchListRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [query, setQuery] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const [scope, setScope] = useState<Scope>("all");
  const matches = useMemo(() => runSearch(query), [query]);
  const shelf = scope === "added" ? newest : scope === "viewed" ? recent : null;
  const searchResults = matches.filter((item) =>
    shelf ? item.kind === "thinker" && shelf.includes(item.person.id) : scope === "all" || item.kind === scope,
  );
  // Keep relevance ranking for searches, including exact matches ahead of mentions.
  if (shelf && !query.trim()) {
    searchResults.sort((a, b) =>
      a.kind === "thinker" && b.kind === "thinker" ? shelf.indexOf(a.person.id) - shelf.indexOf(b.person.id) : 0,
    );
  }

  useLayoutEffect(() => {
    input.current?.focus();
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: reset active selection and scroll position when query or scope changes
  useLayoutEffect(() => {
    setActiveIdx(0);
    searchListRef.current?.scrollTo(0, 0);
  }, [query, scope]);

  function handleSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.nativeEvent.isComposing) return;
    if (e.key === "Escape") {
      // type=search clears on Escape; keep that from also dismissing the dialog.
      if (e.currentTarget.value) {
        e.preventDefault();
        setQuery("");
      }
      return;
    }
    if (!searchResults.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = (activeIdx + 1) % searchResults.length;
      setActiveIdx(next);
      searchListRef.current?.querySelectorAll<HTMLElement>("a")[next]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = (activeIdx - 1 + searchResults.length) % searchResults.length;
      setActiveIdx(prev);
      searchListRef.current?.querySelectorAll<HTMLElement>("a")[prev]?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      openSearchResult(searchResults[activeIdx] ?? searchResults[0]);
    }
  }

  return (
    <>
      <input
        ref={input}
        type="search"
        aria-controls="results"
        aria-autocomplete="list"
        aria-activedescendant={searchResults[activeIdx] ? "result-" + activeIdx : undefined}
        aria-label="Search"
        placeholder="Thinker, school, map, flow, or idea"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyDown={handleSearchKeyDown}
      />
      {([scopes, shelves] as const).map((group) => (
        <div
          key={Object.keys(group)[0]}
          className={group === scopes ? "search-scopes" : "search-shelves"}
          role="group"
          aria-label={group === scopes ? "Result type" : "Thinker collections"}
        >
          {Object.entries(group).map(([key, label]) => (
            <button
              type="button"
              key={key}
              aria-pressed={scope === key}
              onClick={() => {
                setScope(key as Scope);
                input.current?.focus();
              }}
            >
              {label}
            </button>
          ))}
        </div>
      ))}
      <div className="search-summary">
        <span role="status">
          {searchResults.length} {searchResults.length === 1 ? "result" : "results"}
        </span>
        {scope === "viewed" && !query && recent.length >= 2 ? (
          <button type="button" className="compare-recent" onClick={compare}>
            Compare last two
          </button>
        ) : (
          <span aria-hidden="true">↑ ↓ Navigate · Enter to open</span>
        )}
      </div>
      <div className="listing" ref={searchListRef} id="results" aria-label="Search results" role="listbox">
        {searchResults.map((item, i) => {
          const isActive = i === activeIdx;
          if (item.kind === "thinker") {
            const p = item.person;
            return (
              <a
                key={`t-${p.id}`}
                href={item.href}
                role="option"
                id={"result-" + i}
                tabIndex={-1}
                aria-selected={isActive}
                className={isActive ? "active" : undefined}
                onMouseMove={() => setActiveIdx(i)}
                onClick={(e) => navClick(e, () => openSearchResult(item))}
              >
                <Portrait p={p} />
                <span className="result-body">
                  <strong>{p.name}</strong>
                  <span>
                    {p.school} · {p.date}
                  </span>
                  {item.context && <small className="match-context">{item.context}</small>}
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
              id={"result-" + i}
              tabIndex={-1}
              aria-selected={isActive}
              className={isActive ? "active" : undefined}
              onMouseMove={() => setActiveIdx(i)}
              onClick={(e) => navClick(e, () => openSearchResult(item))}
            >
              <span className="result-icon">{item.kind === "map" ? <Network /> : <GitBranch />}</span>
              <span className="result-body">
                <strong>{item.title}</strong>
                <span>{item.subtitle}</span>
              </span>
              <ArrowRight />
            </a>
          );
        })}
      </div>
      {!searchResults.length && (
        <div className="search-empty">
          {scope === "viewed" && !recent.length ? (
            <p>Open a thinker to start your reading history on this device.</p>
          ) : matches.length ? (
            <button
              type="button"
              onClick={() => {
                setScope("all");
                input.current?.focus();
              }}
            >
              Show all results ({matches.length}) <ArrowRight />
            </button>
          ) : (
            <p>No matches. Try a shorter name or a broader topic.</p>
          )}
        </div>
      )}
    </>
  );
}
