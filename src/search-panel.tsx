import {useRef,useMemo,useEffect,useState} from "react";
import {runSearch,type SearchResult} from "./search";
import {Portrait,navClick} from "./common";
import {Network,GitBranch,ArrowRight} from "lucide-react";
export function SearchPanel({openSearchResult}:{openSearchResult:(item:SearchResult)=>void}){
  const searchListRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [query, setQuery] = useState("");
  const searchResults = useMemo(
    () => (runSearch(query)),
    [query],
  );

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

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

return (                <>
                  <input
                    type="search" aria-controls="results" aria-autocomplete="list" aria-activedescendant={searchResults[activeIdx]?"result-"+activeIdx:undefined}
                    aria-label="Search"
                    placeholder="Thinker, school, map, flow, or idea"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={handleSearchKeyDown}
                  />
                  <div className="listing" ref={searchListRef} id="results" aria-label="Search results" role="listbox">
                    {searchResults.map((item, i) => {
                      const isActive = i === activeIdx;
                      if (item.kind === "thinker") {
                        const p = item.person;
                        return (
                          <a
                            key={`t-${p.id}`}
                            href={item.href}
                            role="option" id={"result-"+i} tabIndex={-1}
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
                          role="option" id={"result-"+i} tabIndex={-1}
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
                      <p role="status">No matches. Try a name, school, map, flow or idea.</p>
                    )}
                  </div>
                </>
)}
