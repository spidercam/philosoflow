import { type MouseEvent, useRef, useState } from "react";
import { contrasts, trails } from "./branch-journeys";
import { categories } from "./categories";
import { byId } from "./data";
import { bankLabels } from "./developments";
import { ArrowLeft, ArrowRight, Columns2, Waypoints, X } from "./icons";
import { branchPath, branchUrl } from "./slugs";
import { branches, branchPathBetween } from "./traditions";

type Branch = (typeof branches)[number];
type Navigate = (event: MouseEvent<HTMLAnchorElement>, url: string, after?: () => void) => void;
const alphabetical = [...branches].sort((a, b) => a.name.localeCompare(b.name, "en"));
const lookup = (id: string) => branches.find((b) => b.id === id)!;

function bridge(a: Branch, b: Branch) {
  const contrast = contrasts.find(([x, y]) => (a.id === x && b.id === y) || (a.id === y && b.id === x));
  if (contrast) return contrast[2];
  for (const trail of trails) {
    const i = trail.steps.indexOf(a.id);
    const j = trail.steps.indexOf(b.id);
    if (i >= 0 && j >= 0 && Math.abs(i - j) === 1) return trail.bridges[Math.min(i, j)];
  }
  for (const [from, to] of [
    [a, b],
    [b, a],
  ]) {
    const link = [...from.offshoots, ...from.sources].find((item) => item.name === to.name);
    if (link) return link.note;
  }
}

function Comparison({ branch, close, navigate }: { branch: Branch; close: () => void; navigate: Navigate }) {
  const suggested =
    !trails.some((t) => t.steps.includes(branch.id)) && contrasts.find(([x, y]) => x === branch.id || y === branch.id);
  const partner = suggested
    ? lookup(suggested[0] === branch.id ? suggested[1] : suggested[0])
    : (branches.find((b) => b !== branch && bridge(branch, b)) ??
      branches.find((b) => b !== branch && b.category === branch.category)!);
  const [pair, setPair] = useState([branch, partner]);
  const [a, b] = pair;
  const shared = a.thinkers!.filter((id) => b.thinkers!.includes(id)).map((id) => byId(id).name);
  const common = [...a.sources, ...a.offshoots].filter((item) =>
    [...b.sources, ...b.offshoots].some((other) => other.name === item.name),
  );
  const connection = bridge(a, b);
  const path = connection ? [] : branchPathBetween(a, b);
  return (
    <>
      <div className="pair">
        {pair.map((item, i) => (
          <div key={i}>
            <select
              aria-label={i ? "Second branch" : "First branch"}
              value={item.id}
              onChange={(e) => setPair(pair.map((v, k) => (k === i ? lookup(e.target.value) : v)))}
            >
              {alphabetical.map((option) => (
                <option key={option.id} value={option.id} disabled={option === pair[1 - i]}>
                  {option.name}
                </option>
              ))}
            </select>
            <small>
              {item.category} · {item.theme}
            </small>
          </div>
        ))}
      </div>
      <section className="contrast" aria-live="polite">
        <div className="kicker">{connection ? "The connection" : "Questions to compare"}</div>
        {connection ? (
          <p>{connection}</p>
        ) : (
          [...new Set(pair.map((item) => item.category))].map((category) => (
            <p key={category}>{categories.find((f) => f.theme === category)?.question}</p>
          ))
        )}
        {!!shared.length && <p>Shared thinkers · {shared.join(", ")}</p>}
        {common.map((item) => (
          <p key={item.name}>Shared current · {item.name}</p>
        ))}
        {path.length > 1 && (
          <details className="branch-path" key={`${a.id}-${b.id}`}>
            <summary>Trace the connection · {path.length} links</summary>
            <ol>
              {path.map(([from, to, isContrast]) => {
                const note = bridge(from, to);
                return (
                  <li key={`${from.id}-${to.id}`}>
                    <strong>
                      {from.name} {isContrast ? "·" : "→"} {to.name}
                    </strong>
                    {note && <p>{note}</p>}
                    {to !== b && (
                      <a href={branchPath(to.id)} onClick={(e) => navigate(e, branchPath(to.id), close)}>
                        Explore {to.name} <ArrowRight />
                      </a>
                    )}
                  </li>
                );
              })}
            </ol>
          </details>
        )}
      </section>
      <div className="pair">
        {pair.map((item) => (
          <div key={item.id}>
            <div className="kicker">{item.name}</div>
            <p>{item.note}</p>
            <small>{bankLabels(item.id)[0]}</small>
            <p>{item.sources.map((s) => s.name).join(" · ")}</p>
            <small>{bankLabels(item.id)[1]}</small>
            <p>{item.offshoots.map((s) => s.name).join(" · ")}</p>
            <a href={branchPath(item.id)} onClick={(e) => navigate(e, branchPath(item.id), close)}>
              Explore {item.name} <ArrowRight />
            </a>
          </div>
        ))}
      </div>
    </>
  );
}

export function StudyTools({ branch, navigate }: { branch?: Branch; navigate: Navigate }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState("");
  function open(title: string) {
    setMode(title);
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
  }
  function close() {
    dialog.current?.close();
  }
  return (
    <>
      {branch && (
        <button type="button" onClick={() => open("Compare branches")} aria-haspopup="dialog">
          <Columns2 />
          Compare
        </button>
      )}
      <button type="button" onClick={() => open("Guided journeys")} aria-haspopup="dialog">
        <Waypoints />
        Journeys
      </button>
      <dialog
        className="study"
        ref={dialog}
        aria-labelledby="study-title"
        onClose={() => setMode("")}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="study-body">
          <div className="index-heading">
            <h2 id="study-title">{mode}</h2>
            <button type="button" aria-label="Close" onClick={close}>
              <X />
            </button>
          </div>
          {branch && mode === "Compare branches" && <Comparison branch={branch} close={close} navigate={navigate} />}
          {mode === "Guided journeys" && (
            <div className="index-results">
              {trails.map((t) => {
                const href = branchUrl(t.steps[0], undefined, t.id);
                return (
                  <a key={t.id} href={href} onClick={(e) => navigate(e, href, close)}>
                    <span>
                      {t.question}
                      <small>{t.steps.map((id) => lookup(id).name).join(" → ")}</small>
                    </span>
                    <ArrowRight />
                  </a>
                );
              })}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}

export function Trail({
  trail,
  branch,
  navigate,
}: {
  trail: (typeof trails)[number];
  branch: Branch;
  navigate: Navigate;
}) {
  const index = trail.steps.indexOf(branch.id);
  const step = (i: number) => branchUrl(trail.steps[i], undefined, trail.id);
  const finishHref = branchPath(branch.id);
  return (
    <section className="trail" aria-live="polite">
      <div className="kicker">
        Step {index + 1} of {trail.steps.length}
      </div>
      <h2>{trail.question}</h2>
      <p>
        {index
          ? trail.bridges[index - 1]
          : "Start with " + branch.name + ". Follow the diagram, then continue to " + lookup(trail.steps[1]).name + "."}
      </p>
      {index === trail.steps.length - 1 && (
        <p>
          <strong>Reflect</strong> · {trail.reflect}
        </p>
      )}
      <nav aria-label="Journey steps">
        {index > 0 && (
          <a href={step(index - 1)} onClick={(e) => navigate(e, step(index - 1))}>
            <ArrowLeft />
            Previous
          </a>
        )}
        <a href={finishHref} onClick={(e) => navigate(e, finishHref)}>
          {index === trail.steps.length - 1 ? "Finish journey" : "Leave journey"}
        </a>
        {index < trail.steps.length - 1 && (
          <a href={step(index + 1)} onClick={(e) => navigate(e, step(index + 1))}>
            Next · {lookup(trail.steps[index + 1]).name}
            <ArrowRight />
          </a>
        )}
      </nav>
    </section>
  );
}
