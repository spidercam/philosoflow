export const SITE_URL = "https://www.philosoflow.org";
export const SITE_NAME = "Philosoflow";
export const OG_IMAGE = `${SITE_URL}/og-image.png`;
export const DEFAULT_TITLE =
  "Philosoflow — From antiquity to modern thought";
export const DEFAULT_DESCRIPTION =
  "Trace reality, knowledge, morality, justice and reasoning from antiquity through modern philosophy with interactive maps and illustrated timelines.";

export function normalizeText(text: string): string {
  return text
    .replace(/[øØ]/g, "o")
    .replace(/[æÆ]/g, "ae")
    .replace(/ß/g, "ss")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase();
}

export function slugify(text: string): string {
  return normalizeText(text)
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const mapSlug = (title: string) => slugify(title);
export const flowSlug = (theme: string) => slugify(theme);
export const thinkerSlug = (name: string) => slugify(name);

export const mapPath = (title: string) => `/maps/${mapSlug(title)}/`;
export const flowPath = (theme: string) => `/flows/${flowSlug(theme)}/`;
export const thinkerPath = (name: string) => `/thinkers/${thinkerSlug(name)}/`;
export const branchPath = (id: string) => `/branches/${id}/`;
export function branchUrl(id: string, current?: string, journey?: string): string {
  return branchPath(id) + (journey ? `?journey=${journey}` : "") + (current ? `#${current}` : "");
}

export function truncateDescription(text: string, maxLen = 158): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(
    /[.,;:\s]+$/,
    "",
  ) + "…";
}
