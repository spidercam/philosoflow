import { useLayoutEffect, useRef } from "react";
import { navClick, Portrait } from "./common";
import { byId, type Person } from "./data";
import { flows } from "./flows";
import { connectionsFor } from "./graph";
import { ArrowRight, Eye, HeartHandshake, Orbit, Scale, Waypoints } from "./icons";
import { flowPath, thinkerPath } from "./slugs";

const icons = [Orbit, Eye, HeartHandshake, Scale, Waypoints];
const era = (who: Person) => who.era;

export function Timeline({
  explore,
  category,
  focus,
  choose,
  open,
}: {
  explore: () => void;
  category: number;
  focus?: number;
  choose: (i: number) => void;
  open: (p: Person) => void;
}) {
  const flow = flows[category];
  const stepIndex = new Map(flow.steps.map(([id], i) => [id, i]));
  const eras = [...new Set(flow.steps.map(([id]) => era(byId(id))))];
  function jump(id: number) {
    const el = list.current!;
    const node = el.querySelector<HTMLElement>(`[data-id="${id}"]`);
    if (node) {
      el.scrollTop = node.offsetTop - 12;
      node.querySelector<HTMLElement>("a, button")?.focus({
        preventScroll: true,
      });
    }
  }
  const list = useRef<HTMLElement>(null);
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll to focused thinker when flow category or focus target changes
  useLayoutEffect(() => {
    const el = list.current!;
    const node = el.querySelector<HTMLElement>('[data-focus="true"]');
    el.scrollTop = node ? node.offsetTop - 24 : 0;
  }, [category, focus]);
  const nextIdx = (category + 1) % flows.length;
  return (
    <div className="timeline">
      <aside>
        <h2>Branches of philosophy</h2>
        <div className="subjects">
          {flows.map(({ theme, title }, i) => {
            const Icon = icons[i];
            return (
              <a
                key={title}
                href={flowPath(theme)}
                aria-label={title + " · " + theme}
                aria-current={category === i ? "page" : undefined}
                onClick={(e) =>
                  navClick(e, () => {
                    choose(i);
                    list.current?.scrollTo(0, 0);
                  })
                }
              >
                <Icon />
                <span>
                  {theme}
                  <small>{title}</small>
                </span>
              </a>
            );
          })}
        </div>
      </aside>
      <article ref={list} className="stream" aria-label={flow.title}>
        <div className="intro">
          <span>{flow.title}</span>
          <h1>{flow.question}</h1>
          <p>Follow the question through time. Select a thinker to see influences and related ideas.</p>
          <button type="button" className="box journey-entry" onClick={explore}>
            Guided journeys <ArrowRight />
          </button>
          <div className="eras">
            {eras.map((e) => (
              <button type="button" key={e} onClick={() => jump(flow.steps.find(([id]) => era(byId(id)) === e)![0])}>
                {e}
              </button>
            ))}
          </div>
        </div>
        <ol>
          {flow.steps.map(([id, concept, description], i) => {
            const p = byId(id);
            const prev = i ? byId(flow.steps[i - 1][0]) : undefined;

            return (
              <li key={id} data-id={id} data-focus={focus === id}>
                {(!prev || era(prev) !== era(p)) && <h2>{era(p)}</h2>}
                <a className="step-link" href={thinkerPath(p.name)} onClick={(e) => navClick(e, () => open(p))}>
                  <Portrait p={p} />
                  <span className="passage">
                    <span className="who">
                      {p.name}
                      <small>{p.date}</small>
                    </span>
                    <strong>{concept}</strong>
                    <span>{description}</span>
                  </span>
                  <ArrowRight />
                </a>
                <div className="responses">
                  {connectionsFor(id)
                    .filter(([a, b, , , d]) => a === id && !d && (stepIndex.get(b) ?? -1) > i)
                    .map(([, b, , note]) => (
                      <button type="button" key={b} title={note} onClick={() => jump(b)}>
                        Follow to {byId(b).name}
                        <ArrowRight />
                      </button>
                    ))}
                </div>
              </li>
            );
          })}
        </ol>
        <a
          className="box next-flow"
          href={flowPath(flows[nextIdx].theme)}
          onClick={(e) => navClick(e, () => choose(nextIdx))}
        >
          Next · {flows[nextIdx].title}
          <ArrowRight />
        </a>
      </article>
    </div>
  );
}
