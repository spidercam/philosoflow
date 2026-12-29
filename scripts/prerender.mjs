import { historyByBranch, workUrl } from "../src/branch-history.ts";
import { bankLabels, developments } from "../src/developments.ts";
import { connectionsFor } from "../src/graph.ts";
import { mkdirSync, readFileSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { pathToFileURL } from "node:url";
import { people, chapters, byId } from "../src/data.ts";
import { fullTimeline } from "../src/timeline-map.ts";
import { flows } from "../src/flows.ts";
import { reading } from "../src/reading.ts";
import { journeys } from "../src/journeys.ts";
import { branches, relatedBranches } from "../src/traditions.ts";
import { questions } from "../src/branch-questions.ts";
import { contrasts, trails } from "../src/branch-journeys.ts";

const allMaps = [fullTimeline, ...chapters];
const branchById = new Map(branches.map((b) => [b.id, b]));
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
  branchPath,
  truncateDescription,
} from "../src/slugs.ts";

function parseIsoYears(dateStr) {
  const s = dateStr.trim();
  const bceRange = s.match(/^(?:c\.\s*)?(\d{1,4})[–-](\d{1,4})\s*BCE$/);
  if (bceRange) {
    return {
      birthDate: "-" + bceRange[1].padStart(4, "0"),
      deathDate: "-" + bceRange[2].padStart(4, "0"),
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
  if (diedBce) return { deathDate: "-" + diedBce[1].padStart(4, "0") };
  const diedCe = s.match(/^d\.\s*(\d{1,4})(?:\s*CE)?$/);
  if (diedCe) return { deathDate: diedCe[1].padStart(4, "0") };
  return {};
}

export async function prerender(
  DIST = "dist",
  templatesArg = null,
  getAssets = null,
  dirsReady = null,
) {
  const templates =
    typeof templatesArg === "string"
      ? {
          main: templatesArg,
          branches: readFileSync(join(DIST, "branches", "index.html"), "utf8"),
          daily: readFileSync(join(DIST, "daily", "index.html"), "utf8"),
          support: readFileSync(join(DIST, "support", "index.html"), "utf8"),
        }
      : templatesArg ?? {
          main: readFileSync(join(DIST, "index.html"), "utf8"),
          branches: readFileSync(join(DIST, "branches", "index.html"), "utf8"),
          daily: readFileSync(join(DIST, "daily", "index.html"), "utf8"),
          support: readFileSync(join(DIST, "support", "index.html"), "utf8"),
        };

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
    for (const sub of ["maps", "flows", "thinkers", "branches", "daily", "support"]) {
      const full = join(DIST, sub);
      dirs.add(full);
      mkdirSync(full, { recursive: true });
    }
  }

  function writeHtml(relPath, html, entryPoint = "src/main.tsx") {
    const full = join(DIST, relPath);
    if (!dirsReady) {
      const dir = dirname(full);
      if (!dirs.has(dir)) {
        dirs.add(dir);
        leafDirsReady.push(mkdir(dir, { recursive: true }));
      }
    }
    if (getAssets && relPath !== "sitemap.xml" && relPath !== "404.html") {
      pendingPages.push([full, html, entryPoint]);
    } else {
      immediateWrites.push([full, html]);
    }
  }

  function renderPage({
    template = templates.main,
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
      ? jsonLdScript({ "@context": "https://schema.org", "@graph": jsonLd.map(({ "@context": _, ...entity }) => entity) })
      : jsonLd ? jsonLdScript(jsonLd) : "";
    if (ldBlock) {
      html = html.replace("</head>", `    ${ldBlock}\n  </head>`);
    }

    html = html.replace(
      '<div id="root"></div>',
      `<div id="root">${bodyHtml}</div>`,
    );
    // Keep all guide text in the static export. Strip template indentation
    // and optional slashes on HTML void elements, preserving inline spaces.
    return html.replace(/\n +(?=<)/g, "\n")
      .replace(/<(meta|link|img)( [^>]*?) \/>/g, "<$1$2>")
      .replace(/<head>[\s\S]*?<\/head>/, head => head.replace(/>\n</g, "><"));
  }

  function siteHeaderHtml() {
    const iconSpace = '<svg class="lucide" aria-hidden="true"></svg>';
    return `<header class="site-header"><a class="brand" href="/"><img src="/temple.svg" alt="" /><span>Philoso<i>flow</i></span></a><nav class="site-nav"><a href="/">${iconSpace}Map</a><a href="${flowPath(flows[0].theme)}">${iconSpace}Flows</a><a href="/branches/">Branches</a><a href="/daily/">Daily</a><a href="/support/">Support</a></nav><div class="site-actions"></div></header>`;
  }

  // Precompute thinker -> branches index for rich internal linking.
  const branchesByThinker = new Map();
  for (const b of branches) {
    const ids = new Set(b.thinkers ?? []);
    for (const item of [...b.sources, ...b.offshoots]) {
      for (const id of item.thinkers ?? []) ids.add(id);
    }
    for (const id of ids) {
      if (!branchesByThinker.has(id)) branchesByThinker.set(id, []);
      branchesByThinker.get(id).push(b);
    }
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
    <h2>Branches of Thought (${branches.length})</h2>
    <p><a href="/branches/">Explore all ${branches.length} branches of philosophy</a> across metaphysics, epistemology, ethics, political philosophy, and logic.</p>
    <h2>Guided Journeys</h2>
    <ul>${journeys
      .map(
        (j) =>
          `<li><strong>${esc(j.question)}</strong> ${esc(j.start)} (${j.steps
            .map(([id]) => {
              const p = byId(id);
              return `<a href="${thinkerPath(p.name)}">${esc(p.name)}</a>`;
            })
            .join(" → ")})</li>`,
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
          {
            "@type": "CollectionPage",
            name: "Branches of thought",
            url: `${SITE_URL}/branches/`,
          },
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
    <h1>${esc(f.theme)} (${esc(f.title)}) — ${esc(f.question)}</h1>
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
    const guide = reading[p.id];
    const thinkerBranches = branchesByThinker.get(p.id) ?? [];
    const isoYears = parseIsoYears(p.date);

    const bodyHtml = `${siteHeaderHtml()}<main><article class="prerender">
    <img src="/portraits/${p.id}.webp" alt="${esc(p.name)}" width="98" height="98" />
    <h1>${esc(p.name)}</h1>
    <p class="meta">${esc(p.date)} · ${esc(p.tradition)} · ${esc(p.school)}</p>
    <p>${esc(p.summary)}</p>
    ${
      guide
        ? `<h2>Reading Guide</h2><p><strong>${esc(guide[0])}</strong> — ${esc(guide[1])}</p>`
        : ""
    }
    <p><a href="${esc(p.url)}" rel="noreferrer">Further reading</a></p>
    <h2>Maps</h2>
    <ul>${thinkerMaps
      .map((c) => `<li><a href="${mapPath(c.title)}">${esc(c.title)}</a></li>`)
      .join("")}</ul>
    ${
      thinkerBranches.length
        ? `<h2>Branches of Thought</h2><ul>${thinkerBranches
            .map(
              (b) =>
                `<li><a href="${branchPath(b.id)}">${esc(b.name)}</a> (${esc(b.category)}) — ${esc(questions[b.id])}</li>`,
            )
            .join("")}</ul>`
        : ""
    }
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
          ...isoYears,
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

  // 5. Branches index: dist/branches/index.html
  {
    const canonical = `${SITE_URL}/branches/`;
    const title = `Branches of thought · ${SITE_NAME}`;
    const description = `Explore ${branches.length} branches of thought across metaphysics, epistemology, ethics, political and social philosophy, and logic.`;
    const bodyHtml = `${siteHeaderHtml()}<main><article class="prerender">
    <h1>Branches of thought</h1>
    <p>${esc(description)}</p>
    ${flows
      .map((f) => {
        const group = branches
          .filter((b) => b.category === f.theme)
          .sort((a, b) => a.name.localeCompare(b.name, "en"));
        return `<h2>${esc(f.theme)} (${esc(f.title)})</h2><p>${esc(f.question)}</p><ul>${group
          .map(
            (b) =>
              `<li><a href="${branchPath(b.id)}"><strong>${esc(b.name)}</strong></a> — ${esc(questions[b.id])}</li>`,
          )
          .join("")}</ul>`;
      })
      .join("")}
    <h2>Guided Branch Journeys</h2>
    <ul>${trails
      .map(
        (t) =>
          `<li><a href="${branchPath(t.steps[0])}?journey=${esc(t.id)}"><strong>${esc(t.question)}</strong></a> (${t.steps
            .map((id) => esc(branchById.get(id).name))
            .join(" → ")})</li>`,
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
          numberOfItems: branches.length,
          itemListElement: branches.map((b, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: b.name,
            url: `${SITE_URL}${branchPath(b.id)}`,
          })),
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Branches of thought", item: canonical },
        ],
      },
    ];

    writeHtml(
      join("branches", "index.html"),
      renderPage({
        template: templates.branches,
        title,
        description,
        canonical,
        jsonLd,
        bodyHtml,
      }),
      "src/branches.tsx",
    );
  }

  // 6. Individual branches: dist/branches/<id>/index.html
  for (const b of branches) {
    const path = branchPath(b.id);
    const canonical = `${SITE_URL}${path}`;
    sitemapUrls.push(canonical);

    const flow = flows.find((f) => f.theme === b.category);
    const prompt = questions[b.id];
    const title = `${b.name} — ${b.category} (${flow.title}) | ${SITE_NAME}`;
    const description = truncateDescription(`${prompt} ${b.note}`);
    const branchThinkers = (b.thinkers ?? []).map((id) => byId(id));
    const guide = branchThinkers.length ? reading[branchThinkers[0].id] : null;
    const branchContrasts = contrasts.filter(([x, y]) => x === b.id || y === b.id);
    const related = relatedBranches(b);
    const guideSteps = developments[b.id];
    const { work } = historyByBranch.get(b.id);
    const labels = bankLabels(b.id);
    const relation = item => " · " + esc(guideSteps.relations[item.name]);

    const bodyHtml = `${siteHeaderHtml()}<main><article class="prerender">
    <p class="meta">${esc(b.category)} · ${esc(flow.title)} · ${esc(b.theme ?? "")}</p>
    <h1>${esc(b.name)}</h1>
    <p><strong>${esc(prompt)}</strong></p>
    <p>${esc(b.note)}</p>
    <p>${esc(work[1])} · ${esc(work[2])}, <a href="${esc(workUrl(work))}">${esc(work[3])}${work[4] ? "" : " (WorldCat)"}</a></p>
    <h2>${esc(guideSteps.kind)} · How this idea developed</h2>
      <ol>${guideSteps.steps.map(([title, text]) => `<li><strong>${esc(title)}</strong> ${esc(text)}</li>`).join("")}</ol>
      <h2>What changed in ${esc(b.name)}?</h2>
      <dl>${Object.entries(guideSteps.changes).map(([label,text]) => `<dt>${esc(label)}</dt><dd>${esc(text)}</dd>`).join("")}</dl>
    <h2>${esc(labels[0])}</h2>
    <ul>${b.sources
      .map(
        (s) =>
          `<li><strong>${esc(s.name)}${relation(s)}</strong>${s.theme ? ` (${esc(s.theme)})` : ""}: ${esc(s.note)}</li>`,
      )
      .join("")}</ul>
    <h2>${esc(labels[1])}</h2>
    <ul>${b.offshoots
      .map(
        (o) =>
          `<li><strong>${esc(o.name)}${relation(o)}</strong>${o.theme ? ` (${esc(o.theme)})` : ""}: ${esc(o.note)}</li>`,
      )
      .join("")}</ul>
    ${
      branchThinkers.length
        ? `<h2>Key Thinkers</h2><ul>${branchThinkers
            .map(
              (p) =>
                `<li><a href="${thinkerPath(p.name)}">${esc(p.name)}</a> (${esc(p.date)}) — ${esc(p.school)}</li>`,
            )
            .join("")}</ul>`
        : ""
    }
    ${
      guide
        ? `<h2>Reading Guide</h2><p><strong>${esc(guide[0])}</strong> — ${esc(guide[1])}</p>`
        : ""
    }
    ${
      branchContrasts.length
        ? `<h2>Comparisons</h2><ul>${branchContrasts
            .map(([x, y, text]) => {
              const other = branchById.get(x === b.id ? y : x);
              return `<li><a href="${branchPath(other.id)}">${esc(b.name)} vs ${esc(other.name)}</a>: ${esc(text)}</li>`;
            })
            .join("")}</ul>`
        : ""
    }
    <h2>Related Branches</h2>
    <ul>${related
      .map(
        (r) =>
          `<li><a href="${branchPath(r.id)}">${esc(r.name)}</a> — ${esc(questions[r.id])}</li>`,
      )
      .join("")}</ul>
    <p><a href="${esc(b.reading[1])}" rel="noreferrer">Further reading: ${esc(b.reading[0])}</a></p>
  </article></main>`;

    const jsonLd = [
      {
        "@context": "https://schema.org",
        "@type": "DefinedTerm",
        name: b.name,
        description: b.note,
        url: canonical,
        inDefinedTermSet: {
          "@type": "DefinedTermSet",
          name: `${SITE_NAME} Branches of Thought`,
          url: `${SITE_URL}/branches/`,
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
            name: "Branches of thought",
            item: `${SITE_URL}/branches/`,
          },
          { "@type": "ListItem", position: 3, name: b.name, item: canonical },
        ],
      },
    ];

    writeHtml(
      join("branches", b.id, "index.html"),
      renderPage({
        template: templates.branches,
        title,
        description,
        canonical,
        ogType: "article",
        jsonLd,
        bodyHtml,
      }),
      "src/branches.tsx",
    );
  }

  // 7. Daily game: dist/daily/index.html
  {
    const canonical = `${SITE_URL}/daily/`;
    const title = `The Symposium — Daily philosophy game · ${SITE_NAME}`;
    const description =
      "Five ideas, five mystery thinkers. Match each idea to a philosopher in a new illustrated quiz every day.";
    const bodyHtml = `${siteHeaderHtml()}<main><article class="prerender">
    <h1>The Symposium — Daily philosophy game</h1>
    <p>${esc(description)}</p>
    <p>Test your knowledge of philosophers from antiquity to modern thought in a new five-round daily quiz with optional hints and local streak tracking.</p>
    <p><a href="/">Explore the Philosophy Map</a> · <a href="/branches/">Browse Branches of Thought</a></p>
  </article></main>`;

    const jsonLd = [
      {
        "@context": "https://schema.org",
        "@type": "WebApplication",
        name: "The Symposium — Daily philosophy game",
        url: canonical,
        description,
        applicationCategory: "GameApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "The Symposium", item: canonical },
        ],
      },
    ];

    writeHtml(
      join("daily", "index.html"),
      renderPage({
        template: templates.daily,
        title,
        description,
        canonical,
        jsonLd,
        bodyHtml,
      }),
      "src/daily.tsx",
    );
  }

  // 8. Support page: dist/support/index.html
  {
    const canonical = `${SITE_URL}/support/`;
    const title = `Support ${SITE_NAME}`;
    const description =
      "Support Philosoflow and help cover domain, hosting, and ongoing maintenance costs.";
    const bodyHtml = `${siteHeaderHtml()}<main><article class="prerender">
    <h1>Support Philosoflow</h1>
    <p>${esc(description)}</p>
    <p><a href="/">Return to the Philosophy Map</a></p>
  </article></main>`;

    writeHtml(
      join("support", "index.html"),
      renderPage({
        template: templates.support,
        title,
        description,
        canonical,
        bodyHtml,
      }),
      "src/support.tsx",
    );
  }

  // 9. Auto-generated sitemap.xml
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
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
  writeHtml("sitemap.xml", sitemapXml);

  // 10. Clean 404.html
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
  writeHtml("404.html", notFoundHtml);

  const allDirsReady = dirsReady ?? Promise.all(leafDirsReady);
  const writeImmediate = allDirsReady.then(() =>
    Promise.all(immediateWrites.map(([full, html]) => writeFile(full, html, "utf8"))),
  );

  if (getAssets) {
    const entryPoints = [...new Set(pendingPages.map(([, , ep]) => ep))];
    const [assetEntries] = await Promise.all([
      Promise.all(entryPoints.map(async (ep) => [ep, await getAssets(ep)])),
      allDirsReady,
    ]);
    const assetsByEntry = new Map(assetEntries);
    await Promise.all([
      writeImmediate,
      ...pendingPages.map(([full, html, ep]) =>
        writeFile(full, html.replace("<!--ASSETS-->", assetsByEntry.get(ep)), "utf8"),
      ),
    ]);
  } else {
    await writeImmediate;
  }

  console.log(
    `Prerendered 1 home, ${allMaps.length} maps, ${flows.length} flows, ${people.length} thinkers, ${branches.length + 1} branch pages, daily, support, 404.html, and sitemap.xml (${sitemapUrls.length} URLs)`,
  );
}

if (
  process.argv[1] &&
  process.argv[1].endsWith("prerender.mjs") &&
  pathToFileURL(process.argv[1]).href === import.meta.url
) {
  await prerender();
}
