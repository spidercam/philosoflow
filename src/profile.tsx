import {chapters,links,byId,type Person} from "./data";
import {flows} from "./flows";
import {mapPath,flowPath,thinkerPath} from "./slugs";
import {Portrait,navClick} from "./common";
import {ProfileTools,type useReader} from "./library";
import {relation} from "./map-layout";
import {Network,GitBranch,ArrowRight,ArrowUpRight,ChevronLeft} from "lucide-react";
type ProfileProps={selected:Person;history:Person[];setHistory:(list:Person[])=>void;reader:ReturnType<typeof useReader>;library:(tab:string)=>void;switchMap:(i:number,p:Person)=>void;showFlow:(i:number,id:number)=>void;open:(p:Person)=>void;focus:()=>void};
export function Profile({selected,history,setHistory,reader,library,switchMap,showFlow,open,focus}:ProfileProps){
 return <>              {history.length > 1 && (
                <button onClick={() => setHistory(history.slice(0, -1))}>
                  <ChevronLeft />
                  {history.at(-2)?.name}
                </button>
              )}
              <Portrait p={selected} eager />
              <h1 tabIndex={-1}>{selected.name}</h1>
              <p className="meta">
                {selected.date} · {selected.tradition} · {selected.school}
              </p>
              <p>{selected.summary}</p>
              <ProfileTools key={selected.id} reader={reader} p={selected} library={library} focus={focus}/>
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
                            : selected.url.includes("gutenberg.org")?"Read the original text":"Further reading"}{" "}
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
                        onClick={(e) =>
                          navClick(e, () => switchMap(i + 1, selected))
                        }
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
                        onClick={(e) =>
                          navClick(e, () => showFlow(i, selected.id))
                        }
                      >
                        <GitBranch />
                        {f.theme}
                      </a>
                    ),
                )}
              </div>
              <h2 className="connections-heading">Connections</h2>
              <div className="connections">
                {links
                  .filter(([a, b]) => [a, b].includes(selected.id))
                  .map(([a, b, , note, d]) => {
                    const other = byId(a === selected.id ? b : a);
                    const label = relation(a,b,d); const direction = label==="Critique"?(a===selected.id?"Challenged by":"Critiqued"):label==="Tradition & reception"?(a===selected.id?"Received by":"Draws on"):d
                      ? "Shared ideas"
                      : a === selected.id
                        ? "Influenced"
                        : "Influenced by";
                    return (
                      <a
                        key={other.id}
                        className="connection"
                        href={thinkerPath(other.name)}
                        onClick={(e) => navClick(e, () => open(other))}
                      >
                        <span className="connection-head">
                          <span className="connection-meta">
                            <span
                              className={
                                d
                                  ? "connection-rel shared"
                                  : "connection-rel"
                              }
                            >
                              {direction}
                            </span>
                            <strong className="connection-name">
                              {other.name}
                            </strong>
                          </span>
                          <ArrowRight className="connection-arrow" />
                        </span>
                        <span className="connection-note">{note}</span>
                      </a>
                    );
                  })}
              </div>
</>}
