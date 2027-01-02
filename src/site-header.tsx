import { type MouseEventHandler, useEffect, useState } from "react";
import { ChevronDown, GitBranch, List, Moon, Network, Search, Sun, TreeDeciduous } from "./icons";
import "@fontsource/eb-garamond/latin-500-italic.css";
import "./site-header.css";

export type SiteHeaderPage = "map" | "flows" | "branches" | "index" | "discover" | "daily" | "support";

const READER_KEY = "philosophy-flow.reader.v1";

function readNight(): boolean {
  try {
    return JSON.parse(localStorage.getItem(READER_KEY) ?? "null")?.night === true;
  } catch {
    return false;
  }
}

export interface SiteHeaderProps {
  current?: SiteHeaderPage;
  night?: boolean;
  onToggleNight?: () => void;
  onBrandClick?: MouseEventHandler<HTMLAnchorElement>;
  mapHref?: string;
  onMapClick?: MouseEventHandler<HTMLAnchorElement>;
  flowsHref?: string;
  onFlowsClick?: MouseEventHandler<HTMLAnchorElement>;
  onIndexClick?: () => void;
  onLibraryClick?: () => void;
  onAboutClick?: () => void;
  onSearchClick?: () => void;
}

export function SiteHeader({
  current,
  night: controlledNight,
  onToggleNight,
  onBrandClick,
  mapHref = "/",
  onMapClick,
  flowsHref = "/flows/reality/",
  onFlowsClick,
  onIndexClick,
  onLibraryClick,
  onAboutClick,
  onSearchClick,
}: SiteHeaderProps) {
  const isControlledTheme = controlledNight !== undefined;
  const [localNight, setLocalNight] = useState(readNight);
  const night = isControlledTheme ? controlledNight : localNight;

  useEffect(() => {
    if (isControlledTheme) return;
    document.documentElement.dataset.theme = localNight ? "evening" : "day";
  }, [isControlledTheme, localNight]);

  useEffect(() => {
    if (isControlledTheme) return;
    const sync = () => setLocalNight(readNight());
    const onStorage = (event: StorageEvent) => {
      if (event.key !== null && event.key !== READER_KEY) return;
      sync();
    };
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", sync);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", sync);
    };
  }, [isControlledTheme]);

  useEffect(() => {
    if (onSearchClick) return;
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        location.href = "/?panel=search";
        return;
      }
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
  }, [onSearchClick]);

  const handleToggleNight =
    onToggleNight ??
    (() => {
      setLocalNight((prev) => {
        const next = !prev;
        try {
          const saved = JSON.parse(localStorage.getItem(READER_KEY) ?? "{}") || {};
          localStorage.setItem(READER_KEY, JSON.stringify({ ...saved, night: next }));
        } catch {
          /* Storage is optional. */
        }
        return next;
      });
    });

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <a className="brand" href="/" onClick={onBrandClick}>
        <img src="/temple.svg" alt="" />
        <span>
          Philoso<i>flow</i>
        </span>
      </a>
      <nav className="site-nav" aria-label="Primary">
        <a href={mapHref} aria-current={current === "map" ? "page" : undefined} onClick={onMapClick}>
          <Network />
          Map
        </a>
        <a href="/branches/" aria-current={current === "branches" ? "page" : undefined}>
          <TreeDeciduous />
          Branches
        </a>
        <a href={flowsHref} aria-current={current === "flows" ? "page" : undefined} onClick={onFlowsClick}>
          <GitBranch />
          Flows
        </a>
        <a href="/discover/" aria-current={current === "discover" ? "page" : undefined}>
          Discover
        </a>
        {onIndexClick ? (
          <button type="button" aria-pressed={current === "index"} onClick={onIndexClick}>
            <List />
            Index
          </button>
        ) : (
          <a href="/?view=index">
            <List />
            Index
          </a>
        )}
        {onLibraryClick ? (
          <button type="button" onClick={onLibraryClick}>
            Library
          </button>
        ) : (
          <a href="/?panel=library">Library</a>
        )}
        <SecondaryNav current={current} onAbout={onAboutClick} />
      </nav>
      <div className={onSearchClick ? "header-actions site-actions" : "site-actions"}>
        {onSearchClick ? (
          <button
            type="button"
            className="search box"
            aria-label="Search thinkers… ⌘K"
            title="Search thinkers (/ or ⌘K)"
            onClick={onSearchClick}
          >
            <Search />
            <span>Search thinkers…</span>
            <kbd>⌘K</kbd>
          </button>
        ) : (
          <a
            className="site-search"
            href="/?panel=search"
            aria-label="Search thinkers… ⌘K"
            title="Search thinkers (/ or ⌘K)"
          >
            <Search />
            <span>Search thinkers…</span>
            <kbd>⌘K</kbd>
          </a>
        )}
        <button
          type="button"
          className={onSearchClick ? "box theme-toggle" : "site-theme-toggle"}
          aria-label={night ? "Use day theme" : "Use evening theme"}
          title={night ? "Switch to day theme" : "Switch to evening theme"}
          onClick={handleToggleNight}
        >
          {night ? <Sun /> : <Moon />}
        </button>
      </div>
    </header>
  );
}

export function SecondaryNav({ current, onAbout }: { current?: SiteHeaderPage; onAbout?: () => void }) {
  const [compact, setCompact] = useState(() => matchMedia("(max-width: 580px)").matches);
  useEffect(() => {
    const media = matchMedia("(max-width: 580px)");
    const update = () => setCompact(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const links = (
    <>
      {onAbout ? (
        <button type="button" onClick={onAbout}>
          About
        </button>
      ) : (
        <a href="/?panel=about">About</a>
      )}
      <a href="/daily/" aria-current={current === "daily" ? "page" : undefined}>
        Daily
      </a>
      <a href="/support/" aria-current={current === "support" ? "page" : undefined}>
        Support
      </a>
    </>
  );
  if (!compact) return links;
  return (
    <>
      <button type="button" className="more-toggle" popoverTarget="more-links">
        More <ChevronDown />
      </button>
      <div id="more-links" popover="auto" onClick={(e) => e.currentTarget.hidePopover()}>
        {links}
      </div>
    </>
  );
}
