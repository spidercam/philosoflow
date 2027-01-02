import { useMemo, useState } from "react";
import { Portrait } from "./common";
import { byId, type Person, people } from "./data";
import { flows } from "./flows";
import { connectionsFor } from "./graph";
import { ArrowLeftRight, ArrowRight, Search } from "./icons";
import type { useReader } from "./library";
import { relation } from "./map-layout";
import { reading } from "./reading";
import { normalizeText } from "./slugs";

type Reader = ReturnType<typeof useReader>;
type Open = (p: Person) => void;
const sorted = [...people].sort((a, b) => a.name.localeCompare(b.name));
function ConnectionPath({ from, to, open, historical }: { from: number; to: number; open: Open; historical: boolean }) {
  const { path, reverse } = useMemo(() => {
    const path = connectionsFor.shortestPath(from, to, historical ? "historical" : "all");
    const reverse = historical && !path.length && connectionsFor.shortestPath(to, from, "historical").length > 0;
    return { path, reverse };
  }, [from, to, historical]);
  if (historical && !path.length)
    return (
      <p role="status">
        The atlas has no historical path from {byId(from).name} to {byId(to).name}.{" "}
        {reverse
          ? "Swap thinkers to follow the arrows in the other direction."
          : "Turn off the filter to include shared ideas and follow arrows in either direction."}
      </p>
    );
  if (!path.length) return <p>No connection between these thinkers is recorded in the atlas yet.</p>;
  if (path.length === 1) {
    const [, , , note, comparison] = path[0];
    return (
      <div className="inset">
        <h2>{comparison ? "Shared ideas" : "Historical connection"}</h2>
        <p>{note}</p>
      </div>
    );
  }
  let current = from;
  return (
    <details className="guide connection-path" key={from + "-" + to}>
      <summary>Trace the connection · {path.length} links</summary>
      <ol>
        {path.map(([a, b, , note, comparison]) => {
          const previous = current;
          current = a === previous ? b : a;
          const next = byId(current);
          return (
            <li key={current}>
              <small>{relation(a, b, comparison)}</small>
              <strong>
                {byId(previous).name} {comparison ? "·" : a === previous ? "→" : "←"} {next.name}
              </strong>
              <p>{note}</p>
              {current !== to && (
                <button type="button" onClick={() => open(next)}>
                  Read about {next.name} <ArrowRight />
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </details>
  );
}
function SharedLineage({ from, to, open }: { from: number; to: number; open: Open }) {
  const { ancestors, descendants } = useMemo(
    () => ({
      ancestors: connectionsFor.sharedLineage(from, to, "ancestors"),
      descendants: connectionsFor.sharedLineage(from, to, "descendants"),
    }),
    [from, to],
  );
  if (!ancestors.length && !descendants.length) return null;
  const summary =
    ancestors.length && descendants.length
      ? `Shared lineage · ${ancestors.length} ${ancestors.length === 1 ? "influence" : "influences"}, ${descendants.length} ${descendants.length === 1 ? "heir" : "heirs"}`
      : ancestors.length
        ? `Shared influences · ${ancestors.length}`
        : `Shared legacy · ${descendants.length}`;
  const list = (title: string, ids: number[]) =>
    ids.length ? (
      <>
        <p className="lineage-heading">
          <strong>{title}</strong>
        </p>
        <div className="lineage-list">
          {ids.slice(0, 8).map((id) => {
            const p = byId(id);
            return (
              <button type="button" key={id} className="box" onClick={() => open(p)}>
                {p.name} <ArrowRight />
              </button>
            );
          })}
        </div>
      </>
    ) : null;
  return (
    <details className="guide shared-lineage" key={`lineage-${from}-${to}`}>
      <summary>{summary}</summary>
      {list("Common historical influences", ancestors)}
      {list("Thinkers influenced by both", descendants)}
    </details>
  );
}
// Each entry compares a specific question. Sharing a flow alone cannot establish agreement.
const features: [number, number, string, string, string][] = [
  [
    6,
    7,
    "What gives a thing its form?",
    "Plato and Aristotle both appeal to form to explain what makes something the kind of thing it is.",
    "Plato allows a Form to exist apart from its examples. Aristotle locates the form of a living thing in the organization of that particular body.",
  ],
  [
    104,
    306,
    "Do we need anger?",
    "Seneca and Plutarch both think we can train our responses to an insult.",
    "Seneca thinks reason can correct a wrong without anger. Plutarch sees a place for anger when reason sets its purpose and limits.",
  ],
  [
    304,
    105,
    "How do we learn to live well?",
    "Musonius and Epictetus both expect students to practice philosophy in everyday decisions.",
    "Musonius asks who gets the training and argues for teaching daughters alongside sons. Epictetus asks how a student can test a first impression before acting on it.",
  ],
  [
    305,
    106,
    "What do we owe strangers?",
    "Hierocles and Marcus Aurelius see other people as members of a community grounded in shared reason.",
    "Hierocles starts with family affection and extends it outward. Marcus starts with shared human nature to explain why he must cooperate even with people who irritate him.",
  ],
  [
    104,
    105,
    "What can we call our own?",
    "Both Stoics see a loss of freedom when we let other people dictate what matters.",
    "Seneca asks us to reclaim time spent meeting other people’s demands. Epictetus draws a narrower boundary around our judgments and choices, even when our time belongs to someone else.",
  ],
  [
    8,
    301,
    "When does worship ring hollow?",
    "Amos and Hosea both question the value of sacrifice when conduct contradicts a public profession of faith.",
    "Amos points to the treatment of poor people in court. Hosea asks whether loyalty survives beyond the moment of worship.",
  ],
  [
    12,
    302,
    "Who judges the king?",
    "Both stories use an imagined loss to bring a hidden truth to light.",
    "Solomon devises a test to judge a dispute between others. Nathan gets the king to deliver a verdict against himself.",
  ],
  [
    300,
    10,
    "Can a warning save a city?",
    "Both Micah and Jeremiah risk hostility by warning Jerusalem that its sacred status offers no guarantee of safety.",
    "Micah names the officials who profit from injustice. In Jeremiah 26, the dispute turns to whether a prophet who speaks that way deserves death.",
  ],
  [
    303,
    10,
    "What makes a law effective?",
    "Both accounts treat a community’s response to instruction as decisive.",
    "Huldah interprets a written scroll for a king. Jeremiah 31 imagines a future in which everyone carries the law within.",
  ],
  [
    58,
    59,
    "Are we born good?",
    "Mencius and Xunzi both insist that a good character takes sustained cultivation.",
    "Mencius sees the beginnings of virtue in spontaneous concern. Xunzi thinks untrained desires lead to conflict and looks to teachers and ritual to reshape them.",
  ],
  [
    20,
    24,
    "What makes a life good?",
    "Zeno and Epicurus both challenge the idea that a good life depends on accumulating wealth.",
    "Zeno holds that virtue alone suffices for happiness. Epicurus measures a good life by pleasure, understood at its limit as freedom from pain and disturbance.",
  ],
  [
    34,
    36,
    "How many substances exist?",
    "Spinoza and Leibniz both look beneath the objects we see for a deeper account of reality.",
    "Spinoza recognizes just one substance, which he calls God or Nature. Leibniz describes a world of countless simple substances called monads.",
  ],
];
export default function Comparison({ reader: r, open }: { reader: Reader; open: Open }) {
  const [query, setQuery] = useState("");
  const [historical, setHistorical] = useState(false);
  const pair = r.pair.map(byId);
  const qNorm = normalizeText(query.trim());

  const selected = features.findIndex(([a, b]) => r.pair.includes(a) && r.pair.includes(b));
  const feature = features[selected];
  const shared = flows.filter((f) => pair.every((p) => f.steps.some(([id]) => id === p.id)));
  const matchesQuery = (p: Person) =>
    !qNorm || normalizeText(`${p.name} ${p.school} ${p.tradition} ${p.aliases}`).includes(qNorm);
  return (
    <>
      <select
        className="comparison-topics"
        aria-label="Featured comparisons"
        value={selected}
        onChange={(e) => {
          setQuery("");
          setHistorical(false);
          const [a, b] = features[+e.target.value];
          r.pairWith([a, b]);
        }}
      >
        <option disabled value={-1}>
          Explore a featured comparison…
        </option>
        {features.map(([a, b, question], i) => (
          <option key={a + "-" + b} value={i}>
            {question} · {byId(a).name} &amp; {byId(b).name}
          </option>
        ))}
      </select>
      <div className="compare-bar">
        <label className="compare-search">
          <Search aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter thinkers by name or school…"
            aria-label="Filter thinkers to compare"
          />
        </label>
        <button
          type="button"
          className="box swap-btn"
          aria-label="Swap thinkers"
          onClick={() => r.pairWith([r.pair[1], r.pair[0]])}
        >
          <ArrowLeftRight />
          Swap
        </button>
      </div>
      <div className="duo">
        {pair.map((p, i) => {
          const options = sorted.filter((q) => q.id === p.id || matchesQuery(q));
          return (
            <div key={i}>
              <Portrait p={p} eager />
              <select
                aria-label={i ? "Second thinker" : "First thinker"}
                value={p.id}
                onChange={(e) => r.pairWith(r.pair.map((v, k) => (i === k ? +e.target.value : v)))}
              >
                {options.map((q) => (
                  <option key={q.id} disabled={q.id === r.pair[1 - i]} value={q.id}>
                    {q.name}
                  </option>
                ))}
              </select>
              <small>
                {p.date} · {p.school}
              </small>
            </div>
          );
        })}
      </div>
      {feature && (
        <section className="inset" aria-live="polite">
          <h2>{feature[2]}</h2>
          <p>
            <strong>Where they agree</strong> · {feature[3]}
          </p>
          <p>
            <strong>Where they differ</strong> · {feature[4]}
          </p>
        </section>
      )}
      <label className="path-filter">
        <input type="checkbox" checked={historical} onChange={(e) => setHistorical(e.target.checked)} />
        Follow historical arrows only
      </label>
      <ConnectionPath from={r.pair[0]} to={r.pair[1]} open={open} historical={historical} />
      <SharedLineage from={r.pair[0]} to={r.pair[1]} open={open} />
      {shared.map((f) => (
        <div key={f.theme}>
          <h2>{f.question}</h2>
          <div className="duo">
            {pair.map((p) => {
              const [, label, body] = f.steps.find(([id]) => id === p.id)!;
              return (
                <div key={p.id}>
                  <strong>{label}</strong>
                  <p>{body}</p>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <h2>What problem does each address?</h2>
      <div className="duo">
        {pair.map((p) => (
          <div key={p.id}>
            <strong>{p.name}</strong>
            <p>{p.summary}</p>
          </div>
        ))}
      </div>
      <h2>Test each position</h2>
      <div className="duo">
        {pair.map((p) => (
          <div key={p.id}>
            <p>{reading[p.id][1]}</p>
            <a href={p.url} target="_blank" rel="noreferrer">
              {reading[p.id][0]} · Further reading
            </a>
            <button type="button" onClick={() => open(p)}>
              Read profile <ArrowRight />
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
