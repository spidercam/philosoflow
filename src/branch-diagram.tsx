import { type MouseEvent, useEffect, useRef, useState } from "react";
import { amazonDisclosure, amazonWorkUrl } from "./amazon";
import { AmazonLink } from "./amazon-link";
import { debatesFor, historyByBranch, workUrl } from "./branch-history";
import { type Branch, itemHref, navigateBranch, pushBranch, saveHash, thinkersFor } from "./branch-nav";
import { questions } from "./branch-questions";
import { useBranchSaves } from "./branch-saves";
import { byId } from "./data";
import { bankLabels, type Development, developments } from "./developments";
import { exchanges } from "./exchanges";
import { conceptUrl, hegel, timelines } from "./genealogies";
import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, BookOpen, Check, GitBranch, X } from "./icons";
import { reading } from "./reading";
import { branchPath, branchUrl, slugify, thinkerPath } from "./slugs";
import { branches, branchNamed, type Current, relatedBranches } from "./traditions";

// Use a passage on this topic when the general profile guide covers a different question.
const passages: Record<string, [string, string]> = {
  "#idealism": [
    "Critique of Pure Reason, preface to the second edition",
    "What if the objects we experience must conform to the way we know them?",
  ],
  "#marxism/british-political-economy": [
    "The Wealth of Nations, Book I, chapter 5",
    "Why might Smith measure the value of a good in the labour it can command?",
  ],
  "#marxism/french-socialism": [
    "Marx and Engels, Manifesto of the Communist Party, section III.3",
    "What do Marx and Engels admire in the utopian socialists, and where do they part company?",
  ],
  "#marxism/leninism": [
    "Lenin, What Is to Be Done?, chapter II",
    "What does Lenin think workers can learn through a strike, and what else does he think they need?",
  ],
  "#critical-theory/psychoanalysis": [
    "Marcuse, Eros and Civilization, chapter 2",
    "How much restraint does living together require, and how much comes from a particular social order?",
  ],
  "#aristotelianism": ["Physics, Book II, chapter 1", "What makes a tree different from a bed made of its wood?"],
  "#syllogistic": [
    "Prior Analytics, Book I, chapter 1",
    "What must be true of the conclusion if the premises are granted?",
  ],
  "#rationalism": ["Meditations on First Philosophy, Meditation II", "What survives the attempt to doubt everything?"],
  "#causation": [
    "An Enquiry Concerning Human Understanding, section VII, part II",
    "What changes in the observer after seeing the same sequence many times?",
  ],
  "#induction": [
    "Novum Organum, Book I, aphorism 19",
    "What changes if we move from observations to general principles in small steps?",
  ],
};

function tint(guide: Development, item: Current) {
  const label = guide.relations[item.name];
  const color = /^(Antithesis|Challenges|Critiques|Questions|Revises|Counterexample|Opposes|Confronts)$/.test(label)
    ? "rust"
    : guide.kind === "Synthesis" && ["Integrates", "Connects", "Adapts", "Combines"].includes(label)
      ? "gold"
      : "blue";
  return { "--tint": `var(--${color})` } as React.CSSProperties;
}

// Each thread begins at its button's pin. Mobile transposes the same coordinates.
function River({
  items,
  incoming,
  guide,
  visible,
  active,
  inspect,
}: {
  inspect: (item: Current) => void;
  items: Current[];
  incoming: boolean;
  guide: Development;
  visible: (item: Current) => boolean;
  active: (item: Current) => boolean;
}) {
  const kind = guide.kind;
  return (
    <svg className="river" viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true">
      <g className="threads">
        {items.map((item, i) => {
          if (!visible(item)) return null;
          const offset = i - (items.length - 1) / 2;
          const y = 150 + (offset * 300) / items.length;
          const end = 150 + offset * (items.length > 2 ? 30 : 46);
          const comparison = guide.relations[item.name] === "Compare";
          return (
            <g
              key={item.name}
              style={tint(guide, item)}
              className={active(item) ? "lit" : ""}
              onClick={() => inspect(item)}
            >
              <title>
                {item.name} · {guide.relations[item.name]}
              </title>
              {Array.from({ length: comparison ? 1 : 17 }, (_, j) => {
                const spread = comparison ? 0 : (j - 8) * (items.length > 2 ? 1.55 : 2.3);
                const target = end + spread;
                let d = `M0 ${y} C128 ${y + spread * 0.4} 133 ${target} 240 ${target} H300`;
                if (incoming && kind === "Dialectic") {
                  d = `M0 ${y} C90 ${y} 90 ${300 - target} 165 ${300 - target} S240 ${target} 300 ${target}`;
                } else if (incoming && kind === "Critique") {
                  d = `M0 ${y} L85 ${y + spread} L155 ${target} H300`;
                } else if (!incoming && kind === "Analysis") {
                  d = `M0 ${y} H54 Q100 ${y} 100 ${(y + target) / 2} T150 ${target} H300`;
                } else if (!incoming && kind === "Divergence") {
                  d = `M0 ${y} Q45 ${y} 210 ${150 + spread} H300`;
                }
                const hit = comparison || j === 8;
                const thread = (
                  <path
                    key={j}
                    d={d}
                    stroke="currentColor"
                    strokeDasharray={comparison ? "7 5" : undefined}
                    strokeWidth={comparison ? 3 : j % 4 ? 1 : 1.7}
                    fill="none"
                  />
                );
                return hit
                  ? [
                      thread,
                      <path
                        key="hit"
                        className="river-hit"
                        d={d}
                        fill="none"
                        stroke="transparent"
                        strokeWidth="30"
                        vectorEffect="non-scaling-stroke"
                      />,
                    ]
                  : thread;
              })}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

function Walkthrough({ guide, step, move }: { guide: Development; step: number; move: (index: number) => void }) {
  const current = guide.steps[step];
  const last = step === guide.steps.length - 1;
  return (
    <section className="walkthrough" aria-label="How this idea developed">
      <div>
        <span className="kicker">{guide.kind}</span>
        <button type="button" onClick={() => move(current ? -1 : 0)}>
          {current ? "Show full diagram" : "How this idea developed"} {current ? <X /> : <ArrowRight />}
        </button>
      </div>
      {current && (
        <>
          <div className="step-copy" aria-live="polite" aria-atomic="true">
            <strong>
              {step + 1} of {guide.steps.length} · {current[0]}
            </strong>
            <p>{current[1]}</p>
          </div>
          <div>
            <button type="button" disabled={!step} onClick={() => move(step - 1)}>
              <ArrowLeft /> Back
            </button>
            <progress aria-label="Reading progress" value={step + 1} max={guide.steps.length} />
            <button type="button" onClick={() => move(last ? -1 : step + 1)}>
              {last ? "Finish" : "Next"} <ArrowRight />
            </button>
          </div>
        </>
      )}
    </section>
  );
}

function Context({ branch, current }: { branch: Branch; current?: string }) {
  const { question, works, work } = historyByBranch.get(branch.id)!;
  const amazon = amazonWorkUrl(work);
  const disputes = debatesFor(branch.id);
  const timeline = timelines.find((t) => t.question === question)!;
  const playback = conceptUrl(timeline, works.indexOf(work));
  const root = useRef<HTMLDivElement>(null);
  function follow(event: MouseEvent<HTMLAnchorElement>, href: string) {
    // Preserve the expanded section on Back without replacing a saved current.
    if (!current && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) {
      const section = event.currentTarget.closest("details");
      if (section) history.replaceState(null, "", `${location.pathname}${location.search}#${section.id}`);
    }
    navigateBranch(event, href);
  }
  useEffect(() => {
    if (!current) return;
    const target = Array.from(root.current!.querySelectorAll("details")).find((d) => d.id === current);
    if (target) {
      target.open = true;
      target.querySelector("summary")?.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start" });
    }
  }, [current]);
  return (
    <div className="branch-context" ref={root}>
      <div className="work-line">
        <span>
          <strong>{work[1]}</strong> · {work[2]}, <cite>{work[3]}</cite>
        </span>
        <span className="work-links">
          <a href={workUrl(work)}>
            {work[4] ? "Read text" : "Find in WorldCat"} <ArrowUpRight />
          </a>
          <AmazonLink href={amazon} title={work[3]} />
        </span>
        {amazon && <small>{amazonDisclosure}</small>}
      </div>
      <details id="trace-works">
        <summary>
          <span>Trace the idea</span> {question}
        </summary>
        <p>
          Dates refer to the works or surviving accounts. These comparisons don’t always imply historical influence.
        </p>
        <a href={playback} onClick={(e) => navigateBranch(e, playback)}>
          Open historical playback <ArrowRight />
        </a>
        <ol>
          {works.map(([id, date, author, title]) => {
            const item = branches.find((b) => b.id === id)!;
            const here = branch === item;
            const href = branchUrl(id, "trace-works");
            return (
              <li key={id} aria-current={here ? "step" : undefined}>
                <strong>{date}</strong>
                <div>
                  {here ? (
                    <b>{item.name}</b>
                  ) : (
                    <a href={href} onClick={(e) => follow(e, href)}>
                      {item.name} <ArrowRight />
                    </a>
                  )}
                  <small>
                    {author} · <cite>{title}</cite>
                  </small>
                  <p>{developments[id].changes.Introduced}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </details>
      {disputes.map(({ other, question, position, objection }) => {
        const name = branches.find((b) => b.id === other)!.name;
        const href = branchUrl(other, `debate-${branch.id}`);
        return (
          <details key={other} id={`debate-${other}`}>
            <summary>
              <span>Open debate</span> {question}
            </summary>
            <p>
              <strong>{branch.name}</strong> · {position}
            </p>
            <p>
              <strong>{name}</strong> · {objection}
            </p>
            <a href={href} onClick={(e) => follow(e, href)}>
              Follow the objection to {name} <ArrowRight />
            </a>
            <small>These are reconstructed arguments. The thinkers may never have addressed each other directly.</small>
          </details>
        );
      })}
    </div>
  );
}

function Exchange({ branch, item }: { branch: Branch; item: Current }) {
  const guide = developments[branch.id];
  const partner = branchNamed(item.name);
  const own = exchanges[`${branch.id}/${slugify(item.name)}`];
  const pair = own ?? (partner && exchanges[`${partner.id}/${slugify(branch.name)}`]);
  const step = guide.steps.find((s) => s.includes(item.name, 2))!;
  const comparison = guide.relations[item.name] === "Compare";
  const readings = pair ? [pair[3], pair[4]] : [branch.id, partner?.id];
  return (
    <section className="exchange" aria-label="Intellectual connection">
      <div className="kicker">
        {comparison ? "Comparison" : "Connection"} · {branch.name} / {item.name}
      </div>
      <p>
        <strong>{pair ? "Challenge" : step[0]}</strong> · {pair?.[0] ?? step[1]}
      </p>
      <p>
        <strong>{pair ? "Response" : guide.relations[item.name]}</strong> · {pair?.[1] ?? item.note}
      </p>
      <p>
        <strong>Open question</strong> · {pair?.[2] ?? questions[partner?.id ?? branch.id]}
      </p>
      <div>
        {readings.map((id) => {
          if (!id) return null;
          const work = id === "hegel" ? hegel : historyByBranch.get(id)!.work;
          const analogy = id === "idealism" && readings.includes("causation");
          const href = analogy
            ? "https://www.gutenberg.org/files/4280/4280-h/4280-h.htm#:~:text=B.%20SECOND%20ANALOGY"
            : workUrl(work);
          return (
            <div key={id}>
              <a href={href}>
                {work[4] ? "Read" : "WorldCat"} · {work[2]},{" "}
                <cite>
                  {work[3]}
                  {analogy && " · Second Analogy"}
                </cite>{" "}
                <ArrowUpRight />
              </a>
              <AmazonLink href={amazonWorkUrl(id)} title={work[3]} />
            </div>
          );
        })}
        {readings.some((id) => id && amazonWorkUrl(id)) && <small>{amazonDisclosure}</small>}
      </div>
      {pair && (
        <details>
          <summary>Diagram note</summary>
          <p>{item.note}</p>
        </details>
      )}
      <button
        type="button"
        className="return-river"
        onClick={() => {
          const target = document.querySelector<HTMLButtonElement>('.chart button[aria-pressed="true"]');
          target?.focus({ preventScroll: true });
          target?.closest(".chart")?.scrollIntoView({ block: "center" });
        }}
      >
        Back to diagram
      </button>
    </section>
  );
}

export function Diagram({
  branch,
  selected: selection,
  journey,
  current,
}: {
  branch: Branch;
  selected: Current;
  journey?: string;
  current?: string;
}) {
  const guide = developments[branch.id];
  const labels = bankLabels(branch.id);
  const resetKey = `${selection.name}:${current ?? ""}`;
  const [stepState, setStepState] = useState({ key: resetKey, value: -1 });
  const step = stepState.key === resetKey ? stepState.value : -1;
  const setStep = (value: number) => setStepState({ key: resetKey, value });
  const readingStep = guide.steps[step];
  const selected = readingStep ? branch : selection;
  const saves = useBranchSaves();
  const hash = saveHash(branch, selected);
  const saved = saves.items.some((item) => item.hash === hash);
  const title = selected === branch ? branch.name : `${selected.name} · ${branch.name}`;
  const direct = thinkersFor(selected);
  const ids = direct ?? branch.thinkers!;
  const person = byId(ids[0]);
  const [work, question] = passages[hash] ?? reading[person.id];
  const details = useRef<HTMLElement>(null);
  const revealed = readingStep && new Set(guide.steps.slice(0, step + 1).flatMap((s) => s.slice(2)));
  const visible = (item: Current) => !revealed || revealed.has(item.name);
  const active = (item: Current) => (readingStep ? readingStep.includes(item.name, 2) : item === selected);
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
    return (
      <div className={incoming ? "sources" : "offshoots"} role="group" aria-label={label}>
        <span className="bank-label kicker" aria-hidden="true">
          {label}
        </span>
        <River items={items} incoming={incoming} guide={guide} visible={visible} active={active} inspect={inspect} />
        {items.map((item) => (
          <button
            type="button"
            key={item.name}
            aria-pressed={!readingStep && selected === item}
            style={tint(guide, item)}
            data-lit={!!readingStep && active(item)}
            data-unrevealed={!visible(item)}
            onClick={() => inspect(item)}
          >
            <span>{item.name}</span>
            <small className="relation">{guide.relations[item.name]}</small>
          </button>
        ))}
      </div>
    );
  }
  return (
    <>
      <div ref={start}>
        <Walkthrough guide={guide} step={step} move={move} />
      </div>
      <div className="chart" data-kind={guide.kind} data-guided={!!readingStep}>
        {bank(branch.sources, labels[0])}
        <button
          type="button"
          className={branch.name.split(" ").some((word) => word.length > 10) ? "centre compact" : "centre"}
          aria-pressed={selected === branch}
          data-focus-step={readingStep?.length === 2}
          onClick={() => inspect(branch)}
        >
          <GitBranch aria-hidden="true" />
          {branch.name}
          <small>{branch.theme}</small>
        </button>
        {bank(branch.offshoots, labels[1])}
      </div>
      <p className="river-hint">Select a river or its label to explore the connection.</p>
      <Context key={current} branch={branch} current={current} />
      <article id="branch-details" tabIndex={-1} ref={details} aria-live="polite">
        <div>
          <div className="kicker">
            {selected === branch ? guide.kind : `${guide.relations[selected.name]} · ${branch.name}`}
          </div>
          <h2>{selected.name}</h2>
          {selected !== branch && selected.theme && <small>{selected.theme}</small>}
          <button
            type="button"
            className="save-current"
            aria-pressed={saved}
            onClick={() => saves.toggle({ hash, title })}
          >
            {saved ? (
              <>
                <Check />
                Saved
              </>
            ) : (
              <>
                <Bookmark />
                Save to Library
              </>
            )}
          </button>
          {saves.temporary && <small role="status">Storage unavailable. Saved for this visit only.</small>}
          {next && (
            <a
              className="follow"
              href={branchPath(next.id)}
              onClick={(e) =>
                navigateBranch(e, branchPath(next.id), () => document.querySelector(".traditions")?.scrollIntoView())
              }
            >
              Explore this branch <ArrowRight />
            </a>
          )}
        </div>
        <div>
          {selected === branch ? <p>{selected.note}</p> : <Exchange branch={branch} item={selected} />}
          {!direct && (
            <small>
              For context · {branch.name}, {branch.theme}
            </small>
          )}
          <div className="people">
            {ids.map((id) => {
              const { name, date } = byId(id);
              return (
                <a key={id} href={thinkerPath(name)}>
                  <img src={`/portraits/${id}.webp`} alt="" />
                  <span>
                    {name}
                    <small aria-hidden="true">{date}</small>
                  </span>
                </a>
              );
            })}
          </div>
          <section className="changes">
            <h3>What changed{selected !== branch && ` in ${branch.name}`}?</h3>
            <dl>
              {Object.entries(guide.changes).map(([label, text]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{text}</dd>
                </div>
              ))}
            </dl>
          </section>
          <details className="read-guide" key={hash}>
            <summary>
              <BookOpen />
              Reading guide{!passages[hash] && ` · ${person.name}`}
            </summary>
            <p>{work}</p>
            <p>{question}</p>
          </details>
        </div>
      </article>
      <nav className="related-questions" aria-label="Related branches">
        {relatedBranches(branch).map((b) => (
          <a
            key={b.id}
            href={branchPath(b.id)}
            onClick={(e) =>
              navigateBranch(e, branchPath(b.id), () => document.querySelector(".traditions")?.scrollIntoView())
            }
          >
            <span>
              {b.name} <ArrowRight />
            </span>
            {questions[b.id]}
          </a>
        ))}
      </nav>
      <footer>
        <BookOpen /> Further reading{" "}
        <a href={source[1]}>
          {source[0] === person.name ? `Read about ${source[0]}` : source[0]} <ArrowUpRight />
        </a>
      </footer>
    </>
  );
}
