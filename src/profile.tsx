import { useEffect, useRef, useState } from "react";
import { navClick, Portrait } from "./common";
import { byId, chapters, type Person } from "./data";
import { flows } from "./flows";
import { connectionsFor } from "./graph.ts";
import { ArrowRight, ArrowUpRight, ChevronLeft, GitBranch, Network } from "./icons";
import { ProfileTools, type useReader } from "./library";
import { relationshipLabel } from "./map-layout";
import { flowPath, mapPath, thinkerPath } from "./slugs";

type ProfileProps = {
  selected: Person;
  history: Person[];
  setHistory: (list: Person[]) => void;
  reader: ReturnType<typeof useReader>;
  library: (tab: string) => void;
  switchMap: (i: number, p: Person) => void;
  showFlow: (i: number, id: number) => void;
  open: (p: Person) => void;
  focus: () => void;
};
export function Profile({
  selected,
  history,
  setHistory,
  reader,
  library,
  switchMap,
  showFlow,
  open,
  focus,
}: ProfileProps) {
  const [essays, setEssays] = useState<Record<string, string>>({});
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    void import("./essays").then((module) => setEssays(module.essays));
  }, []);
  // biome-ignore lint/correctness/useExhaustiveDependencies: re-focus heading whenever the selected thinker changes
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [selected.id]);
  const adjacent = connectionsFor(selected.id);
  const upstream = connectionsFor.historicalReach(selected.id, "ancestors").length;
  const downstream = connectionsFor.historicalReach(selected.id, "descendants").length;
  const reachParts = [
    upstream ? `${upstream} upstream ${upstream === 1 ? "influence" : "influences"}` : "",
    downstream ? `${downstream} downstream ${downstream === 1 ? "heir" : "heirs"}` : "",
  ].filter(Boolean);
  return (
    <>
      {" "}
      {history.length > 1 && (
        <button type="button" onClick={() => setHistory(history.slice(0, -1))}>
          <ChevronLeft />
          {history.at(-2)?.name}
        </button>
      )}
      <Portrait p={selected} eager />
      <h1 ref={headingRef} tabIndex={-1}>
        {selected.name}
      </h1>
      <p className="meta">
        {selected.date} · {selected.tradition} · {selected.school}
      </p>
      <p>{selected.summary}</p>
      {essays[selected.name] && <p>{essays[selected.name]}</p>}
      <a href="/thinkers/">All thinkers A–Z</a>
      <ProfileTools key={selected.id} reader={reader} p={selected} library={library} focus={focus} />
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
                    : selected.url.includes("gutenberg.org")
                      ? "Read the original text"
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
                onClick={(e) => navClick(e, () => switchMap(i + 1, selected))}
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
                onClick={(e) => navClick(e, () => showFlow(i, selected.id))}
              >
                <GitBranch />
                {f.theme}
              </a>
            ),
        )}
      </div>
      <h2 className="connections-heading">Connections</h2>
      {reachParts.length > 0 && <p className="meta">Historical reach · {reachParts.join(" · ")}</p>}
      <div className="connections">
        {adjacent.map(([a, b, , note, d]) => {
          const other = byId(a === selected.id ? b : a);
          const direction = relationshipLabel(a, b, d, selected.id);
          return (
            <a
              key={other.id}
              className="connection"
              href={thinkerPath(other.name)}
              onClick={(e) => navClick(e, () => open(other))}
            >
              <span className="connection-head">
                <span className="connection-meta">
                  <span className={d ? "connection-rel shared" : "connection-rel"}>{direction}</span>
                  <strong className="connection-name">{other.name}</strong>
                </span>
                <ArrowRight className="connection-arrow" />
              </span>
              <span className="connection-note">{note}</span>
            </a>
          );
        })}
      </div>
    </>
  );
}
