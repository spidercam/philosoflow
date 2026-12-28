import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";
import { people, chapters } from "../src/data.ts";
import { fullTimeline } from "../src/timeline-map.ts";
import { flows } from "../src/flows.ts";
import { mapSlug, flowSlug, thinkerSlug } from "../src/slugs.ts";
import { checkGraphSource } from "./build-graph.mjs";

const [stage, metaPath, donePath] = process.argv.slice(2);
if (!stage || !metaPath || !donePath) {
  throw new Error("Usage: build-site.mjs <stage> <meta.json> <esbuild.done>");
}

// Kick off all 215 directory creations on libuv threads immediately so they overlap
// with data/graph verification and esbuild.
for (const sub of ["maps", "flows", "thinkers", "support", "daily", "branches"]) {
  mkdirSync(join(stage, sub), { recursive: true });
}
const dirsReady = Promise.all([
  ...[fullTimeline, ...chapters].map((c) => mkdir(join(stage, "maps", mapSlug(c.title)))),
  ...flows.map((f) => mkdir(join(stage, "flows", flowSlug(f.theme)))),
  ...people.map((p) => mkdir(join(stage, "thinkers", thinkerSlug(p.name)))),
]);

// Run all verification checks on the main thread while mkdirs and esbuild run in parallel.
checkGraphSource();
await import("./check-data.mjs");
await import("./check-graph.mjs");
const { prerender } = await import("./prerender.mjs");

async function waitForMeta() {
  while (!existsSync(donePath)) {
    await new Promise((resolve) => setTimeout(resolve, 2));
  }
  if (readFileSync(donePath, "utf8").trim() !== "0") {
    process.exit(1);
  }
  return JSON.parse(readFileSync(metaPath, "utf8"));
}

function assetTags(meta, entryPoint) {
  for (const [outFile, info] of Object.entries(meta.outputs)) {
    if (info.entryPoint !== entryPoint) continue;
    const toUrl = (file) => "/" + relative(stage, file).replaceAll("\\", "/");
    const preloads = (info.imports ?? [])
      .filter((imp) => imp.kind === "import-statement" && imp.path.endsWith(".js"))
      .map((imp) => toUrl(imp.path));
    const css = info.cssBundle ? [toUrl(info.cssBundle)] : [];
    return [
      `    <script type="module" crossorigin src="${toUrl(outFile)}"></script>`,
      ...preloads.map((href) => `    <link rel="modulepreload" crossorigin href="${href}">`),
      ...css.map((href) => `    <link rel="stylesheet" crossorigin href="${href}">`),
    ].join("\n");
  }
  throw new Error(`Missing esbuild output for ${entryPoint}`);
}

function prepareTemplate(path, devScript) {
  return readFileSync(path, "utf8")
    .replace(new RegExp(`\\s*<script type="module" src="${devScript}"></script>`), "")
    .replace("</head>", "<!--ASSETS-->\n  </head>");
}

const mainTemplate = prepareTemplate("index.html", "/src/main.tsx");

const metaPromise = waitForMeta();

await Promise.all([
  prerender(stage, mainTemplate, async () => assetTags(await metaPromise, "src/main.tsx"), dirsReady),
  ...["support", "daily", "branches"].map(page => metaPromise.then((meta) =>
    writeFile(
      join(stage, page, "index.html"),
      prepareTemplate(`${page}/index.html`, `/src/${page}.tsx`).replace("<!--ASSETS-->", assetTags(meta, `src/${page}.tsx`)),
      "utf8",
    ),
  )),
]);
