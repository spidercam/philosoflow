import { useEffect, useState } from "react";
import { GitBranch, List, Moon, Network, Search, Sun } from "./icons";
import "@fontsource/eb-garamond/latin-500-italic.css";
import "./site-header.css";

type Page = "branches" | "daily" | "support";
const READER_KEY = "philosophy-flow.reader.v1";

function readNight(): boolean {
  try {
    return JSON.parse(localStorage.getItem(READER_KEY) ?? "null")?.night === true;
  } catch {
    return false;
  }
}

export function SiteHeader({ current }: { current: Page }) {
  const [night, setNight] = useState(readNight);

  useEffect(() => {
    document.documentElement.dataset.theme = night ? "evening" : "day";
    try {
      const saved = JSON.parse(localStorage.getItem(READER_KEY) ?? "{}") || {};
      localStorage.setItem(READER_KEY, JSON.stringify({ ...saved, night }));
    } catch {
      /* Storage is optional. */
    }
  }, [night]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (
        e.key === "/" &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !(
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement ||
          e.target instanceof HTMLSelectElement
        )
      ) {
        e.preventDefault();
        location.href = "/?panel=search";
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="site-header">
      <a className="brand" href="/">
        <img src="/temple.svg" alt="" />
        <span>Philoso<i>flow</i></span>
      </a>
      <nav className="site-nav" aria-label="Primary">
        <a href="/">
          <Network />
          Map
        </a>
        <a href="/flows/reality/">
          <GitBranch />
          Flows
        </a>
        <a href="/branches/" aria-current={current === "branches" ? "page" : undefined}>
          Branches
        </a>
        <a href="/?view=index">
          <List />
          Index
        </a>
        <a href="/?panel=library">Library</a>
        <a href="/?panel=about">About</a>
        <a href="/daily/" aria-current={current === "daily" ? "page" : undefined}>
          Daily
        </a>
        <a href="/support/" aria-current={current === "support" ? "page" : undefined}>
          Support
        </a>
      </nav>
      <div className="site-actions">
        <a
          className="site-search"
          href="/?panel=search"
          aria-label="Search thinkers"
        >
          <Search />
          <span>Search thinkers…</span>
          <kbd>/</kbd>
        </a>
        <button
          className="site-theme-toggle"
          aria-label={night ? "Use day theme" : "Use evening theme"}
          title={night ? "Switch to day theme" : "Switch to evening theme"}
          onClick={() => setNight((v) => !v)}
        >
          {night ? <Sun /> : <Moon />}
        </button>
      </div>
    </header>
  );
}
