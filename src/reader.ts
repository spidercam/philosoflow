import { useCallback, useEffect, useState } from "react";
import { byId, type Person } from "./data";
import { journeys } from "./journeys";

const key = "philosophy-flow.reader.v1";

export type RecordBook = {
  saved: number[];
  recent: number[];
  paths: number[];
  progress: number[];
  last: number | null;
  night: boolean;
};

export const emptyRecordBook: RecordBook = {
  saved: [],
  recent: [],
  paths: [],
  progress: [],
  last: null,
  night: false,
};

function restore(): RecordBook {
  try {
    const data = JSON.parse(localStorage.getItem(key) ?? "null");
    const ids = (list: unknown, valid: (n: number) => unknown) =>
      Array.isArray(list) ? list.filter((n) => Number.isInteger(n) && valid(n)) : [];
    if (data)
      return {
        saved: ids(data.saved, byId),
        recent: [...new Set(ids(data.recent, byId))].slice(0, 40),
        paths: ids(data.paths, (n) => journeys[n]),
        night: data.night === true,
        last: Number.isInteger(data.last) && journeys[data.last] ? data.last : null,
        progress: journeys.map((j, i) => {
          const n = data.progress?.[i];
          return Number.isInteger(n) && n >= 0 && n <= j.steps.length ? n : 0;
        }),
      };
  } catch {}
  return emptyRecordBook;
}

export function useReader(person?: Person) {
  const [book, setBook] = useState(restore);
  const [temporary, warn] = useState(false);
  const [pair, pairWith] = useState([6, 7]);
  const [journey, visit] = useState<number>();
  const [tab, switchTab] = useState(() =>
    new URLSearchParams(location.search).get("tab") === "notebook" ? "Notebook" : "Journeys",
  );
  const set = useCallback((update: RecordBook | ((prev: RecordBook) => RecordBook)) => {
    const base = restore();
    const next = typeof update === "function" ? update(base) : update;
    if (next === base) return;
    try {
      localStorage.setItem(key, JSON.stringify(next));
      warn(false);
    } catch {
      warn(true);
    }
    setBook(next);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = book.night ? "evening" : "day";
  }, [book.night]);
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== key) return;
      setBook(restore());
    };
    const onPageShow = () => setBook(restore());
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, []);
  useEffect(() => {
    if (person)
      set((b) =>
        b.recent[0] === person.id
          ? b
          : { ...b, recent: [person.id, ...b.recent.filter((id) => id !== person.id)].slice(0, 40) },
      );
  }, [person, set]);
  function toggle(field: "saved" | "paths", id: number) {
    set((b) => ({ ...b, [field]: b[field].includes(id) ? b[field].filter((n) => n !== id) : [id, ...b[field]] }));
  }
  function go(i: number, n = book.progress[i] ?? 0) {
    visit(i);
    switchTab("Journeys");
    set((b) => ({ ...b, last: i, progress: journeys.map((_, k) => (i === k ? n : (b.progress[k] ?? 0))) }));
  }
  return { book, set, temporary, pair, pairWith, journey, visit, tab, switchTab, toggle, go };
}
