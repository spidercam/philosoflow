import { Component, lazy, type ReactNode, Suspense, useRef } from "react";
import { amazonDisclosure } from "./amazon-meta";
import { navClick } from "./common";
import { byId, type links, type Person } from "./data";
import { ArrowRight, Check, X } from "./icons";
import { relation } from "./map-layout";
import { allMaps } from "./navigation";
import type { useReader } from "./reader";
import type { SearchResult } from "./search";
import { mapPath } from "./slugs";

const Library = lazy(() => import("./library").then((m) => ({ default: m.Library })));
const Profile = lazy(() => import("./profile").then((m) => ({ default: m.Profile })));
const SearchPanel = lazy(() => import("./search-panel").then((m) => ({ default: m.SearchPanel })));

class ModalErrorBoundary extends Component<{ resetKey: string; children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidUpdate(prevProps: { resetKey: string }) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }
  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div role="alert">
        <p>Could not load this view. The site may have updated or your connection dropped.</p>
        <button type="button" className="box" onClick={() => location.reload()}>
          Reload page
        </button>
      </div>
    );
  }
}

const modalLoadingFallback = (
  <p className="modal-loading" role="status">
    Loading…
  </p>
);

type Link = (typeof links)[number];

interface MapModalProps {
  modal: React.RefObject<HTMLDialogElement | null>;
  map: React.RefObject<HTMLDivElement | null>;
  panel: string;
  setPanel: (panel: string) => void;
  close: () => void;
  selected?: Person;
  history: Person[];
  setHistory: (history: Person[]) => void;
  reader: ReturnType<typeof useReader>;
  library: (tab: string) => void;
  switchMap: (i: number, focusPerson?: Person, asHome?: boolean) => void;
  showFlow: (i: number, id?: number) => void;
  open: (p: Person) => void;
  focusThinker: (id: number) => void;
  edge?: Link;
  edges: Link[];
  inspect: (link: Link) => void;
  openSearchResult: (item: SearchResult) => void;
  chapter: number;
  root?: number;
  options: string[];
  trad: string;
  setTrad: (t: string) => void;
  kind: string;
  setKind: (k: string) => void;
  index: boolean;
  visibleCount: number;
  reset: () => void;
  phone: boolean;
}

export function MapModal({
  modal,
  map,
  panel,
  setPanel,
  close,
  selected,
  history,
  setHistory,
  reader,
  library,
  switchMap,
  showFlow,
  open,
  focusThinker,
  edge,
  edges,
  inspect,
  openSearchResult,
  chapter,
  root,
  options,
  trad,
  setTrad,
  kind,
  setKind,
  index,
  visibleCount,
  reset,
  phone,
}: MapModalProps) {
  const backdropPointer = useRef(false);
  return (
    <dialog
      ref={modal}
      className={panel === "Library" ? "library" : panel === "Search" ? "search-dialog" : ""}
      onCancel={(e) => {
        e.preventDefault();
        // Search fields and other controls can emit cancel; only the dialog should dismiss.
        if (e.target !== e.currentTarget) return;
        close();
      }}
      onPointerDown={(e) => {
        backdropPointer.current = e.target === modal.current;
      }}
      onClick={(e) => {
        if (e.target === modal.current && backdropPointer.current) close();
      }}
      aria-label={panel === "Thinker" ? selected?.name : panel}
    >
      <div className="flow">
        <button type="button" className="close" aria-label="Close" onClick={close}>
          <X />
        </button>
        {selected && panel === "Thinker" ? (
          <ModalErrorBoundary resetKey={`${panel}:${selected.id}`}>
            <Suspense fallback={modalLoadingFallback}>
              <Profile
                selected={selected}
                history={history}
                setHistory={setHistory}
                reader={reader}
                library={library}
                switchMap={switchMap}
                showFlow={showFlow}
                open={open}
                focus={() => focusThinker(selected.id)}
              />
            </Suspense>
          </ModalErrorBoundary>
        ) : (
          <>
            <h1 tabIndex={-1}>{panel}</h1>
            {panel === "Library" ? (
              <ModalErrorBoundary resetKey={panel}>
                <Suspense fallback={modalLoadingFallback}>
                  <Library reader={reader} open={open} />
                </Suspense>
              </ModalErrorBoundary>
            ) : panel === "Connection" && edge ? (
              <>
                <small>{relation(edge[0], edge[1], edge[4])}</small>
                <h2>
                  {byId(edge[0]).name} {edge[4] ? "&" : "→"} {byId(edge[1]).name}
                </h2>
                <p>{edge[3]}</p>
                <button
                  type="button"
                  className="box"
                  onClick={() => {
                    reader.pairWith([edge[0], edge[1]]);
                    library("Compare");
                  }}
                >
                  Compare thinkers <ArrowRight />
                </button>
                <h2>Explore and read</h2>
                {edge.slice(0, 2).map((id) => {
                  const p = byId(Number(id));
                  return (
                    <div key={p.id}>
                      <button type="button" className="option" onClick={() => open(p)}>
                        {p.name}
                        <ArrowRight />
                      </button>
                      <a href={p.url} target="_blank" rel="noreferrer">
                        Further reading · {p.name}
                      </a>
                    </div>
                  );
                })}
              </>
            ) : panel === "Connections" ? (
              <>
                <p>Arrows follow reception. A dash and dot marks a critique. Dashes alone indicate a comparison.</p>
                <button type="button" className="box" onClick={() => setPanel("Filters")}>
                  Filter connections
                </button>
                {!edges.length && <p>No connections match these filters.</p>}
                {edges.map((e) => (
                  <button type="button" className="option path" key={`${e[0]}-${e[1]}`} onClick={() => inspect(e)}>
                    <span>
                      {byId(e[0]).name} {e[4] ? "&" : "→"} {byId(e[1]).name}
                      <small>{relation(e[0], e[1], e[4])}</small>
                    </span>
                    <ArrowRight />
                  </button>
                ))}
              </>
            ) : panel === "Search" ? (
              <ModalErrorBoundary resetKey={panel}>
                <Suspense fallback={modalLoadingFallback}>
                  <SearchPanel
                    compare={() => {
                      reader.pairWith(reader.book.recent.slice(0, 2));
                      library("Compare");
                    }}
                    recent={reader.book.recent}
                    openSearchResult={openSearchResult}
                  />
                </Suspense>
              </ModalErrorBoundary>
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
                          <small>{i === 0 ? `All eras · ${count} thinkers` : `${count} thinkers`}</small>
                        </span>
                        {active && <Check />}
                      </a>
                    </div>
                  );
                })}
              </div>
            ) : panel === "Filters" ? (
              <>
                {root === undefined && (
                  <>
                    <h2>Tradition or period</h2>
                    {["All", ...options].map((t) => (
                      <button
                        type="button"
                        className="option"
                        key={t}
                        aria-pressed={trad === t}
                        onClick={() => {
                          setTrad(t);
                          reset();
                        }}
                      >
                        {t}
                        {trad === t && <Check />}
                      </button>
                    ))}
                  </>
                )}
                {!index && (
                  <>
                    <h2>Connections</h2>
                    {["All", "Influence", "Critique", "Shared"].map((k) => (
                      <button
                        type="button"
                        className="option"
                        key={k}
                        aria-pressed={kind === k}
                        onClick={() => setKind(k)}
                      >
                        {k === "Shared" ? "Shared ideas" : k}
                        {kind === k && <Check />}
                      </button>
                    ))}
                  </>
                )}
                <button type="button" className="apply" onClick={() => setPanel("")}>
                  Show {visibleCount} thinkers
                </button>
              </>
            ) : (
              <>
                <h2>How to read the map</h2>
                <p>
                  Select a line or open the connection legend to read the evidence behind it. Use Library for guided
                  journeys, comparisons, saved reading and the evening theme. Choose a historical map above the
                  portraits, or select Flows to trace a question through different eras. Foundations follows early Greek
                  and Hebrew thought. The Good Life explores virtue, pleasure and wisdom. Turn on Schools to see the
                  traditions and themes associated with each thinker. Select a portrait to explore a thinker’s ideas and
                  follow their connections.
                  {phone ? "Scroll down to follow connections." : "Drag the map to move around."} Use the Index for an
                  alphabetical list.
                </p>
                <p>
                  Arrows trace influence, including teaching, criticism and engagement with earlier texts. Dashed lines
                  connect shared ideas where direct transmission is uncertain.
                </p>
                <h2>Scope and sources</h2>
                <p>
                  The maps trace selected African, Latin American, Chinese, South Asian, Korean, Japanese, Greek,
                  Hebrew, Islamic, Jewish, Christian and modern philosophical traditions through the present. Each flow
                  follows a recurring question. Timeline order shows chronology, not necessarily influence. Read
                  {phone
                    ? "down the map, following the arrows within each strand."
                    : "roughly from left to right within each strand."}{" "}
                  Spacing follows connections, so check the dates for chronology.
                </p>
                <p>
                  Dates may indicate a lifetime or a period of activity. The portraits and landscape are AI-generated
                  illustrations. Each entry links to further reading. For Ben Sira’s reception of the prophets, see{" "}
                  <a href="https://bible.usccb.org/bible/sirach/49">Sirach 49</a>.
                </p>
                <p>
                  <a href="/about/">How to read the maps</a> · <a href="/thinkers/">Thinkers A–Z</a>. Philosoflow is
                  free and ad-free. <a href="/support/">Support the site</a>.
                </p>
                <p className="about-disclosure">Some book links are Amazon affiliate links. {amazonDisclosure}</p>
              </>
            )}
          </>
        )}
      </div>
    </dialog>
  );
}
