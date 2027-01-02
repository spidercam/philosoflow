import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createRoot } from "react-dom/client";
import { Diagram } from "./branch-diagram";
import { BranchIndex } from "./branch-index";
import { trails } from "./branch-journeys";
import {
  type Branch,
  getLocationKey,
  navigateBranch,
  parseBranchLocation,
  pushBranch,
  saveHash,
  subscribe,
  updateBranchHead,
} from "./branch-nav";
import { questions } from "./branch-questions";
import { StudyTools, Trail } from "./branch-tools";
import { categories } from "./categories";
import { concepts, conceptUrl, routes } from "./genealogies";
import { GenealogyPlayer } from "./genealogy-player";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  ChevronDown,
  Eye,
  GitBranch,
  HeartHandshake,
  Network,
  Orbit,
  Scale,
  Search,
} from "./icons";
import { SiteHeader } from "./site-header";
import { branchPath, branchUrl, slugify, truncateDescription } from "./slugs";
import { branches } from "./traditions";
import "@fontsource-variable/source-sans-3/index.css";
import "@fontsource/eb-garamond/latin-500.css";
import "@fontsource/eb-garamond/latin-400-italic.css";
import "./branches.css";

function BranchList({ group, branch }: { group: Branch[]; branch: Branch }) {
  const list = useRef<HTMLElement>(null);
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll sidebar to keep active branch visible on navigation
  useEffect(() => {
    const nav = list.current;
    const active = nav?.querySelector<HTMLElement>("[aria-current]");
    if (!nav || !active) return;
    const top = active.offsetTop;
    if (top < nav.scrollTop || top + active.offsetHeight > nav.scrollTop + nav.clientHeight) {
      const rows = Array.from(nav.children) as HTMLElement[];
      nav.scrollTop = rows[Math.max(0, rows.indexOf(active) - 2)].offsetTop;
    }
  }, [branch]);
  return (
    <aside>
      <div className="kicker">
        {branch.category} · {group.length} branches
      </div>
      <nav ref={list} aria-label={`${branch.category} branches`}>
        {group.map((b) => (
          <a
            href={branchPath(b.id)}
            key={b.id}
            onClick={(event) =>
              navigateBranch(event, branchPath(b.id), () => {
                document.querySelector(".branch-tools")?.scrollIntoView({ block: "nearest" });
              })
            }
            aria-current={b === branch ? "page" : undefined}
          >
            <img src={`/portraits/${b.thinkers![0]}.webp`} alt="" loading="lazy" width="40" height="40" />
            <span>
              {b.name}
              <small>{questions[b.id]}</small>
            </span>
          </a>
        ))}
      </nav>
    </aside>
  );
}

const categoryIcons: Record<string, typeof Orbit> = {
  Reality: Orbit,
  Knowledge: Eye,
  Morality: HeartHandshake,
  Justice: Scale,
  Reasoning: Network,
};

function Categories({ browse }: { browse: (category: string, trigger: HTMLButtonElement) => void }) {
  useEffect(() => {
    updateBranchHead(
      "Branches of thought · Philosoflow",
      "Explore 75 branches of thought across metaphysics, epistemology, ethics, political and social philosophy, and logic.",
      "/branches/",
    );
  }, []);
  return (
    <section className="categories" aria-labelledby="category-title">
      <h2 id="category-title" className="kicker">
        Choose a category
      </h2>
      <div className="category-list">
        {categories.map(({ theme, title, question }) => {
          const Icon = categoryIcons[theme];
          const count = branches.filter((b) => b.category === theme).length;
          return (
            <button
              type="button"
              key={theme}
              aria-haspopup="dialog"
              onClick={(event) => browse(theme, event.currentTarget)}
            >
              <span className="emblem">
                <Icon aria-hidden="true" />
              </span>
              <span className="category-name">{theme}</span>
              <span className="discipline">{title}</span>
              <span className="category-question">{question}</span>
              <span className="category-count">
                {count} branches <ArrowRight />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

function Explorer({
  branch,
  current,
  journey,
  browse,
}: {
  branch: Branch;
  current?: string;
  journey?: string;
  browse: (category: string, trigger: HTMLButtonElement) => void;
}) {
  const trail = trails.find((t) => t.id === journey && t.steps.includes(branch.id));
  const selected = [...branch.sources, ...branch.offshoots].find((item) => slugify(item.name) === current) ?? branch;
  useEffect(() => {
    const title = selected === branch ? branch.name : `${selected.name} · ${branch.name}`;
    updateBranchHead(
      `${title} · Branches of thought · Philosoflow`,
      truncateDescription(`${questions[branch.id]} ${selected.note}`),
      branchPath(branch.id),
    );
  }, [branch, selected]);
  const group = branches
    .filter((b) => b.category === branch.category)
    .sort((a, b) => a.name.localeCompare(b.name, "en"));
  const index = group.indexOf(branch);
  const previous = group.at(index - 1)!;
  const next = group[(index + 1) % group.length];

  return (
    <>
      <nav className="traditions" aria-label="Philosophical categories">
        {categories.map(({ theme, title }) => {
          const active = branch.category === theme;
          const first = branches.find((b) => b.category === theme)!;
          const href = branchPath((active ? branch : first).id);
          return (
            <a
              key={theme}
              href={href}
              onClick={(e) => navigateBranch(e, href)}
              aria-current={active ? "page" : undefined}
            >
              {theme}
              <small>{title}</small>
            </a>
          );
        })}
      </nav>
      <div className="explorer">
        <BranchList group={group} branch={branch} />
        <div className="exploration">
          <div className="branch-tools" tabIndex={-1}>
            <a
              href={branchPath(previous.id)}
              onClick={(e) => navigateBranch(e, branchPath(previous.id))}
              aria-label={`Previous branch, ${previous.name}`}
              title={previous.name}
            >
              <ArrowLeft />
            </a>
            <div>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={(event) => browse(branch.category, event.currentTarget)}
              >
                {branch.name} <ChevronDown />
              </button>
              <p>{questions[branch.id]}</p>
            </div>
            <a
              href={branchPath(next.id)}
              onClick={(e) => navigateBranch(e, branchPath(next.id))}
              aria-label={`Next branch, ${next.name}`}
              title={next.name}
            >
              <ArrowRight />
            </a>
          </div>
          {trail && <Trail trail={trail} branch={branch} navigate={navigateBranch} />}
          <Diagram key={branch.id} branch={branch} current={current} selected={selected} journey={trail?.id} />
        </div>
      </div>
    </>
  );
}

function App() {
  useSyncExternalStore(subscribe, getLocationKey);
  const { branch, current, journey, legacy } = parseBranchLocation();
  const params = new URLSearchParams(location.search);
  const route = branch ? undefined : routes.find((r) => r.id === params.get("concept"));
  const stop = Number(params.get("stop")) - 1;
  const index = route?.stops[stop] ? stop : 0;
  useEffect(() => {
    if (route) {
      updateBranchHead(`${route.name} · Idea genealogies | Philosoflow`, route.question, "/branches/");
      document.querySelector<HTMLElement>("#gene-route")?.focus({ preventScroll: true });
      document.querySelector(".genealogy")?.scrollIntoView({ block: "nearest" });
    }
  }, [route]);
  useEffect(() => {
    if (legacy && branch) {
      history.replaceState(null, "", branchUrl(branch.id, current, journey));
      window.dispatchEvent(new Event("branch:nav"));
    }
  }, [legacy, branch, current, journey]);
  const selected = branch
    ? ([...branch.sources, ...branch.offshoots].find((item) => slugify(item.name) === current) ?? branch)
    : undefined;
  const currentHash = branch && selected ? saveHash(branch, selected) : "";
  const dialog = useRef<HTMLDialogElement>(null);
  const [filter, setFilter] = useState("");
  const browse = useCallback((category = "", trigger?: HTMLButtonElement) => {
    // WebKit does not focus a button on pointer activation. Give Escape a return target.
    trigger?.focus({ preventScroll: true });
    setFilter(category);
    dialog.current?.showModal();
    if (!category && matchMedia("(pointer: fine)").matches) dialog.current?.querySelector("input")?.focus();
  }, []);
  useEffect(() => {
    function shortcut(event: KeyboardEvent) {
      if (event.key !== "b" || event.ctrlKey || event.altKey || event.metaKey || document.querySelector("dialog[open]"))
        return;
      const target = event.target as HTMLElement | null;
      if (target && (target.matches("input, textarea, select") || target.isContentEditable)) return;
      event.preventDefault();
      browse();
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, [browse]);
  return (
    <>
      <SiteHeader current="branches" />
      <main id="main-content" tabIndex={-1}>
        <div className="masthead">
          <h1>
            Branches <i>of thought</i>
          </h1>
          <div className="study-actions">
            <button
              type="button"
              className="open-index"
              aria-haspopup="dialog"
              aria-keyshortcuts="b"
              onClick={(event) => browse("", event.currentTarget)}
            >
              <Search />
              Find a branch
              {/* biome-ignore lint/a11y/noAriaHiddenOnFocusable: decorative shortcut badge inside button with aria-keyshortcuts */}
              <kbd aria-hidden="true">B</kbd>
            </button>
            {!route && (
              <a
                className="notebook"
                href={conceptUrl(concepts[0])}
                onClick={(e) => navigateBranch(e, conceptUrl(concepts[0]))}
              >
                <GitBranch />
                Genealogies
              </a>
            )}
            {(branch || route) && (
              <a className="notebook" href="/branches/" onClick={(e) => navigateBranch(e, "/branches/")}>
                All categories
              </a>
            )}
            <StudyTools branch={branch} navigate={navigateBranch} />
            <a className="notebook" href="/?panel=library&tab=notebook">
              <Bookmark />
              Notebook
            </a>
          </div>
        </div>
        <BranchIndex dialog={dialog} category={filter} filter={setFilter} currentHash={currentHash} />
        {branch ? (
          <Explorer branch={branch} current={current} journey={journey} browse={browse} />
        ) : route ? (
          <GenealogyPlayer
            key={route.id}
            route={route}
            index={index}
            jump={pushBranch}
            navigate={(e, url) =>
              navigateBranch(e, url, () => {
                if (url.includes("concept=") || url.includes("#debate-")) return;
                requestAnimationFrame(() => {
                  const target = document.querySelector<HTMLElement>(
                    url.includes("#") ? "#branch-details" : ".branch-tools",
                  );
                  target?.focus({ preventScroll: true });
                  target?.scrollIntoView();
                });
              })
            }
          />
        ) : (
          <Categories browse={browse} />
        )}
      </main>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
