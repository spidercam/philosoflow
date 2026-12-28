import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent } from "react";
import { createRoot } from "react-dom/client";
import { StudyTools, Trail } from "./branch-tools";
import { questions } from "./branch-questions";
import { trails } from "./branch-journeys";
import { useBranchSaves } from "./branch-saves";
import { reading } from "./reading";
import { flows } from "./flows";
import { byId } from "./data";
import { SITE_URL, branchPath, branchUrl, normalizeText, slugify, thinkerPath, truncateDescription } from "./slugs";
import { branches, branchNamed, relatedBranches, type Current } from "./traditions";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Bookmark, Check, ChevronDown, GitBranch, Eye, HeartHandshake, Network, Orbit, Scale, Search, X } from "./icons";
import { SiteHeader } from "./site-header";
import "@fontsource-variable/source-sans-3/index.css";
import "@fontsource/eb-garamond/latin-500.css";
import "@fontsource/eb-garamond/latin-400-italic.css";
import "./branches.css";

function subscribe(update: () => void) {
  window.addEventListener("popstate", update);
  window.addEventListener("hashchange", update);
  window.addEventListener("branch:nav", update);
  return () => {
    window.removeEventListener("popstate", update);
    window.removeEventListener("hashchange", update);
    window.removeEventListener("branch:nav", update);
  };
}

function getLocationKey() {
  return location.pathname + location.search + location.hash;
}

function pushBranch(url: string) {
  if (url === getLocationKey()) return;
  history.pushState(null, "", url);
  window.dispatchEvent(new Event("branch:nav"));
}

function navigateBranch(event: MouseEvent<HTMLAnchorElement>, url: string, after?: () => void) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  pushBranch(url);
  after?.();
}

function updateBranchHead(title: string, description: string, canonicalPath: string) {
  document.title = title;
  const desc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (desc) desc.content = description;
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) canonical.href = SITE_URL + canonicalPath;
}

type Branch = typeof branches[number];

function saveHash(branch: Branch, item: Current) {
  return "#" + branch.id + (item === branch ? "" : "/" + slugify(item.name));
}

function itemHref(branch: Branch, item: Current, journey?: string) {
  return branchUrl(branch.id, item === branch ? undefined : slugify(item.name), journey);
}

// Use a passage on this topic when the general profile guide covers a different question.
const passages: Record<string, [string, string]> = {
  "#idealism": ["Critique of Pure Reason, preface to the second edition", "What if the objects we experience must conform to the way we know them?"],
  "#marxism/british-political-economy": ["The Wealth of Nations, Book I, chapter 5", "Why might Smith measure the value of a good in the labour it can command?"],
  "#marxism/french-socialism": ["Marx and Engels, Manifesto of the Communist Party, section III.3", "What do Marx and Engels admire in the utopian socialists, and where do they part company?"],
  "#marxism/leninism": ["Lenin, What Is to Be Done?, chapter II", "What does Lenin think workers can learn through a strike, and what else does he think they need?"],
  "#critical-theory/psychoanalysis": ["Marcuse, Eros and Civilization, chapter 2", "How much restraint does living together require, and how much comes from a particular social order?"],
  "#aristotelianism": ["Physics, Book II, chapter 1", "What makes a tree different from a bed made of its wood?"],
  "#syllogistic": ["Prior Analytics, Book I, chapter 1", "What must be true of the conclusion if the premises are granted?"],
  "#rationalism": ["Meditations on First Philosophy, Meditation II", "What survives the attempt to doubt everything?"],
  "#causation": ["An Enquiry Concerning Human Understanding, section VII, part II", "What changes in the observer after seeing the same sequence many times?"],
  "#induction": ["Novum Organum, Book I, aphorism 19", "What changes if we move from observations to general principles in small steps?"],
};
const namedThinkers = new Map([["Socrates",3],["Socratic inquiry",3],["Avicenna",27],
  ["Augustine",26],["Mencius",58],["Xunzi",59],["Interaction",143]]);
function thinkersFor(item: Current) {
  const id = namedThinkers.get(item.name);
  return item.thinkers ?? (id === undefined ? branchNamed(item.name)?.thinkers : [id]);
}

const entries = branches.flatMap(branch =>
  [branch, ...branch.sources, ...branch.offshoots].map(item => {
    const people = thinkersFor(item)?.map(id => byId(id).name).join(", ");
    const context = item === branch ? branch.category :
      (branch.sources.includes(item) ? "Source of " : "Path from ") + branch.name;
    return {
      branch, href: itemHref(branch, item), hash: saveHash(branch, item), name: item.name, context, people,
      isBranch: item === branch,
      search: normalizeText([item.name, item.theme, people, item === branch ? branch.category + " " + questions[branch.id] : ""].join(" ")),
    };
  })
).sort((a, b) => Number(b.isBranch) - Number(a.isBranch) || a.name.localeCompare(b.name, "en"));

function BranchIndex({ dialog, category, filter, currentHash }: {
  dialog: React.RefObject<HTMLDialogElement | null>;
  category: string;
  filter: (name: string) => void;
  currentHash: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const phrase = normalizeText(query.trim());
  const terms = phrase.split(/\s+/);
  function rank(entry: typeof entries[number]) {
    const name = normalizeText(entry.name);
    return name === phrase ? 0 : name.startsWith(phrase) ? 1 : 2;
  }
  const matches = entries.filter(entry => (!category || entry.branch.category === category) &&
    (phrase ? terms.every(term => entry.search.includes(term)) : entry.isBranch))
    .sort((a,b) => rank(a) - rank(b));

  useEffect(() => { results.current?.scrollTo(0, 0); }, [category, query]);
  function reset() {
    filter("");
    setQuery("");
  }
  return <dialog className="directory" ref={dialog} aria-labelledby="index-title" onClose={reset}
    onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
    onKeyDown={event => {
      if (event.nativeEvent.isComposing) return;
      const links = results.current?.querySelectorAll("a");
      if (!links?.length) return;
      if (event.key === "Enter" && event.target === input.current) {
        event.preventDefault();
        links[0].click();
        return;
      }
      if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      event.preventDefault();
      const i = Array.from(links).findIndex(link => link === event.target);
      if (event.key === "ArrowUp" && i <= 0) input.current?.focus();
      else links[Math.min(i + (event.key === "ArrowDown" ? 1 : -1), links.length-1)].focus();
    }}>
    <div className="index-body">
      <div className="index-heading">
        <h2 id="index-title">Branch index</h2>
        <button aria-label="Close index" onClick={() => dialog.current?.close()}><X/></button>
      </div>
      <input ref={input} type="search" value={query} aria-label="Search branches, currents and thinkers"
        placeholder="Search by name, question or thinker" onChange={event => setQuery(event.target.value)}/>
      <div className="filters" role="group" aria-label="Filter by category">
        {["", ...flows.map(f => f.theme)].map(name => <button key={name} aria-pressed={category === name}
          onClick={() => filter(name)}>{name || "All"}</button>)}
      </div>
      <div className="kicker" role="status">{matches.length} {phrase ? matches.length === 1 ? "result" : "results" : "branches"}</div>
      <div className="index-results" ref={results}>
        {matches.map(entry => <a key={entry.href} href={entry.href}
          aria-current={entry.hash === currentHash ? "page" : undefined}
          onClick={event => navigateBranch(event, entry.href, () => {
            dialog.current?.close();
            requestAnimationFrame(() => document.querySelector<HTMLElement>(entry.isBranch ? ".branch-tools" : "#branch-details")?.focus());
          })}>
          <span>{entry.name}
            {entry.isBranch && <small className="prompt">{questions[entry.branch.id]}</small>}
            <small>{entry.context}{entry.people && " · " + entry.people}</small>
          </span>
          <ArrowRight/>
        </a>)}
        {!matches.length && <p>No matches. Try a shorter name or <button onClick={() => {reset(); input.current?.focus();}}>show all branches</button>.</p>}
      </div>
    </div>
  </dialog>;
}

function BranchList({ group, branch }: { group: Branch[]; branch: Branch }) {
  const list = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = list.current;
    const active = nav?.querySelector<HTMLElement>("[aria-current]");
    if (!nav || !active) return;
    const top = active.offsetTop;
    if (top < nav.scrollTop || top + active.offsetHeight > nav.scrollTop + nav.clientHeight) {
      const rows = Array.from(nav.children) as HTMLElement[];
      nav.scrollTop = rows[Math.max(0, rows.indexOf(active)-2)].offsetTop;
    }
  }, [branch]);
  return <aside>
    <div className="kicker">{branch.category} · {group.length} branches</div>
    <nav ref={list} aria-label={branch.category + " branches"}>
      {group.map(b => <a href={branchPath(b.id)} key={b.id} onClick={event => navigateBranch(event, branchPath(b.id), () => {
          document.querySelector(".branch-tools")?.scrollIntoView({block:"nearest"});
        })} aria-current={b === branch ? "page" : undefined}>
        <img src={`/portraits/${b.thinkers![0]}.webp`} alt="" loading="lazy" width="40" height="40"/>
        <span>{b.name}<small>{questions[b.id]}</small></span>
      </a>)}
    </nav>
  </aside>;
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

function Diagram({ branch, selected, journey }: { branch: Branch; selected: Current; journey?: string }) {
  const saves = useBranchSaves();
  const hash = saveHash(branch, selected);
  const saved = saves.items.some(item => item.hash === hash);
  const title = selected === branch ? branch.name : selected.name + " · " + branch.name;
  const direct = thinkersFor(selected);
  const ids = direct ?? branch.thinkers!;
  const person = byId(ids[0]);
  const [work, question] = passages[hash] ?? reading[person.id];
  const details = useRef<HTMLElement>(null);
  function inspect(item: Current) {
    pushBranch(itemHref(branch, item, journey));
    requestAnimationFrame(() => details.current?.scrollIntoView({ block: "nearest" }));
  }
  const next = selected === branch ? undefined : branchNamed(selected.name);
  const source = next?.reading ?? (selected !== branch && direct ? [person.name, person.url] : branch.reading);
  function bank(items: Current[], label: string) {
    return <div className={items.length === 3 ? "sources" : "offshoots"} role="group" aria-label={label}>
      <span className="bank-label kicker" aria-hidden="true">{label}</span>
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
    <article id="branch-details" tabIndex={-1} ref={details} aria-live="polite">
      <div>
        <div className="kicker">{selected === branch ? "Synthesis" :
          branch.sources.includes(selected) ? "Starting point for " + branch.name : "Path from " + branch.name}</div>
        <h2>{selected.name}</h2>
        <button className="save-current" aria-pressed={saved} onClick={() => saves.toggle({hash,title})}>
          {saved ? <><Check/>Saved</> : <><Bookmark/>Save to Library</>}
        </button>
        {saves.temporary && <small role="status">Storage unavailable. Saved for this visit only.</small>}
        {next && <a className="follow" href={branchPath(next.id)} onClick={e => navigateBranch(e, branchPath(next.id), () => document.querySelector(".traditions")?.scrollIntoView())}>Explore this branch <ArrowRight/></a>}
      </div>
      <div>
        <p>{selected.note}</p>
        {!direct && <small>For context · {branch.name}, {branch.theme}</small>}
        <div className="people">{ids.map(id => {
          const { name, date } = byId(id);
          return <a key={id} href={thinkerPath(name)}><img src={`/portraits/${id}.webp`} alt=""/><span>{name}<small aria-hidden="true">{date}</small></span></a>;
        })}</div>
        <details className="read-guide" key={hash}>
          <summary><BookOpen/>Reading guide{!passages[hash] && " · " + person.name}</summary>
          <p>{work}</p><p>{question}</p>
        </details>
      </div>
    </article>
    <nav className="related-questions" aria-label="Related branches">
      {relatedBranches(branch).map(b => <a key={b.id} href={branchPath(b.id)}
        onClick={e => navigateBranch(e, branchPath(b.id), () => document.querySelector(".traditions")?.scrollIntoView())}>
        <span>{b.name} <ArrowRight/></span>{questions[b.id]}
      </a>)}
    </nav>
    <footer><BookOpen/> Further reading <a href={source[1]}>{source[0] === person.name ? "Read about " + source[0] : source[0]} <ArrowUpRight/></a></footer>
  </>;
}

const categoryIcons: Record<string, typeof Orbit> = {
  Reality: Orbit, Knowledge: Eye, Morality: HeartHandshake, Justice: Scale, Reasoning: Network,
};

function Categories({ browse }: { browse: (category: string, trigger: HTMLButtonElement) => void }) {
  useEffect(() => {
    updateBranchHead(
      "Branches of thought · Philosoflow",
      "Explore 75 branches of thought across metaphysics, epistemology, ethics, political and social philosophy, and logic.",
      "/branches/",
    );
  }, []);
  return <section className="categories" aria-labelledby="category-title">
    <h2 id="category-title" className="kicker">Choose a category</h2>
    <div className="category-list">
      {flows.map(({theme, title, question}) => {
        const Icon = categoryIcons[theme];
        const count = branches.filter(b => b.category === theme).length;
        return <button key={theme} aria-haspopup="dialog" onClick={event => browse(theme, event.currentTarget)}>
          <span className="emblem"><Icon aria-hidden="true"/></span>
          <span className="category-name">{theme}</span>
          <span className="discipline">{title}</span>
          <span className="category-question">{question}</span>
          <span className="category-count">{count} branches <ArrowRight/></span>
        </button>;
      })}
    </div>
  </section>;
}

function Explorer({ branch, current, journey, browse }: {
  branch: Branch;
  current?: string;
  journey?: string;
  browse: (category: string, trigger: HTMLButtonElement) => void;
}) {
  const trail = trails.find(t => t.id === journey && t.steps.includes(branch.id));
  const selected = [...branch.sources, ...branch.offshoots].find(item => slugify(item.name) === current) ?? branch;
  useEffect(() => {
    const title = selected === branch ? branch.name : selected.name + " · " + branch.name;
    updateBranchHead(
      title + " · Branches of thought · Philosoflow",
      truncateDescription(`${questions[branch.id]} ${selected.note}`),
      branchPath(branch.id),
    );
  }, [branch, selected]);
  const group = branches.filter(b => b.category === branch.category).sort((a,b) => a.name.localeCompare(b.name, "en"));
  const index = group.indexOf(branch);
  const previous = group.at(index - 1)!;
  const next = group[(index + 1) % group.length];

  return <>
      <nav className="traditions" aria-label="Philosophical categories">{flows.map(({ theme, title }) => {
        const active = branch.category === theme;
        const first = branches.find(b => b.category === theme)!;
        const href = branchPath((active ? branch : first).id);
        return <a key={theme} href={href} onClick={e => navigateBranch(e, href)} aria-current={active ? "page" : undefined}>
          {theme}<small>{title}</small>
        </a>;
      })}</nav>
      <div className="explorer">
        <BranchList group={group} branch={branch}/>
        <div className="exploration">
          <div className="branch-tools" tabIndex={-1}>
            <a href={branchPath(previous.id)} onClick={e => navigateBranch(e, branchPath(previous.id))} aria-label={"Previous branch, " + previous.name} title={previous.name}><ArrowLeft/></a>
            <div>
              <button aria-haspopup="dialog" onClick={event => browse(branch.category, event.currentTarget)}>
                {branch.name} <ChevronDown/>
              </button>
              <p>{questions[branch.id]}</p>
            </div>
            <a href={branchPath(next.id)} onClick={e => navigateBranch(e, branchPath(next.id))} aria-label={"Next branch, " + next.name} title={next.name}><ArrowRight/></a>
          </div>
          {trail && <Trail trail={trail} branch={branch} navigate={navigateBranch}/>}
          <Diagram branch={branch} selected={selected} journey={trail?.id}/>
        </div>
      </div>
  </>;
}

function parseBranchLocation() {
  const pathMatch = location.pathname.replace(/\/+$/, "").match(/^\/branches\/([^/]+)$/);
  if (pathMatch) {
    const branch = branches.find(b => b.id === pathMatch[1]);
    if (branch) {
      const current = location.hash.slice(1).split("?")[0] || undefined;
      const journey = new URLSearchParams(location.search).get("journey") || undefined;
      return { branch, current, journey, legacy: false };
    }
  }
  if (location.hash.length > 1) {
    const [path, query] = location.hash.slice(1).split("?");
    const [id, current] = path.split("/");
    const branch = branches.find(b => b.id === id);
    if (branch) {
      const journey = new URLSearchParams(query).get("journey") || undefined;
      return { branch, current, journey, legacy: true };
    }
  }
  return { branch: undefined, current: undefined, journey: undefined, legacy: false };
}

function App() {
  useSyncExternalStore(subscribe, getLocationKey);
  const { branch, current, journey, legacy } = parseBranchLocation();
  useEffect(() => {
    if (legacy && branch) {
      history.replaceState(null, "", branchUrl(branch.id, current, journey));
      window.dispatchEvent(new Event("branch:nav"));
    }
  }, [legacy, branch, current, journey]);
  const selected = branch
    ? [...branch.sources, ...branch.offshoots].find(item => slugify(item.name) === current) ?? branch
    : undefined;
  const currentHash = branch && selected ? saveHash(branch, selected) : "";
  const dialog = useRef<HTMLDialogElement>(null);
  const [filter, setFilter] = useState("");
  function browse(category = "", trigger?: HTMLButtonElement) {
    // WebKit does not focus a button on pointer activation. Give Escape a return target.
    trigger?.focus({preventScroll:true});
    setFilter(category);
    dialog.current?.showModal();
    if (!category && matchMedia("(pointer: fine)").matches) dialog.current?.querySelector("input")?.focus();
  }
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key !== "b" || event.ctrlKey || event.altKey || event.metaKey || document.querySelector("dialog[open]")) return;
      event.preventDefault();
      browse();
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  return <>
    <SiteHeader current="branches" />
    <main>
      <div className="masthead">
        <h1>Branches <i>of thought</i></h1>
        <div className="study-actions">
          <button className="open-index" aria-haspopup="dialog" aria-keyshortcuts="b" onClick={event => browse("", event.currentTarget)}>
            <Search/>Find a branch<kbd aria-hidden="true">B</kbd>
          </button>
          {branch && <a className="notebook" href="/branches/" onClick={e => navigateBranch(e, "/branches/")}>All categories</a>}
          <StudyTools branch={branch} navigate={navigateBranch}/>
          <a className="notebook" href="/?panel=library&tab=notebook"><Bookmark/>Notebook</a>
        </div>
      </div>
      <BranchIndex dialog={dialog} category={filter} filter={setFilter} currentHash={currentHash}/>
      {branch ? <Explorer branch={branch} current={current} journey={journey} browse={browse}/> :
        <Categories browse={browse}/>}
    </main>
  </>;
}

createRoot(document.getElementById("root")!).render(<App/>);
