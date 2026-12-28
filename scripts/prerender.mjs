import { connectionsFor } from "../src/graph.ts";
import { mkdirSync, readFileSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { people, chapters, byId } from "../src/data.ts";
import { fullTimeline } from "../src/timeline-map.ts";
import { flows } from "../src/flows.ts";

const allMaps = [fullTimeline, ...chapters];
import {
  SITE_URL,
  SITE_NAME,
  OG_IMAGE,
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  mapSlug,
  flowSlug,
  thinkerSlug,
  mapPath,
  flowPath,
  thinkerPath,
  truncateDescription,
} from "../src/slugs.ts";

export async function prerender(
  DIST = "dist",
  template = readFileSync(join(DIST, "index.html"), "utf8"),
  getAssets = null,
  dirsReady = null,
) {
const TODAY = new Date().toISOString().slice(0, 10);

function esc(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function jsonLdScript(data) {
  const safe = JSON.stringify(data).replaceAll("</", "<\\/");
  return `<script type="application/ld+json">${safe}</script>`;
}

const pendingPages = [];
const immediateWrites = [];
const dirs = new Set([DIST]);
const leafDirsReady = [];

if (!dirsReady) {
  for (const sub of ["maps", "flows", "thinkers"]) {
    const full = join(DIST, sub);
    dirs.add(full);
    mkdirSync(full, { recursive: true });
  }
}

function writeHtml(relPath, html) {
  const full = join(DIST, relPath);
  if (!dirsReady) {
    const dir = dirname(full);
    if (!dirs.has(dir)) {
      dirs.add(dir);
      leafDirsReady.push(mkdir(dir));
    }
  }
  if (getAssets && relPath !== "sitemap.xml" && relPath !== "404.html") {
    pendingPages.push([full, html]);
  } else {
    immediateWrites.push([full, html]);
  }
}

function renderPage({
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

  const ldBlock = Array.isArray(jsonLd)
    ? jsonLd.map(jsonLdScript).join("\n    ")
    : jsonLd
      ? jsonLdScript(jsonLd)
      : "";
  if (ldBlock) {
    html = html.replace("</head>", `    ${ldBlock}\n  </head>`);
  }

  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${bodyHtml}</div>`,
  );
  // Drop repeated template indentation in the head across hundreds of pages.
  return html.replace(/<head>[\s\S]*?<\/head>/, head => head.replace(/\n +</g, "\n<"));
}

function siteHeaderHtml() {
  const iconSpace = '<svg class="lucide" aria-hidden="true"></svg>';
  return `<header class="site-header"><a class="brand" href="/"><img src="/temple.svg" alt="" /><span>Philoso<i>flow</i></span></a><nav class="site-nav"><a href="/">${iconSpace}Map</a><a href="${flowPath(flows[0].theme)}">${iconSpace}Flows</a><a href="/branches/">Branches</a><a href="/?view=index">${iconSpace}Index</a><a href="/?panel=library">Library</a><a href="/?panel=about">About</a><a href="/daily/">Daily</a><a href="/support/">Support</a></nav><div class="site-actions"></div></header>`;
}

const sitemapUrls = [
  `${SITE_URL}/`,
  `${SITE_URL}/branches/`,
  `${SITE_URL}/daily/`,
  `${SITE_URL}/support/`,
];

// 1. Homepage: dist/index.html
{
  const sortedPeople = [...people].sort((a, b) => a.name.localeCompare(b.name));
  const bodyHtml = `${siteHeaderHtml()}<main><article class="prerender">
    <h1>Philosoflow — From antiquity to modern thought</h1>
    <p>${esc(DEFAULT_DESCRIPTION)}</p>
    <h2>Historical Maps</h2>
    <ul>${allMaps
      .map(
        (c) =>
          `<li><a href="${mapPath(c.title)}">${esc(c.title)}</a> (${Object.keys(c.positions).length} thinkers)</li>`,
      )
      .join("")}</ul>
    <h2>Thematic Flows</h2>
    <ul>${flows
      .map(
        (f) =>
          `<li><a href="${flowPath(f.theme)}">${esc(f.theme)} — ${esc(f.title)}</a>: ${esc(f.question)}</li>`,
      )
      .join("")}</ul>
    <h2>All Thinkers (${people.length})</h2>
    <ul>${sortedPeople
      .map(
        (p) =>
          `<li><a href="${thinkerPath(p.name)}">${esc(p.name)}</a> (${esc(p.date)}) — ${esc(p.school)}</li>`,
      )
      .join("")}</ul>
  </article></main>`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      description: DEFAULT_DESCRIPTION,
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: DEFAULT_TITLE,
      url: `${SITE_URL}/`,
      description: DEFAULT_DESCRIPTION,
      hasPart: [
        ...allMaps.map((c) => ({
          "@type": "CollectionPage",
          name: c.title,
          url: `${SITE_URL}${mapPath(c.title)}`,
        })),
        ...flows.map((f) => ({
          "@type": "CollectionPage",
          name: `${f.theme} (${f.title})`,
          url: `${SITE_URL}${flowPath(f.theme)}`,
        })),
      ],
    },
  ];

  writeHtml(
    "index.html",
    renderPage({
      title: DEFAULT_TITLE,
      description: DEFAULT_DESCRIPTION,
      canonical: `${SITE_URL}/`,
      jsonLd,
      bodyHtml,
    }),
  );
}

// 2. Maps: dist/maps/<slug>/index.html
for (const c of allMaps) {
  const slug = mapSlug(c.title);
  const path = mapPath(c.title);
  const canonical = `${SITE_URL}${path}`;
  sitemapUrls.push(canonical);

  const mapPeople = Object.keys(c.positions).map((id) => byId(Number(id)));
  const sample = mapPeople
    .slice(0, 4)
    .map((p) => p.name)
    .join(", ");
  const title = `${c.title} — ${SITE_NAME}`;
  const description = truncateDescription(
    `Explore ${mapPeople.length} thinkers in ${c.title} (${sample}, and more) on Philosoflow’s interactive philosophy map.`,
  );

  const bodyHtml = `${siteHeaderHtml()}<main><article class="prerender">
    <h1>${esc(c.title)}</h1>
    <p>${esc(description)}</p>
    <h2>Thinkers on this map</h2>
    <ul>${mapPeople
      .map(
        (p) =>
          `<li><a href="${thinkerPath(p.name)}"><img src="/portraits/${p.id}.webp" alt="${esc(p.name)}" width="54" height="54" loading="lazy" /> <strong>${esc(p.name)}</strong></a> (${esc(p.date)} · ${esc(p.school)}) — ${esc(p.summary)}</li>`,
      )
      .join("")}</ul>
    <h2>Other Maps</h2>
    <ul>${allMaps
      .map((other) => `<li><a href="${mapPath(other.title)}">${esc(other.title)}</a></li>`)
      .join("")}</ul>
  </article></main>`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      url: canonical,
      description,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: mapPeople.length,
        itemListElement: mapPeople.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: p.name,
          url: `${SITE_URL}${thinkerPath(p.name)}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: c.title, item: canonical },
      ],
    },
  ];

  writeHtml(
    join("maps", slug, "index.html"),
    renderPage({ title, description, canonical, jsonLd, bodyHtml }),
  );
}

// 3. Flows: dist/flows/<slug>/index.html
for (const f of flows) {
  const slug = flowSlug(f.theme);
  const path = flowPath(f.theme);
  const canonical = `${SITE_URL}${path}`;
  sitemapUrls.push(canonical);

  const title = `${f.theme} (${f.title}) — ${SITE_NAME}`;
  const description = truncateDescription(
    `${f.question} Trace ${f.title.toLowerCase()} across ${f.steps.length} thinkers from antiquity to modern thought.`,
  );

  const bodyHtml = `${siteHeaderHtml()}<main><article class="prerender">
    <p>${esc(f.title)} · ${esc(f.theme)}</p>
    <h1>${esc(f.question)}</h1>
    <ol>${f.steps
      .map(([id, concept, summary]) => {
        const p = byId(id);
        return `<li><a href="${thinkerPath(p.name)}"><strong>${esc(p.name)}</strong></a> (${esc(p.date)} · ${esc(p.era)}) — <em>${esc(concept)}</em>: ${esc(summary)}</li>`;
      })
      .join("")}</ol>
    <h2>All Flows</h2>
    <ul>${flows
      .map(
        (other) =>
          `<li><a href="${flowPath(other.theme)}">${esc(other.theme)} (${esc(other.title)})</a></li>`,
      )
      .join("")}</ul>
  </article></main>`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: title,
      url: canonical,
      description,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: f.steps.length,
        itemListElement: f.steps.map(([id, concept], i) => {
          const p = byId(id);
          return {
            "@type": "ListItem",
            position: i + 1,
            name: `${p.name}: ${concept}`,
            url: `${SITE_URL}${thinkerPath(p.name)}`,
          };
        }),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: `${f.theme} (${f.title})`,
          item: canonical,
        },
      ],
    },
  ];

  writeHtml(
    join("flows", slug, "index.html"),
    renderPage({ title, description, canonical, jsonLd, bodyHtml }),
  );
}

// 4. Thinkers: dist/thinkers/<slug>/index.html
for (const p of people) {
  const slug = thinkerSlug(p.name);
  const path = thinkerPath(p.name);
  const canonical = `${SITE_URL}${path}`;
  sitemapUrls.push(canonical);

  const title = `${p.name} (${p.date}) — ${p.school} | ${SITE_NAME}`;
  const description = truncateDescription(p.summary);
  const thinkerMaps = chapters.filter((c) => p.id in c.positions);
  const primaryMap = thinkerMaps[0] ?? chapters[0];
  const thinkerFlows = flows
    .map((f) => ({
      flow: f,
      step: f.steps.find(([id]) => id === p.id),
    }))
    .filter((x) => x.step);
  const thinkerLinks = connectionsFor(p.id);

  const bodyHtml = `${siteHeaderHtml()}<main><article class="prerender">
    <img src="/portraits/${p.id}.webp" alt="${esc(p.name)}" width="98" height="98" />
    <h1>${esc(p.name)}</h1>
    <p class="meta">${esc(p.date)} · ${esc(p.tradition)} · ${esc(p.school)}</p>
    <p>${esc(p.summary)}</p>
    <p><a href="${esc(p.url)}" rel="noreferrer">Further reading</a></p>
    <h2>Maps</h2>
    <ul>${thinkerMaps
      .map((c) => `<li><a href="${mapPath(c.title)}">${esc(c.title)}</a></li>`)
      .join("")}</ul>
    ${
      thinkerFlows.length
        ? `<h2>Flows</h2><ul>${thinkerFlows
            .map(
              ({ flow, step }) =>
                `<li><a href="${flowPath(flow.theme)}">${esc(flow.theme)} (${esc(flow.title)})</a> — <strong>${esc(step[1])}</strong>: ${esc(step[2])}</li>`,
            )
            .join("")}</ul>`
        : ""
    }
    ${
      thinkerLinks.length
        ? `<h2>Connections</h2><ul>${thinkerLinks
            .map(([a, b, , note, shared]) => {
              const other = byId(a === p.id ? b : a);
              const rel = shared
                ? "Shared ideas with"
                : a === p.id
                  ? "Influenced"
                  : "Influenced by";
              return `<li>${rel} <a href="${thinkerPath(other.name)}">${esc(other.name)}</a>: ${esc(note)}</li>`;
            })
            .join("")}</ul>`
        : ""
    }
  </article></main>`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      name: title,
      url: canonical,
      description,
      mainEntity: {
        "@type": "Person",
        name: p.name,
        description: p.summary,
        image: `${SITE_URL}/portraits/${p.id}.webp`,
        url: canonical,
        sameAs: p.url,
        knowsAbout: [p.school, p.tradition],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: primaryMap.title,
          item: `${SITE_URL}${mapPath(primaryMap.title)}`,
        },
        { "@type": "ListItem", position: 3, name: p.name, item: canonical },
      ],
    },
  ];

  writeHtml(
    join("thinkers", slug, "index.html"),
    renderPage({
      title,
      description,
      canonical,
      ogType: "profile",
      jsonLd,
      bodyHtml,
    }),
  );
}

// 5. Auto-generated sitemap.xml
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls
  .map(
    (loc) => `  <url>
    <loc>${esc(loc)}</loc>
    <lastmod>${TODAY}</lastmod>
  </url>`,
  )
  .join("\n")}
</urlset>
`;
writeHtml("sitemap.xml", sitemapXml);

// 6. Clean 404.html
const notFoundHtml = `<!doctype html>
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
      <p>The map, flow, or thinker you were looking for isn’t at this address.</p>
      <nav>
        <a class="primary" href="/">Explore the Map</a>
        <a href="${flowPath(flows[0].theme)}">Browse Flows</a>
        <a href="${mapPath(chapters[0].title)}">Foundations</a>
      </nav>
    </main>
  </body>
</html>
`;
writeHtml("404.html", notFoundHtml);

const allDirsReady = dirsReady ?? Promise.all(leafDirsReady);
const writeImmediate = allDirsReady.then(() =>
  Promise.all(immediateWrites.map(([full, html]) => writeFile(full, html, "utf8"))),
);

if (getAssets) {
  const [assets] = await Promise.all([getAssets(), allDirsReady]);
  await Promise.all([
    writeImmediate,
    ...pendingPages.map(([full, html]) =>
      writeFile(full, html.replace("<!--ASSETS-->", assets), "utf8"),
    ),
  ]);
} else {
  await writeImmediate;
}

console.log(
  `Prerendered 1 home, ${allMaps.length} maps, ${flows.length} flows, ${people.length} thinkers, 404.html, and sitemap.xml (${sitemapUrls.length} URLs)`,
);
}

if (
  process.argv[1] &&
  process.argv[1].endsWith("prerender.mjs") &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  await prerender();
}
