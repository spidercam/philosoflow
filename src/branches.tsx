import { concepts, hegel, routes, timelines, conceptUrl } from "./genealogies";
import { GenealogyPlayer } from "./genealogy-player";
import { exchanges } from "./exchanges";
import { debatesFor, historyByBranch, workUrl } from "./branch-history";
import { banks, bankLabels, developments, type Development } from "./developments";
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
    const guide = developments[branch.id];
    const { work } = historyByBranch.get(branch.id)!;
    const context = item === branch ? branch.category + " · " + guide.kind + " · " + branch.theme :
      guide.relations[item.name] + " · " + branch.name;
    return {
      branch, href: itemHref(branch, item), hash: saveHash(branch, item), name: item.name, context, people,
      isBranch: item === branch,
      search: normalizeText([item.name, item.theme, people, item === branch ? [context, questions[branch.id], ...work.slice(1, 4)].join(" ") : ""].join(" ")),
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
  const [kind, setKind] = useState("");
  const [debating, setDebating] = useState(false);
  const phrase = normalizeText(query.trim());
  const terms = phrase.split(/\s+/);
  function rank(entry: typeof entries[number]) {
    const name = normalizeText(entry.name);
    return name === phrase ? 0 : name.startsWith(phrase) ? 1 : 2;
  }
  const filtered = entries.filter(entry => (!category || entry.branch.category === category) &&
    (!kind || developments[entry.branch.id].kind === kind))
    .sort((a,b) => rank(a) - rank(b));
  const seen = new Set<string>();
  const matches = filtered.flatMap(entry => {
    if (debating && !entry.isBranch) return [];
    const options = debating ? debatesFor(entry.branch.id) : [undefined];
    return options.flatMap(debate => {
      const search = debate ? entry.search + " " + normalizeText(debate.question) : entry.search;
      if (!terms.every(term => search.includes(term)) || (!phrase && !entry.isBranch)) return [];
      if (debate && seen.has(debate.question)) return [];
      if (debate) seen.add(debate.question);
      return [{ entry, debate }];
    });
  });

  useEffect(() => { results.current?.scrollTo(0, 0); }, [category, query, kind, debating]);
  function reset() {
    filter("");
    setQuery("");
    setKind("");
    setDebating(false);
  }
  return <dialog className="directory" ref={dialog} aria-labelledby="index-title" onClose={reset}
    onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}
    onKeyDown={event => {
      if (event.nativeEvent.isComposing || event.target instanceof HTMLSelectElement) return;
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
        placeholder="Search ideas, thinkers or works" onChange={event => setQuery(event.target.value)}/>
      <div className="filters" role="group" aria-label="Filter by category">
        {["", ...flows.map(f => f.theme)].map(name => <button key={name} aria-pressed={category === name}
          onClick={() => filter(name)}>{name || "All"}</button>)}
      </div>
      <div className="branch-refine">
        <select aria-label="Filter by structure" value={kind} onChange={e => setKind(e.target.value)}>
          <option value="">All structures</option>
          {Object.keys(banks).map(k => <option key={k}>{k}</option>)}
        </select>
        <label><input type="checkbox" checked={debating} onChange={e => setDebating(e.target.checked)}/> Open debates</label>
      </div>
      <div className="kicker" role="status">{matches.length} {debating ? (matches.length === 1 ? "debate" : "debates") : phrase ? (matches.length === 1 ? "result" : "results") : "branches"}</div>
      <div className="index-results" ref={results}>
        {matches.map(({entry, debate}) => {
          const target = debate && "debate-" + debate.other;
          const href = target ? branchUrl(entry.branch.id, target) : entry.href;
          const other = debate && branches.find(b => b.id === debate.other)!;
          return <a key={href} href={href}
            aria-current={entry.hash === currentHash ? "page" : undefined}
            onClick={event => navigateBranch(event, href, () => {
              dialog.current?.close();
              requestAnimationFrame(() => {
                if (target) {
                  const panel = document.getElementById(target) as HTMLDetailsElement | null;
                  if (panel) panel.open = true;
                  panel?.querySelector("summary")?.focus();
                } else document.querySelector<HTMLElement>(entry.isBranch ? ".branch-tools" : "#branch-details")?.focus();
              });
            })}>
            <span>{entry.name}{other && " & " + other.name}
              {entry.isBranch && <small className="prompt">{debate?.question ?? questions[entry.branch.id]}</small>}
              <small>{other
                ? [entry.branch, other].map(b => developments[b.id].kind).join(" · ")
                : [entry.context, entry.people].filter(Boolean).join(" · ")}</small>
            </span>
            <ArrowRight/>
          </a>;
        })}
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

function tint(guide: Development, item: Current) {
  const label = guide.relations[item.name];
  const color = /^(Antithesis|Challenges|Critiques|Questions|Revises|Counterexample|Opposes|Confronts)$/.test(label) ? "rust" :
    guide.kind === "Synthesis" && ["Integrates", "Connects", "Adapts", "Combines"].includes(label) ? "gold" : "blue";
  return { "--tint": "var(--" + color + ")" } as React.CSSProperties;
}

// Each thread begins at its button's pin. Mobile transposes the same coordinates.
function River({ items, incoming, guide, visible, active, inspect }: {
  inspect: (item: Current) => void;
  items: Current[]; incoming: boolean; guide: Development; visible: (item: Current) => boolean;
  active: (item: Current) => boolean;
}) {
  const kind = guide.kind;
  return <svg className="river" viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true">
    <g className="threads">{items.map((item, i) => {
      if (!visible(item)) return null;
      const offset = i - (items.length - 1) / 2;
      const y = 150 + offset * 300 / items.length;
      const end = 150 + offset * (items.length > 2 ? 30 : 46);
      const comparison = guide.relations[item.name] === "Compare";
      return <g key={item.name} style={tint(guide, item)} className={active(item) ? "lit" : ""}
        onClick={() => inspect(item)}>
        <title>{item.name} · {guide.relations[item.name]}</title>
        {Array.from({ length: comparison ? 1 : 17 }, (_, j) => {
          const spread = comparison ? 0 : (j - 8) * (items.length > 2 ? 1.55 : 2.3);
          const target = end + spread;
          let d = `M0 ${y} C128 ${y + spread * .4} 133 ${target} 240 ${target} H300`;
          if (incoming && kind === "Dialectic") {
            d = `M0 ${y} C90 ${y} 90 ${300-target} 165 ${300-target} S240 ${target} 300 ${target}`;
          } else if (incoming && kind === "Critique") {
            d = `M0 ${y} L85 ${y+spread} L155 ${target} H300`;
          } else if (!incoming && kind === "Analysis") {
            d = `M0 ${y} H54 Q100 ${y} 100 ${(y+target)/2} T150 ${target} H300`;
          } else if (!incoming && kind === "Divergence") {
            d = `M0 ${y} Q45 ${y} 210 ${150+spread} H300`;
          }
          const hit = comparison || j === 8;
          const thread = <path key={j} d={d} stroke="currentColor" strokeDasharray={comparison ? "7 5" : undefined}
            strokeWidth={comparison ? 3 : j % 4 ? 1 : 1.7} fill="none" />;
          return hit ? [thread, <path key="hit" className="river-hit" d={d} fill="none" stroke="transparent"
            strokeWidth="30" vectorEffect="non-scaling-stroke"/>] : thread;
        })}
      </g>;
    })}</g>
  </svg>;
}

function Walkthrough({ guide, step, move }: { guide: Development; step: number; move: (index: number) => void }) {
  const current = guide.steps[step];
  const last = step === guide.steps.length - 1;
  return <section className="walkthrough" aria-label="How this idea developed">
    <div>
      <span className="kicker">{guide.kind}</span>
      <button onClick={() => move(current ? -1 : 0)}>
        {current ? "Show full diagram" : "How this idea developed"} {current ? <X/> : <ArrowRight/>}
      </button>
    </div>
    {current && <>
      <div className="step-copy" aria-live="polite" aria-atomic="true">
        <strong>{step + 1} of {guide.steps.length} · {current[0]}</strong>
        <p>{current[1]}</p>
      </div>
      <div>
        <button disabled={!step} onClick={() => move(step - 1)}><ArrowLeft/> Back</button>
        <progress aria-label="Reading progress" value={step + 1} max={guide.steps.length}/>
        <button onClick={() => move(last ? -1 : step + 1)}>{last ? "Finish" : "Next"} <ArrowRight/></button>
      </div>
    </>}
  </section>;
}

function Context({ branch, current }: { branch: Branch; current?: string }) {
  const { question, works, work } = historyByBranch.get(branch.id)!;
  const disputes = debatesFor(branch.id);
  const timeline = timelines.find(t => t.question === question)!;
  const playback = conceptUrl(timeline, works.indexOf(work));
  const root = useRef<HTMLDivElement>(null);
  function follow(event: MouseEvent<HTMLAnchorElement>, href: string) {
    // Preserve the expanded section on Back without replacing a saved current.
    if (!current && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) {
      const section = event.currentTarget.closest("details");
      if (section) history.replaceState(null, "", location.pathname + location.search + "#" + section.id);
    }
    navigateBranch(event, href);
  }
  useEffect(() => {
    if (!current) return;
    const target = Array.from(root.current!.querySelectorAll("details")).find(d => d.id === current);
    if (target) {
      target.open = true;
      target.querySelector("summary")?.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start" });
    }
  }, [current, branch]);
  return <div className="branch-context" ref={root}>
    <div className="work-line">
      <span><strong>{work[1]}</strong> · {work[2]}, <cite>{work[3]}</cite></span>
      <a href={workUrl(work)}>{work[4] ? "Read text" : "Find in WorldCat"} <ArrowUpRight/></a>
    </div>
    <details id="trace-works">
      <summary><span>Trace the idea</span> {question}</summary>
      <p>Dates refer to the works or surviving accounts. These comparisons don’t always imply historical influence.</p>
      <a href={playback} onClick={e => navigateBranch(e, playback)}>Open historical playback <ArrowRight/></a>
      <ol>{works.map(([id, date, author, title]) => {
        const item = branches.find(b => b.id === id)!;
        const here = branch === item;
        const href = branchUrl(id, "trace-works");
        return <li key={id} aria-current={here ? "step" : undefined}>
          <strong>{date}</strong>
          <div>
            {here ? <b>{item.name}</b> : <a href={href} onClick={e => follow(e, href)}>{item.name} <ArrowRight/></a>}
            <small>{author} · <cite>{title}</cite></small>
            <p>{developments[id].changes.Introduced}</p>
          </div>
        </li>;
      })}</ol>
    </details>
    {disputes.map(({other, question, position, objection}) => {
      const name = branches.find(b => b.id === other)!.name;
      const href = branchUrl(other, "debate-" + branch.id);
      return <details key={other} id={"debate-" + other}>
        <summary><span>Open debate</span> {question}</summary>
        <p><strong>{branch.name}</strong> · {position}</p>
        <p><strong>{name}</strong> · {objection}</p>
        <a href={href} onClick={e => follow(e, href)}>Follow the objection to {name} <ArrowRight/></a>
        <small>These are reconstructed arguments. The thinkers may never have addressed each other directly.</small>
      </details>;
    })}
  </div>;
}

function Exchange({ branch, item }: { branch: Branch; item: Current }) {
  const guide = developments[branch.id];
  const partner = branchNamed(item.name);
  const own = exchanges[branch.id + "/" + slugify(item.name)];
  const pair = own ?? (partner && exchanges[partner.id + "/" + slugify(branch.name)]);
  const step = guide.steps.find(s => s.includes(item.name, 2))!;
  const comparison = guide.relations[item.name] === "Compare";
  const readings = pair ? [pair[3],pair[4]] : [branch.id, partner?.id];
  return <section className="exchange" aria-label="Intellectual connection">
    <div className="kicker">{comparison ? "Comparison" : "Connection"} · {branch.name} / {item.name}</div>
    <p><strong>{pair ? "Challenge" : step[0]}</strong> · {pair?.[0] ?? step[1]}</p>
    <p><strong>{pair ? "Response" : guide.relations[item.name]}</strong> · {pair?.[1] ?? item.note}</p>
    <p><strong>Open question</strong> · {pair?.[2] ?? questions[partner?.id ?? branch.id]}</p>
    <div>{readings.map(id => {
      if (!id) return null;
      const work = id === "hegel" ? hegel : historyByBranch.get(id)!.work;
      const analogy = id === "idealism" && readings.includes("causation");
      const href = analogy ? "https://www.gutenberg.org/files/4280/4280-h/4280-h.htm#:~:text=B.%20SECOND%20ANALOGY" : workUrl(work);
      return <a key={id} href={href}>{work[4] ? "Read" : "WorldCat"} · {work[2]}, <cite>{work[3]}{analogy && " · Second Analogy"}</cite> <ArrowUpRight/></a>;
    })}</div>
    {pair && <details><summary>Diagram note</summary><p>{item.note}</p></details>}
    <button className="return-river" onClick={() => {
      const target = document.querySelector<HTMLButtonElement>('.chart button[aria-pressed="true"]');
      target?.focus({preventScroll:true});
      target?.closest(".chart")?.scrollIntoView({block:"center"});
    }}>Back to diagram</button>
  </section>;
}

function Diagram({ branch, selected: selection, journey, current }: {
  branch: Branch; selected: Current; journey?: string; current?: string;
}) {
  const guide = developments[branch.id];
  const labels = bankLabels(branch.id);
  const [step, setStep] = useState(-1);
  useEffect(() => setStep(-1), [selection, current]);
  const readingStep = guide.steps[step];
  const selected = readingStep ? branch : selection;
  const saves = useBranchSaves();
  const hash = saveHash(branch, selected);
  const saved = saves.items.some(item => item.hash === hash);
  const title = selected === branch ? branch.name : selected.name + " · " + branch.name;
  const direct = thinkersFor(selected);
  const ids = direct ?? branch.thinkers!;
  const person = byId(ids[0]);
  const [work, question] = passages[hash] ?? reading[person.id];
  const details = useRef<HTMLElement>(null);
  const revealed = readingStep && new Set(guide.steps.slice(0, step + 1).flatMap(s => s.slice(2)));
  const visible = (item: Current) => !revealed || revealed.has(item.name);
  const active = (item: Current) => readingStep ? readingStep.includes(item.name, 2) : item === selected;
  const start = useRef<HTMLDivElement>(null);
  function move(index: number) {
    if (index < 0) start.current?.querySelector("button")?.focus({ preventScroll: true });
    setStep(index);
    requestAnimationFrame(() => {
      const container = start.current;
      if (!container) return;
      if (container.getBoundingClientRect().top < 0) container.scrollIntoView();
    });
  }
  function inspect(item: Current) {
    setStep(-1);
    pushBranch(itemHref(branch, item, journey));
    requestAnimationFrame(() => details.current?.scrollIntoView({ block: "start" }));
  }
  const next = selected === branch ? undefined : branchNamed(selected.name);
  const source = next?.reading ?? (selected !== branch && direct ? [person.name, person.url] : branch.reading);
  function bank(items: Current[], label: string) {
    const incoming = items === branch.sources;
    return <div className={incoming ? "sources" : "offshoots"} role="group" aria-label={label}>
      <span className="bank-label kicker" aria-hidden="true">{label}</span>
      <River items={items} incoming={incoming} guide={guide} visible={visible} active={active} inspect={inspect}/>
      {items.map(item => <button key={item.name} aria-pressed={!readingStep && selected === item}
        style={tint(guide, item)} data-lit={!!readingStep && active(item)} data-unrevealed={!visible(item)}
        onClick={() => inspect(item)}>
        <span>{item.name}</span><small className="relation">{guide.relations[item.name]}</small>
      </button>)}
    </div>;
  }
  return <>
    <div ref={start}><Walkthrough guide={guide} step={step} move={move}/></div>
    <div className="chart" data-kind={guide.kind} data-guided={!!readingStep}>
      {bank(branch.sources, labels[0])}
      <button className={branch.name.split(" ").some(word => word.length > 10) ? "centre compact" : "centre"} aria-pressed={selected === branch} data-focus-step={readingStep?.length === 2} onClick={() => inspect(branch)}>
        <GitBranch aria-hidden="true"/>{branch.name}<small>{branch.theme}</small>
      </button>
      {bank(branch.offshoots, labels[1])}
    </div>
    <p className="river-hint">Select a river or its label to explore the connection.</p>
    <Context key={current} branch={branch} current={current}/>
    <article id="branch-details" tabIndex={-1} ref={details} aria-live="polite">
      <div>
        <div className="kicker">{selected === branch ? guide.kind : guide.relations[selected.name] + " · " + branch.name}</div>
        <h2>{selected.name}</h2>
        {selected !== branch && selected.theme && <small>{selected.theme}</small>}
        <button className="save-current" aria-pressed={saved} onClick={() => saves.toggle({hash,title})}>
          {saved ? <><Check/>Saved</> : <><Bookmark/>Save to Library</>}
        </button>
        {saves.temporary && <small role="status">Storage unavailable. Saved for this visit only.</small>}
        {next && <a className="follow" href={branchPath(next.id)} onClick={e => navigateBranch(e, branchPath(next.id), () => document.querySelector(".traditions")?.scrollIntoView())}>Explore this branch <ArrowRight/></a>}
      </div>
      <div>
        {selected === branch ? <p>{selected.note}</p> : <Exchange branch={branch} item={selected}/>}
        {!direct && <small>For context · {branch.name}, {branch.theme}</small>}
        <div className="people">{ids.map(id => {
          const { name, date } = byId(id);
          return <a key={id} href={thinkerPath(name)}><img src={`/portraits/${id}.webp`} alt=""/><span>{name}<small aria-hidden="true">{date}</small></span></a>;
        })}</div>
        <section className="changes">
          <h3>What changed{selected !== branch && " in " + branch.name}?</h3>
          <dl>{Object.entries(guide.changes).map(([label, text]) =>
            <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
        </section>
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
          <Diagram key={branch.id} branch={branch} current={current} selected={selected} journey={trail?.id}/>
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
  const params = new URLSearchParams(location.search);
  const route = !branch && routes.find(r => r.id === params.get("concept"));
  const stop = Number(params.get("stop")) - 1;
  const index = route && route.stops[stop] ? stop : 0;
  useEffect(() => {
    if (route) {
      updateBranchHead(route.name + " · Idea genealogies | Philosoflow", route.question, "/branches/");
      document.querySelector<HTMLElement>("#gene-route")?.focus({ preventScroll: true });
      document.querySelector(".genealogy")?.scrollIntoView({block:"nearest"});
    }
  }, [route]);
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
      const target = event.target as HTMLElement | null;
      if (target && (target.matches("input, textarea, select") || target.isContentEditable)) return;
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
          {!route && <a className="notebook" href={conceptUrl(concepts[0])}
            onClick={e => navigateBranch(e, conceptUrl(concepts[0]))}><GitBranch/>Genealogies</a>}
          {(branch || route) && <a className="notebook" href="/branches/" onClick={e => navigateBranch(e, "/branches/")}>All categories</a>}
          <StudyTools branch={branch} navigate={navigateBranch}/>
          <a className="notebook" href="/?panel=library&tab=notebook"><Bookmark/>Notebook</a>
        </div>
      </div>
      <BranchIndex dialog={dialog} category={filter} filter={setFilter} currentHash={currentHash}/>
      {branch ? <Explorer branch={branch} current={current} journey={journey} browse={browse}/> :
        route ? <GenealogyPlayer key={route.id} route={route} index={index} jump={pushBranch}
          navigate={(e,url) => navigateBranch(e,url,() => {
            if (url.includes("concept=") || url.includes("#debate-")) return;
            requestAnimationFrame(() => {
              const target = document.querySelector<HTMLElement>(url.includes("#") ? "#branch-details" : ".branch-tools");
              target?.focus({ preventScroll: true });
              target?.scrollIntoView();
            });
          })}/> : <Categories browse={browse}/>}
    </main>
  </>;
}

createRoot(document.getElementById("root")!).render(<App/>);
