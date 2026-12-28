import { useRef, useState, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import { flows } from "./flows";
import { byId } from "./data";
import { thinkerPath } from "./slugs";
import { branches, type Current } from "./traditions";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, ChevronDown, GitBranch } from "./icons";
import { SiteHeader } from "./site-header";
import "@fontsource-variable/source-sans-3/index.css";
import "@fontsource/eb-garamond/latin-500.css";
import "@fontsource/eb-garamond/latin-400-italic.css";
import "./branches.css";

function subscribe(update: () => void) {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
}

// Each thread fans out from a pin, then runs parallel to its neighbours at the centre.
function River({ items, active }: { items: Current[]; active: Current }) {
  const incoming = items.length === 3;
  return <svg className="river" viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true">
    <g className="threads">{items.map((item, i) => {
      const offset = i - (items.length - 1) / 2;
      const y = 150 + offset * 300 / items.length;
      const end = 150 + offset * (incoming ? 31 : 46);
      return <g key={item.name} className={active === item ? "lit" : ""}>
        {Array.from({ length: 17 }, (_, j) => {
          const spread = (j - 8) * (incoming ? 1.55 : 2.3);
          return <path key={j} d={`M0 ${y} C128 ${y + spread * .4} 133 ${end + spread} 240 ${end + spread} H300`}
            stroke="currentColor" strokeWidth={j % 4 ? 1 : 1.7} fill="none" />;
        })}
      </g>;
    })}</g>
  </svg>;
}

function Diagram({ branch }: { branch: typeof branches[number] }) {
  const [selected, select] = useState<Current>(branch);
  const details = useRef<HTMLElement>(null);
  function inspect(item: Current) {
    select(item);
    requestAnimationFrame(() => details.current?.scrollIntoView({ block: "nearest" }));
  }
  const next = branches.find(b => b !== branch && b.name === selected.name);
  function bank(items: Current[], label: string) {
    return <div className={items.length === 3 ? "sources" : "offshoots"} role="group" aria-label={label}>
      <River items={items} active={selected}/>
      {items.map(item => <button key={item.name} aria-pressed={selected === item}
        onClick={() => inspect(item)}>
        <span>{item.name}</span>{item.theme && <small>{item.theme}</small>}
      </button>)}
    </div>;
  }
  return <>
    <div className="chart">
      {bank(branch.sources, "Starting points")}
      <button className={branch.name.split(" ").some(word => word.length > 10) ? "centre compact" : "centre"} aria-pressed={selected === branch} onClick={() => inspect(branch)}>
        <GitBranch aria-hidden="true"/>{branch.name}<small>{branch.theme}</small>
      </button>
      {bank(branch.offshoots, "Further paths")}
    </div>
    <article ref={details} aria-live="polite">
      <div>
        <div className="kicker">{selected === branch ? "Synthesis" :
          branch.sources.includes(selected) ? "Starting point for " + branch.name : "Path from " + branch.name}</div>
        <h2>{selected.name}</h2>
        {next && <a className="follow" href={"#" + next.id} onClick={() => document.querySelector(".traditions")?.scrollIntoView()}>Explore this branch <ArrowRight/></a>}
      </div>
      <div>
        <p>{selected.note}</p>
        {selected.thinkers && <div className="people">{selected.thinkers.map(id => {
          const { name } = byId(id);
          return <a key={id} href={thinkerPath(name)}><img src={`/portraits/${id}.webp`} alt=""/>{name}</a>;
        })}</div>}
      </div>
    </article>
    <footer><BookOpen/> Further reading <a href={branch.reading[1]}>{branch.reading[0]} <ArrowUpRight/></a></footer>
  </>;
}

function App() {
  const hash = useSyncExternalStore(subscribe, () => location.hash.slice(1));
  const branch = branches.find(b => b.id === hash) ?? branches.find(b => b.id === "marxism")!;
  const group = branches.filter(b => b.category === branch.category);
  const index = group.indexOf(branch);
  const previous = group.at(index - 1)!;
  const next = group[(index + 1) % group.length];

  return <>
    <SiteHeader current="branches" />
    <main>
      <h1>Branches <i>of thought</i></h1>
      <p className="intro">Choose a branch, then select a current to explore its sources and the questions it opens.</p>
      <nav className="traditions" aria-label="Philosophical categories">{flows.map(({ theme, title }) => {
        const active = branch.category === theme;
        const first = branches.find(b => b.category === theme)!;
        return <a key={theme} href={"#" + (active ? branch : first).id} aria-current={active ? "page" : undefined}>
          {theme}<small>{title}</small>
        </a>;
      })}</nav>
      <div className="picker">
        <a href={"#" + previous.id} aria-label={"Previous branch, " + previous.name}><ArrowLeft/></a>
        <div className="branch-select">
          <select aria-label={branch.category + " branch"} value={branch.id}
            onChange={event => location.hash = event.target.value}>
            {group.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
          <ChevronDown aria-hidden="true"/>
        </div>
        <a href={"#" + next.id} aria-label={"Next branch, " + next.name}><ArrowRight/></a>
      </div>
      <Diagram key={branch.id} branch={branch}/>
    </main>
  </>;
}

createRoot(document.getElementById("root")!).render(<App/>);
