import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { mkdir } from "node:fs/promises";
import { join, relative } from "node:path";
import { chapters, people } from "../src/data.ts";
import { flows } from "../src/flows.ts";
import { flowSlug, mapSlug, thinkerSlug } from "../src/slugs.ts";
import { fullTimeline } from "../src/timeline-map.ts";
import { branches } from "../src/traditions.ts";
import { checkGraphSource } from "./build-graph.mjs";

const [stage, metaPath, donePath] = process.argv.slice(2);
if (!stage || !metaPath || !donePath) {
  throw new Error("Usage: build-site.mjs <stage> <meta.json> <esbuild.done>");
}

// Kick off all directory creations on libuv threads immediately so they overlap
// with data/graph verification and esbuild.
for (const sub of ["about", "maps", "flows", "thinkers", "support", "discover", "daily", "branches"]) {
  mkdirSync(join(stage, sub), { recursive: true });
}
const dirsReady = Promise.all([
  ...[fullTimeline, ...chapters].map((c) => mkdir(join(stage, "maps", mapSlug(c.title)))),
  ...flows.map((f) => mkdir(join(stage, "flows", flowSlug(f.theme)))),
  ...people.map((p) => mkdir(join(stage, "thinkers", thinkerSlug(p.name)))),
  ...branches.map((b) => mkdir(join(stage, "branches", b.id))),
]);

// Run all verification checks on the main thread while mkdirs and esbuild run in parallel.
checkGraphSource();
await import("./check-data.mjs");
await import("./check-graph.mjs");
const { prerender } = await import("./prerender.mjs");

async function waitForMeta(timeoutMs = 60_000) {
  const deadline = Date.now() + timeoutMs;
  while (!existsSync(donePath)) {
    if (Date.now() > deadline) {
      throw new Error(`Timed out waiting for esbuild after ${timeoutMs}ms`);
    }
    await new Promise((resolve) => setTimeout(resolve, 2));
  }
  if (readFileSync(donePath, "utf8").trim() !== "0") {
    process.exit(1);
  }
  return JSON.parse(readFileSync(metaPath, "utf8"));
}

function assetTags(meta, entryPoint, { cssOnly = false } = {}) {
  for (const [outFile, info] of Object.entries(meta.outputs)) {
    if (info.entryPoint !== entryPoint) continue;
    const toUrl = (file) => "/" + relative(stage, file).replaceAll("\\", "/");
    const css = info.cssBundle ? [toUrl(info.cssBundle)] : [];
    const cssTags = css.map((href) => `<link rel="stylesheet" crossorigin href="${href}">`);
    if (cssOnly) return cssTags.join("\n");
    // Empty shared chunks need no preload tag on every prerendered page.
    const preloads = (info.imports ?? [])
      .filter((imp) => imp.kind === "import-statement" && imp.path.endsWith(".js") && meta.outputs[imp.path]?.bytes)
      .map((imp) => toUrl(imp.path));
    return [
      ...cssTags,
      `<script type="module" crossorigin src="${toUrl(outFile)}"></script>`,
      ...preloads.map((href) => `<link rel="modulepreload" crossorigin href="${href}">`),
    ].join("\n");
  }
  throw new Error(`Missing esbuild output for ${entryPoint}`);
}

function prepareTemplate(path, devScript) {
  return readFileSync(path, "utf8")
    .replace(new RegExp(`\\s*<script type="module" src="${devScript}"></script>`), "")
    .replace("</head>", "<!--ASSETS-->\n  </head>");
}

const templates = {
  main: prepareTemplate("index.html", "/src/main.tsx"),
  branches: prepareTemplate("branches/index.html", "/src/branches.tsx"),
  daily: prepareTemplate("daily/index.html", "/src/daily.tsx"),
  discover: prepareTemplate("discover/index.html", "/src/discover.tsx"),
  support: prepareTemplate("support/index.html", "/src/support.tsx"),
};

const metaPromise = waitForMeta();

await prerender(
  stage,
  templates,
  async (entryPoint) => {
    const cssOnly = entryPoint.endsWith(":css");
    return assetTags(await metaPromise, cssOnly ? entryPoint.slice(0, -4) : entryPoint, { cssOnly });
  },
  dirsReady,
);
