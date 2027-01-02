import { flows } from "../src/flows.ts";
import { flowPath, OG_IMAGE, SITE_NAME } from "../src/slugs.ts";

export function esc(str) {
  return String(str).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

export function jsonLdScript(data) {
  const safe = JSON.stringify(data).replaceAll("</", "<\\/");
  return `<script type="application/ld+json">${safe}</script>`;
}

export function parseIsoYears(dateStr) {
  const s = dateStr.trim();
  const bceRange = s.match(/^(?:c\.\s*)?(\d{1,4})[–-](\d{1,4})\s*BCE$/);
  if (bceRange) {
    return {
      birthDate: `-${bceRange[1].padStart(4, "0")}`,
      deathDate: `-${bceRange[2].padStart(4, "0")}`,
    };
  }
  const ceRange = s.match(/^(?:c\.\s*)?(\d{1,4})[–-](\d{1,4})(?:\s*CE)?$/);
  if (ceRange) {
    return {
      birthDate: ceRange[1].padStart(4, "0"),
      deathDate: ceRange[2].padStart(4, "0"),
    };
  }
  const born = s.match(/^b\.\s*(\d{1,4})$/);
  if (born) return { birthDate: born[1].padStart(4, "0") };
  const diedBce = s.match(/^d\.\s*(\d{1,4})\s*BCE$/);
  if (diedBce) return { deathDate: `-${diedBce[1].padStart(4, "0")}` };
  const diedCe = s.match(/^d\.\s*(\d{1,4})(?:\s*CE)?$/);
  if (diedCe) return { deathDate: diedCe[1].padStart(4, "0") };
  return {};
}

export function renderPage({
  template,
  title,
  description,
  canonical,
  ogType = "website",
  ogImage = OG_IMAGE,
  jsonLd,
  bodyHtml,
}) {
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${esc(description)}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${esc(canonical)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:type" content="${esc(ogType)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${esc(title)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${esc(description)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${esc(canonical)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:image" content="${esc(ogImage)}" />`,
  );
  // Keep twitter:card and let it use the matching Open Graph title, description and image.
  html = html.replace(/<meta\s+name="twitter:(?:title|description|image)"\s+content="[^"]*"\s*\/>/g, "");

  // The page and its breadcrumbs share one Schema.org context.
  const ldBlock = Array.isArray(jsonLd)
    ? jsonLdScript({
        "@context": "https://schema.org",
        "@graph": jsonLd.map(({ "@context": _, ...entity }) => entity),
      })
    : jsonLd
      ? jsonLdScript(jsonLd)
      : "";
  if (ldBlock) {
    html = html.replace("</head>", `    ${ldBlock}\n  </head>`);
  }

  html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);
  // Keep all guide text in the static export. Strip template indentation
  // and optional slashes on HTML void elements, preserving inline spaces.
  return html
    .replace(/\n +(?=<)/g, "\n")
    .replace(/<(meta|link|img)( [^>]*?) \/>/g, "<$1$2>")
    .replace(/<head>[\s\S]*?<\/head>/, (head) => head.replace(/>\n</g, "><"));
}

function lucideIcon(name, inner, extraClass = "") {
  const cls = extraClass ? `lucide lucide-${name} ${extraClass}` : `lucide lucide-${name}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${cls}" aria-hidden="true">${inner}</svg>`;
}

export function siteHeaderHtml(current, { interactive = true } = {}) {
  const mapIcon = lucideIcon(
    "network",
    '<rect x="16" y="16" width="6" height="6" rx="1"></rect><rect x="2" y="16" width="6" height="6" rx="1"></rect><rect x="9" y="2" width="6" height="6" rx="1"></rect><path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"></path><path d="M12 12V8"></path>',
  );
  const branchesIcon = lucideIcon(
    "tree-deciduous",
    '<path d="M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z"></path><path d="M12 19v3"></path>',
  );
  const flowsIcon = lucideIcon(
    "git-branch",
    '<path d="M15 6a9 9 0 0 0-9 9V3"></path><circle cx="18" cy="6" r="3"></circle><circle cx="6" cy="18" r="3"></circle>',
  );
  const listIcon = lucideIcon(
    "list",
    '<path d="M3 5h.01"></path><path d="M3 12h.01"></path><path d="M3 19h.01"></path><path d="M8 5h13"></path><path d="M8 12h13"></path><path d="M8 19h13"></path>',
  );
  const chevronIcon = lucideIcon("chevron-down", '<path d="m6 9 6 6 6-6"></path>');
  const searchIcon = lucideIcon("search", '<path d="m21 21-4.34-4.34"></path><circle cx="11" cy="11" r="8"></circle>');
  const moonIcon = lucideIcon(
    "moon",
    '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"></path>',
    "prerender-moon",
  );
  const sunIcon = lucideIcon(
    "sun",
    '<circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>',
    "prerender-sun",
  );
  const cur = (page) => (current === page ? ' aria-current="page"' : "");
  const secondaryLinks = `<a class="prerender-secondary" href="/?panel=about">About</a><a class="prerender-secondary" href="/daily/"${cur("daily")}>Daily</a><a class="prerender-secondary" href="/support/"${cur("support")}>Support</a>`;
  const mobileMore = `<button type="button" class="more-toggle prerender-more" popovertarget="more-links">More ${chevronIcon}</button><div id="more-links" popover="auto"><a href="/?panel=about">About</a><a href="/daily/"${cur("daily")}>Daily</a><a href="/support/"${cur("support")}>Support</a></div>`;
  const themeToggle = interactive
    ? `<span class="site-theme-toggle" aria-hidden="true">${moonIcon}${sunIcon}</span>`
    : "";
  return `<header class="site-header"><a class="skip-link" href="#main-content">Skip to main content</a><a class="brand" href="/"><img src="/temple.svg" alt="" /><span>Philoso<i>flow</i></span></a><nav class="site-nav" aria-label="Primary"><a href="/"${cur("map")}>${mapIcon}Map</a><a href="/branches/"${cur("branches")}>${branchesIcon}Branches</a><a href="${flowPath(flows[0].theme)}"${cur("flows")}>${flowsIcon}Flows</a><a href="/discover/"${cur("discover")}>Discover</a><a href="/?view=index"${cur("index")}>${listIcon}Index</a><a href="/?panel=library">Library</a>${secondaryLinks}${mobileMore}</nav><div class="site-actions"><a class="site-search" href="/?panel=search" aria-label="Search thinkers… ⌘K" title="Search thinkers (/ or ⌘K)">${searchIcon}<span>Search thinkers…</span><kbd>⌘K</kbd></a>${themeToggle}</div></header>`;
}

export function renderSitemapXml(sitemapUrls) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (loc) => `  <url>
    <loc>${esc(loc)}</loc>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
}

export function renderFeedXml(people, thinkerPath) {
  const items = people
    .slice()
    .sort((a, b) => a.name.localeCompare(b.name))
    .map(
      (p) =>
        `<item><title>${esc(p.name)}</title><link>https://www.philosoflow.org${thinkerPath(p.name)}</link><guid>https://www.philosoflow.org${thinkerPath(p.name)}</guid><description>${esc(p.summary)}</description></item>`,
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>Philosoflow</title>
<link>https://www.philosoflow.org/</link>
<description>Thinker profiles and reading notes from Philosoflow.</description>
${items}
</channel></rss>
`;
}

export function renderNotFoundHtml() {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <meta name="theme-color" content="#faf6eb" />
    <title>Page not found — ${SITE_NAME}</title>
    <link rel="icon" href="/temple.svg" type="image/svg+xml" />
    <style>
      :root { color-scheme: light; }
      body {
        margin: 0;
        min-height: 100dvh;
        display: grid;
        place-items: center;
        padding: 24px;
        background: #faf6eb;
        color: #302c26;
        font: 16px/1.6 -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }
      main {
        max-width: 520px;
        padding: 40px 36px;
        background: #fffaf0;
        border: 1px solid #d6cbb8;
        border-radius: 14px;
        text-align: center;
      }
      img { width: 44px; height: 44px; margin-bottom: 14px; }
      h1 {
        margin: 0 0 12px;
        font: 500 2rem/1.15 Georgia, serif;
        letter-spacing: -0.02em;
      }
      p { margin: 0 0 24px; color: #62594e; }
      nav { display: flex; flex-wrap: wrap; gap: 12px; justify-content: center; }
      a {
        display: inline-block;
        padding: 10px 18px;
        border-radius: 8px;
        border: 1px solid #d6cbb8;
        background: #faf6eb;
        color: #984426;
        text-decoration: none;
        font-weight: 500;
      }
      a.primary { background: #984426; border-color: #984426; color: #fffaf0; }
      a:hover { opacity: 0.9; }
    </style>
  </head>
  <body>
    <main id="main-content" tabindex="-1">
      <img src="/temple.svg" alt="" />
      <h1>Page not found</h1>
      <p>The map, flow, branch, or thinker you were looking for isn’t at this address.</p>
      <nav>
        <a class="primary" href="/">Explore the Map</a>
        <a href="/branches/">Branches of Thought</a>
        <a href="${flowPath(flows[0].theme)}">Browse Flows</a>
      </nav>
    </main>
  </body>
</html>
`;
}
