import type { MouseEvent } from "react";
import { branchUrl, SITE_URL, slugify } from "./slugs";
import { branches, branchNamed, type Current } from "./traditions";

export type Branch = (typeof branches)[number];

export function subscribe(update: () => void) {
  window.addEventListener("popstate", update);
  window.addEventListener("hashchange", update);
  window.addEventListener("branch:nav", update);
  return () => {
    window.removeEventListener("popstate", update);
    window.removeEventListener("hashchange", update);
    window.removeEventListener("branch:nav", update);
  };
}

export function getLocationKey() {
  return location.pathname + location.search + location.hash;
}

export function pushBranch(url: string) {
  if (url === getLocationKey()) return;
  history.pushState(null, "", url);
  window.dispatchEvent(new Event("branch:nav"));
}

export function navigateBranch(event: MouseEvent<HTMLAnchorElement>, url: string, after?: () => void) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  pushBranch(url);
  after?.();
}

export function updateBranchHead(title: string, description: string, canonicalPath: string) {
  document.title = title;
  const desc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (desc) desc.content = description;
  const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonical) canonical.href = SITE_URL + canonicalPath;
}

export function saveHash(branch: Branch, item: Current) {
  return `#${branch.id}${item === branch ? "" : `/${slugify(item.name)}`}`;
}

export function itemHref(branch: Branch, item: Current, journey?: string) {
  return branchUrl(branch.id, item === branch ? undefined : slugify(item.name), journey);
}

const namedThinkers = new Map([
  ["Socrates", 3],
  ["Socratic inquiry", 3],
  ["Avicenna", 27],
  ["Augustine", 26],
  ["Mencius", 58],
  ["Xunzi", 59],
  ["Interaction", 143],
]);

export function thinkersFor(item: Current) {
  const id = namedThinkers.get(item.name);
  return item.thinkers ?? (id === undefined ? branchNamed(item.name)?.thinkers : [id]);
}

export function parseBranchLocation() {
  const pathMatch = location.pathname.replace(/\/+$/, "").match(/^\/branches\/([^/]+)$/);
  if (pathMatch) {
    const branch = branches.find((b) => b.id === pathMatch[1]);
    if (branch) {
      const current = location.hash.slice(1).split("?")[0] || undefined;
      const journey = new URLSearchParams(location.search).get("journey") || undefined;
      return { branch, current, journey, legacy: false };
    }
  }
  if (location.hash.length > 1) {
    const [path, query] = location.hash.slice(1).split("?");
    const [id, current] = path.split("/");
    const branch = branches.find((b) => b.id === id);
    if (branch) {
      const journey = new URLSearchParams(query).get("journey") || undefined;
      return { branch, current, journey, legacy: true };
    }
  }
  return { branch: undefined, current: undefined, journey: undefined, legacy: false };
}
