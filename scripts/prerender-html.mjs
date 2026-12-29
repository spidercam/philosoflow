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
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${esc(title)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${esc(description)}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${esc(ogImage)}" />`,
  );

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

export function siteHeaderHtml() {
  const iconSpace = '<svg class="lucide" aria-hidden="true"></svg>';
  return `<header class="site-header"><a class="brand" href="/"><img src="/temple.svg" alt="" /><span>Philoso<i>flow</i></span></a><nav class="site-nav"><a href="/">${iconSpace}Map</a><a href="${flowPath(flows[0].theme)}">${iconSpace}Flows</a><a href="/branches/">Branches</a><a href="/daily/">Daily</a><a href="/support/">Support</a></nav><div class="site-actions"></div></header>`;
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
    <main>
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
