import { type MouseEvent, useCallback, useEffect, useState } from "react";
import { amazonDisclosure, amazonWorkUrl } from "./amazon";
import { AmazonLink } from "./amazon-link";
import { debatesFor, workUrl } from "./branch-history";
import { exchanges } from "./exchanges";
import { concepts, conceptUrl, hegel, type Route, routes, timelines } from "./genealogies";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "./icons";
import { branchPath, branchUrl } from "./slugs";
import { branches } from "./traditions";

export function GenealogyPlayer({
  route,
  index,
  jump,
  navigate,
}: {
  route: Route;
  index: number;
  jump: (url: string) => void;
  navigate: (event: MouseEvent<HTMLAnchorElement>, url: string) => void;
}) {
  const [playing, play] = useState(false);
  const [delay, setDelay] = useState(12000);
  const { work, title, text } = route.stops[index];
  const [id, date, author, book, edition] = work;
  const branch = branches.find((b) => b.id === id)!;
  const last = index === route.stops.length - 1;
  const otherRoutes = routes.filter((r) => r !== route && r.stops.some((s) => s.work === work));
  const debates = debatesFor(id);
  const workId = work === hegel ? "hegel" : id;
  const amazon = amazonWorkUrl(workId);
  const connections = Object.entries(exchanges).flatMap(([key, pair]) => {
    if (!pair?.[4]) return [];
    const other = pair[3] === workId ? pair[4] : pair[4] === workId ? pair[3] : undefined;
    const neighbour = route.stops.find((s) => (s.work === hegel ? "hegel" : s.work[0]) === other);
    if (!neighbour) return [];
    const [branchId, current] = key.split("/");
    return [{ href: branchUrl(branchId, current), author: neighbour.work[2] }];
  });

  const seek = useCallback(
    (next: number) => {
      // A run is one history entry. Back returns to the route the reader came from.
      history.replaceState(null, "", conceptUrl(route, next));
      window.dispatchEvent(new Event("branch:nav"));
    },
    [route],
  );
  useEffect(() => {
    if (!playing) return;
    if (last) {
      play(false);
      return;
    }
    const timer = window.setTimeout(() => {
      if (document.querySelector("dialog[open]")) play(false);
      else seek(index + 1);
    }, delay);
    const pause = () => play(false);
    document.addEventListener("visibilitychange", pause);
    window.addEventListener("popstate", pause);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", pause);
      window.removeEventListener("popstate", pause);
    };
  }, [playing, index, delay, last, seek]);

  function link(url: string, label: string) {
    return (
      <a key={url} href={url} onClick={(event) => navigate(event, url)}>
        {label} <ArrowRight />
      </a>
    );
  }

  return (
    <section className="genealogy" aria-label="Idea genealogies">
      <div className="gene-picker">
        <label className="kicker" htmlFor="gene-route">
          Idea genealogies
        </label>
        <select
          id="gene-route"
          value={route.id}
          onChange={(event) => {
            const next = routes.find((r) => r.id === event.target.value)!;
            jump(conceptUrl(next));
          }}
        >
          {[concepts, timelines].map((group, i) => (
            <optgroup key={i} label={i ? "Reading timelines" : "Concepts"}>
              {group.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>
      <h2>{route.question}</h2>
      <p className="gene-note">
        Compare readings in historical order. The sequence does not establish direct influence.
      </p>
      <nav className="gene-line" aria-label="Historical stops">
        {route.stops.map((s, i) => (
          <button
            type="button"
            key={s.work[0]}
            aria-current={index === i ? "step" : undefined}
            className={i <= index ? "reached" : ""}
            onClick={() => {
              play(false);
              seek(i);
            }}
          >
            <span>{s.work[1]}</span>
            <i aria-hidden="true" />
            <b>{s.work[2]}</b>
          </button>
        ))}
      </nav>
      <div className="gene-controls">
        <button
          type="button"
          disabled={!index}
          onClick={() => {
            play(false);
            seek(index - 1);
          }}
          aria-label="Previous stop"
        >
          <ArrowLeft />
        </button>
        <button
          type="button"
          className="play"
          onClick={() => {
            if (last) seek(0);
            play(!playing);
          }}
        >
          {last ? "Replay" : playing ? "Pause" : "Play"}
        </button>
        <button
          type="button"
          disabled={last}
          onClick={() => {
            play(false);
            seek(index + 1);
          }}
          aria-label="Next stop"
        >
          <ArrowRight />
        </button>
        <select value={delay} aria-label="Time per stop" onChange={(e) => setDelay(Number(e.target.value))}>
          {[6, 12, 20].map((n) => (
            <option key={n} value={n * 1000}>
              {n} sec
            </option>
          ))}
        </select>
      </div>
      <div className="gene-stop" aria-live="polite" aria-atomic="true">
        <div key={id}>
          <div className="kicker">
            {index + 1} of {route.stops.length} · {date} · {author}
          </div>
          <h3>{title}</h3>
          <p>{text}</p>
          <a href={workUrl(work)}>
            {edition ? "Read" : "Find in WorldCat"} · <cite>{book}</cite> <ArrowUpRight />
          </a>
          <AmazonLink href={amazon} title={book} />
          {link(branchPath(id), "Explore " + branch.name)}
          {amazon && <small>{amazonDisclosure}</small>}
        </div>
      </div>
      {(otherRoutes.length > 0 || debates.length > 0 || connections.length > 0) && (
        <nav className="gene-options" aria-label="Alternative paths">
          <span className="kicker">From this stop</span>
          {otherRoutes.map((r) =>
            link(
              conceptUrl(
                r,
                r.stops.findIndex((s) => s.work === work),
              ),
              r.name,
            ),
          )}
          {connections.map((c) => link(c.href, "Connection · " + c.author))}
          {debates.map((d) => link(branchUrl(id, "debate-" + d.other), "Debate · " + d.question))}
        </nav>
      )}
    </section>
  );
}
