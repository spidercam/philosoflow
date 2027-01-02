import Chart from "lucide-react/icons/chart-no-axes-column";
import Bulb from "lucide-react/icons/lightbulb";
import { useCallback, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { byId } from "./data";
import { ArrowRight, Check, CircleHelp, X } from "./icons";
import { SiteHeader } from "./site-header";
import { thinkerPath } from "./slugs";
import { localDay, puzzle } from "./symposium";
import "@fontsource-variable/source-sans-3/index.css";
import "@fontsource/eb-garamond/latin-500.css";
import "@fontsource/eb-garamond/latin-400-italic.css";
import "./daily.css";

type Progress = { index: number; hint: boolean; picks: number[]; points: number[] };
type History = Record<number, Progress>;
const key = "philosoflow.symposium.v1";

function isValidProgress(value: unknown): value is Progress {
  if (!value || typeof value !== "object") return false;
  const entry = value as Record<string, unknown>;
  return (
    typeof entry.index === "number" &&
    Number.isInteger(entry.index) &&
    entry.index >= 0 &&
    typeof entry.hint === "boolean" &&
    Array.isArray(entry.picks) &&
    entry.picks.every((n) => typeof n === "number" && Number.isFinite(n)) &&
    Array.isArray(entry.points) &&
    entry.points.every((n) => typeof n === "number" && Number.isFinite(n))
  );
}

function read(): History {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(key) || "{}");
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const valid: History = {};
    for (const [dayKey, entry] of Object.entries(parsed)) {
      const dayNum = Number(dayKey);
      if (Number.isInteger(dayNum) && isValidProgress(entry)) {
        valid[dayNum] = entry;
      }
    }
    return valid;
  } catch {
    return {};
  }
}

const total = (game: Progress) => game.points.reduce((a, b) => a + b, 0);

function Game({ day }: { day: number }) {
  const [history, setHistory] = useState(read);
  const [temporary, setTemporary] = useState(false);
  const [help, setHelp] = useState(true);
  const [share, setShare] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const rounds = puzzle(day);
  const game = history[day] ?? { index: 0, hint: false, picks: [], points: [] };
  const { index, hint, picks, points } = game;
  const finished = index === rounds.length;
  const answered = picks.length > index;
  const round = rounds[Math.min(index, rounds.length - 1)];
  const person = byId(round.answer);
  const score = total(game);
  const days = Object.values(history).filter((entry) => entry.points.length === rounds.length);
  let streak = 0;
  const latest = points.length === rounds.length ? day : day - 1;
  while (history[latest - streak]?.points.length === rounds.length) streak++;
  const date = new Date(day * 86400000).toLocaleDateString("en-US", {
    timeZone: "UTC",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const save = useCallback(
    (update: Partial<Progress>) => {
      const updated = { ...history, [day]: { ...game, ...update } };
      setHistory(updated);
      try {
        localStorage.setItem(key, JSON.stringify(updated));
      } catch {
        setTemporary(true);
      }
    },
    [day, game, history],
  );
  const pick = useCallback(
    (id: number) => {
      if (answered || finished || (hint && id === round.hidden)) return;
      const earned = id === round.answer ? (hint ? 1 : 2) : 0;
      save({ picks: [...picks, id], points: [...points, earned] });
      requestAnimationFrame(() => {
        next.current?.focus({ preventScroll: true });
        next.current?.scrollIntoView({ block: "nearest" });
      });
    },
    [answered, finished, hint, picks, points, round.answer, round.hidden, save],
  );
  useEffect(() => {
    if (finished || answered) return;
    function choose(event: KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.repeat || dialog.current?.open) return;
      const letter = ["a", "b", "c"].indexOf(event.key.toLowerCase());
      if (letter >= 0) pick(round.choices[letter]);
    }
    document.addEventListener("keydown", choose);
    return () => document.removeEventListener("keydown", choose);
  }, [finished, answered, pick, round.choices]);

  function advance() {
    save({ index: index + 1, hint: false });
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    });
  }
  function show(instructions: boolean) {
    setHelp(instructions);
    dialog.current?.showModal();
  }
  async function copy() {
    const result = `The Symposium · ${date}\n${points.map((p) => ["⬜", "🟨", "🟩"][p]).join("")} ${score}/10\n${location.origin}/daily/`;
    try {
      await navigator.clipboard.writeText(result);
      setShare("Copied!");
    } catch {
      setShare(result);
    }
  }

  return (
    <>
      <SiteHeader current="daily" />
      <main id="main-content" tabIndex={-1}>
        <div className="date">{date}</div>
        <h1>
          The <i>Symposium</i>
        </h1>
        <div className="daily-tools">
          <button type="button" onClick={() => show(false)}>
            <Chart /> Statistics
          </button>
          <button type="button" onClick={() => show(true)}>
            <CircleHelp /> How to play
          </button>
        </div>
        {temporary && <p role="alert">Storage is unavailable. Progress lasts until you leave this page.</p>}
        {finished ? (
          <section className="results">
            <h2 tabIndex={-1} ref={heading}>
              {score === 10 ? "A perfect symposium!" : "Today’s symposium"}
            </h2>
            <strong className="score">{score} / 10</strong>
            <p>
              {streak} day{streak === 1 ? "" : "s"} in a row · New ideas at local midnight
            </p>
            {rounds.map(({ answer }, i) => (
              <a className="review" key={answer} href={thinkerPath(byId(answer).name)}>
                <img src={`/portraits/${answer}.webp`} alt="" />
                {byId(answer).name}
                <b>+{points[i]}</b>
                <ArrowRight />
              </a>
            ))}
            <button type="button" className="primary" onClick={copy}>
              {share === "Copied!" ? share : "Copy results"}
            </button>
            {share && share !== "Copied!" && <pre>{share}</pre>}
          </section>
        ) : (
          <>
            <p className="intro">Five ideas. Who’s behind each one?</p>
            <div className="status">
              <b>Round {index + 1} / 5</b>
              <div className="track" aria-hidden="true">
                {rounds.map((r, i) => (
                  <span
                    key={r.theme}
                    className={points[i] !== undefined ? "earned-" + points[i] : i === index ? "active" : ""}
                  />
                ))}
              </div>
              <b>{score} / 10 pts</b>
            </div>
            <section key={index} className="table">
              <h2 tabIndex={-1} ref={heading}>
                {round.theme} · Paraphrase
              </h2>
              <p className="idea">{round.clue}</p>
              <div className="choices">
                {round.choices.map((id, i) => {
                  const hidden = hint && id === round.hidden;
                  const correct = answered && id === person.id;
                  const wrong = answered && picks[index] === id && !correct;
                  return (
                    <button
                      type="button"
                      key={id}
                      aria-keyshortcuts={"ABC"[i]}
                      disabled={answered || hidden}
                      onClick={() => pick(id)}
                      className={correct ? "correct" : wrong ? "wrong" : hidden ? "hidden" : ""}
                    >
                      <img src={`/portraits/${id}.webp`} alt="" />
                      <span className="badge" aria-hidden="true">
                        {correct ? <Check /> : wrong || hidden ? <X /> : "ABC"[i]}
                      </span>
                      {byId(id).name}
                    </button>
                  );
                })}
              </div>
              <div aria-live="polite">
                {answered ? (
                  <div className="reveal">
                    <strong>
                      {points[index] ? `Correct! +${points[index]}` : "The answer was"}{" "}
                      <a href={thinkerPath(person.name)}>{person.name}</a>
                    </strong>
                    <p>{person.summary}</p>
                    <button type="button" ref={next} className="primary" onClick={advance}>
                      {index === 4 ? "See results" : "Next idea"} <ArrowRight />
                    </button>
                  </div>
                ) : hint ? (
                  <p>One choice removed · 1 point available</p>
                ) : (
                  <button type="button" className="hint" onClick={() => save({ hint: true })}>
                    <Bulb /> Remove one choice <span>−1 pt</span>
                  </button>
                )}
              </div>
            </section>
          </>
        )}
      </main>
      <dialog ref={dialog} aria-labelledby="dialog-title">
        <button type="button" className="close" aria-label="Close" onClick={() => dialog.current?.close()}>
          <X />
        </button>
        <h2 id="dialog-title">{help ? "How to play" : "Your statistics"}</h2>
        {help ? (
          <>
            <p>
              Pick a portrait or press A, B or C to match each idea to a thinker. Each clue paraphrases an idea in the
              thinker’s voice.
            </p>
            <p>
              You get one guess per round. Earn 2 points for a correct answer, or 1 if you remove a choice first. A miss
              earns 0.
            </p>
            <p>
              Finish all five rounds to keep your streak. Everyone gets the same puzzle for each calendar date. A new
              one arrives at local midnight.
            </p>
          </>
        ) : (
          <>
            <p>
              Days played <b>{days.length}</b>
            </p>
            <p>
              Current streak <b>{streak}</b>
            </p>
            <p>
              Perfect scores <b>{days.filter((d) => total(d) === 10).length}</b>
            </p>
            <p>Saved in this browser only.</p>
          </>
        )}
      </dialog>
    </>
  );
}

function Daily() {
  const [day, setDay] = useState(localDay);
  useEffect(() => {
    const refresh = () => setDay(localDay());
    const timer = setInterval(refresh, 1000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return <Game key={day} day={day} />;
}

createRoot(document.getElementById("root")!).render(<Daily />);
