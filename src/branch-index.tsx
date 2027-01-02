import { useEffect, useRef, useState } from "react";
import { debatesFor, historyByBranch } from "./branch-history";
import { itemHref, navigateBranch, saveHash, thinkersFor } from "./branch-nav";
import { questions } from "./branch-questions";
import { categories } from "./categories";
import { byId } from "./data";
import { banks, developments } from "./developments";
import { ArrowRight, X } from "./icons";
import { branchUrl, normalizeText } from "./slugs";
import { branches } from "./traditions";

const entries = branches
  .flatMap((branch) =>
    [branch, ...branch.sources, ...branch.offshoots].map((item) => {
      const people = thinkersFor(item)
        ?.map((id) => byId(id).name)
        .join(", ");
      const guide = developments[branch.id];
      const { work } = historyByBranch.get(branch.id)!;
      const context =
        item === branch
          ? `${branch.category} · ${guide.kind} · ${branch.theme}`
          : `${guide.relations[item.name]} · ${branch.name}`;
      return {
        branch,
        href: itemHref(branch, item),
        hash: saveHash(branch, item),
        name: item.name,
        context,
        people,
        isBranch: item === branch,
        search: normalizeText(
          [
            item.name,
            item.theme,
            people,
            item === branch ? [context, questions[branch.id], ...work.slice(1, 4)].join(" ") : "",
          ].join(" "),
        ),
      };
    }),
  )
  .sort((a, b) => Number(b.isBranch) - Number(a.isBranch) || a.name.localeCompare(b.name, "en"));

export function BranchIndex({
  dialog,
  category,
  filter,
  currentHash,
}: {
  dialog: React.RefObject<HTMLDialogElement | null>;
  category: string;
  filter: (name: string) => void;
  currentHash: string;
}) {
  const input = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState("");
  const [debating, setDebating] = useState(false);
  const phrase = normalizeText(query.trim());
  const terms = phrase.split(/\s+/);
  function rank(entry: (typeof entries)[number]) {
    const name = normalizeText(entry.name);
    return name === phrase ? 0 : name.startsWith(phrase) ? 1 : 2;
  }
  const filtered = entries
    .filter(
      (entry) =>
        (!category || entry.branch.category === category) && (!kind || developments[entry.branch.id].kind === kind),
    )
    .sort((a, b) => rank(a) - rank(b));
  const seen = new Set<string>();
  const matches = filtered.flatMap((entry) => {
    if (debating && !entry.isBranch) return [];
    const options = debating ? debatesFor(entry.branch.id) : [undefined];
    return options.flatMap((debate) => {
      const search = debate ? `${entry.search} ${normalizeText(debate.question)}` : entry.search;
      if (!terms.every((term) => search.includes(term)) || (!phrase && !entry.isBranch)) return [];
      if (debate && seen.has(debate.question)) return [];
      if (debate) seen.add(debate.question);
      return [{ entry, debate }];
    });
  });

  // biome-ignore lint/correctness/useExhaustiveDependencies: reset scroll position to top when search filters change
  useEffect(() => {
    results.current?.scrollTo(0, 0);
  }, [category, query, kind, debating]);

  function reset() {
    filter("");
    setQuery("");
    setKind("");
    setDebating(false);
  }

  return (
    <dialog
      className="directory"
      ref={dialog}
      aria-labelledby="index-title"
      onClose={reset}
      onClick={(event) => {
        if (event.target === event.currentTarget) dialog.current?.close();
      }}
      onKeyDown={(event) => {
        if (event.nativeEvent.isComposing || event.target instanceof HTMLSelectElement) return;
        const links = results.current?.querySelectorAll("a");
        if (!links?.length) return;
        if (event.key === "Enter" && event.target === input.current) {
          event.preventDefault();
          links[0].click();
          return;
        }
        if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
        event.preventDefault();
        const i = Array.from(links).findIndex((link) => link === event.target);
        if (event.key === "ArrowUp" && i <= 0) input.current?.focus();
        else links[Math.min(i + (event.key === "ArrowDown" ? 1 : -1), links.length - 1)].focus();
      }}
    >
      <div className="index-body">
        <div className="index-heading">
          <h2 id="index-title">Branch index</h2>
          <button type="button" aria-label="Close index" onClick={() => dialog.current?.close()}>
            <X />
          </button>
        </div>
        <input
          ref={input}
          type="search"
          value={query}
          aria-label="Search branches, currents and thinkers"
          placeholder="Search ideas, thinkers or works"
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="filters" role="group" aria-label="Filter by category">
          {["", ...categories.map((f) => f.theme)].map((name) => (
            <button type="button" key={name} aria-pressed={category === name} onClick={() => filter(name)}>
              {name || "All"}
            </button>
          ))}
        </div>
        <div className="branch-refine">
          <select aria-label="Filter by structure" value={kind} onChange={(e) => setKind(e.target.value)}>
            <option value="">All structures</option>
            {Object.keys(banks).map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
          <label>
            <input type="checkbox" checked={debating} onChange={(e) => setDebating(e.target.checked)} /> Open debates
          </label>
        </div>
        <div className="kicker" role="status">
          {matches.length}{" "}
          {debating
            ? matches.length === 1
              ? "debate"
              : "debates"
            : phrase
              ? matches.length === 1
                ? "result"
                : "results"
              : "branches"}
        </div>
        <div className="index-results" ref={results}>
          {matches.map(({ entry, debate }) => {
            const target = debate && `debate-${debate.other}`;
            const href = target ? branchUrl(entry.branch.id, target) : entry.href;
            const other = debate && branches.find((b) => b.id === debate.other)!;
            return (
              <a
                key={href}
                href={href}
                aria-current={entry.hash === currentHash ? "page" : undefined}
                onClick={(event) =>
                  navigateBranch(event, href, () => {
                    dialog.current?.close();
                    requestAnimationFrame(() => {
                      if (target) {
                        const panel = document.getElementById(target) as HTMLDetailsElement | null;
                        if (panel) panel.open = true;
                        panel?.querySelector("summary")?.focus();
                      } else {
                        document
                          .querySelector<HTMLElement>(entry.isBranch ? ".branch-tools" : "#branch-details")
                          ?.focus();
                      }
                    });
                  })
                }
              >
                <span>
                  {entry.name}
                  {other && ` & ${other.name}`}
                  {entry.isBranch && <small className="prompt">{debate?.question ?? questions[entry.branch.id]}</small>}
                  <small>
                    {other
                      ? [entry.branch, other].map((b) => developments[b.id].kind).join(" · ")
                      : [entry.context, entry.people].filter(Boolean).join(" · ")}
                  </small>
                </span>
                <ArrowRight />
              </a>
            );
          })}
          {!matches.length && (
            <p>
              No matches. Try a shorter name or{" "}
              <button
                type="button"
                onClick={() => {
                  reset();
                  input.current?.focus();
                }}
              >
                show all branches
              </button>
              .
            </p>
          )}
        </div>
      </div>
    </dialog>
  );
}
