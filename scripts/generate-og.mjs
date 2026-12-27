import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { chapters, people } from "../src/data.ts";
import { flows } from "../src/flows.ts";

async function dataUri(path, mime) {
  const bytes = await readFile(resolve(path));
  return `data:${mime};base64,${bytes.toString("base64")}`;
}

const [
  garamond400,
  garamond500,
  garamond500Italic,
  sourceSans,
  templeSvg,
  athensWebp,
  socrates,
  confucius,
  buddha,
  avicenna,
  beauvoir,
] = await Promise.all([
  dataUri(
    "node_modules/@fontsource/eb-garamond/files/eb-garamond-latin-400-normal.woff2",
    "font/woff2",
  ),
  dataUri(
    "node_modules/@fontsource/eb-garamond/files/eb-garamond-latin-500-normal.woff2",
    "font/woff2",
  ),
  dataUri(
    "node_modules/@fontsource/eb-garamond/files/eb-garamond-latin-500-italic.woff2",
    "font/woff2",
  ),
  dataUri(
    "node_modules/@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2",
    "font/woff2",
  ),
  dataUri("public/temple.svg", "image/svg+xml"),
  dataUri("public/athens.webp", "image/webp"),
  dataUri("public/portraits/3.webp", "image/webp"),
  dataUri("public/portraits/57.webp", "image/webp"),
  dataUri("public/portraits/66.webp", "image/webp"),
  dataUri("public/portraits/27.webp", "image/webp"),
  dataUri("public/portraits/53.webp", "image/webp"),
]);

const stats = `${people.length} thinkers\u2002·\u2002${chapters.length} historical maps\u2002·\u2002${flows.length} flows`;

const nodes = [
  { id: "socrates", x: 765, y: 174, r: 64, tone: "#386483", tint: "#d2e3ed", src: socrates },
  { id: "confucius", x: 995, y: 162, r: 62, tone: "#914832", tint: "#f6d9c1", src: confucius },
  { id: "buddha", x: 884, y: 315, r: 69, tone: "#885b16", tint: "#f4dfb8", src: buddha },
  { id: "avicenna", x: 774, y: 456, r: 60, tone: "#476b57", tint: "#dce8d7", src: avicenna },
  { id: "beauvoir", x: 1022, y: 444, r: 62, tone: "#325c6b", tint: "#cde5e4", src: beauvoir },
];

const byNode = Object.fromEntries(nodes.map((n) => [n.id, n]));
const edges = [
  ["socrates", "buddha", "#7598b1"],
  ["socrates", "avicenna", "#72927d"],
  ["confucius", "buddha", "#b87552"],
  ["confucius", "beauvoir", "#b87552"],
  ["buddha", "avicenna", "#b18c4c"],
  ["buddha", "beauvoir", "#668e98"],
  ["avicenna", "beauvoir", "#668e98"],
];

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: "EB Garamond";
    src: url("${garamond400}") format("woff2");
    font-weight: 400;
    font-style: normal;
  }
  @font-face {
    font-family: "EB Garamond";
    src: url("${garamond500}") format("woff2");
    font-weight: 500;
    font-style: normal;
  }
  @font-face {
    font-family: "EB Garamond";
    src: url("${garamond500Italic}") format("woff2");
    font-weight: 500;
    font-style: italic;
  }
  @font-face {
    font-family: "Source Sans 3";
    src: url("${sourceSans}") format("woff2");
    font-weight: 200 900;
    font-style: normal;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1200px;
    height: 630px;
    overflow: hidden;
    background: #faf6eb;
    color: #302c26;
    font-family: "Source Sans 3", sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .card {
    position: relative;
    width: 1200px;
    height: 630px;
    background: #faf6eb;
    overflow: hidden;
  }
  .top-bar {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 10px;
    background: #984426;
    z-index: 5;
  }
  .scenery {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 210px;
    background: url("${athensWebp}") bottom center / 100% auto no-repeat;
    opacity: 0.28;
    -webkit-mask-image: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.7) 55%, #000 100%);
    mask-image: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.7) 55%, #000 100%);
    z-index: 1;
  }
  .frame {
    position: absolute;
    inset: 28px;
    border: 1.5px solid #d6cbb8;
    z-index: 2;
    pointer-events: none;
  }
  .left {
    position: absolute;
    top: 86px;
    left: 84px;
    width: 530px;
    z-index: 3;
  }
  .temple {
    display: block;
    width: 68px;
    height: 68px;
    margin-bottom: 24px;
  }
  .brand {
    font-family: "EB Garamond", Georgia, serif;
    font-weight: 500;
    font-size: 96px;
    line-height: 0.96;
    letter-spacing: -0.035em;
    color: #302c26;
    margin-bottom: 24px;
  }
  .brand i {
    font-style: italic;
    color: #984426;
  }
  .subtitle {
    font-family: "EB Garamond", Georgia, serif;
    font-weight: 400;
    font-size: 32px;
    line-height: 1.2;
    color: #5b5247;
    margin-bottom: 28px;
  }
  .rule {
    width: 472px;
    height: 1.5px;
    background: #d6cbb8;
    margin-bottom: 28px;
  }
  .tagline {
    font-size: 24px;
    font-weight: 500;
    line-height: 1.35;
    color: #302c26;
    margin-bottom: 8px;
  }
  .stats {
    font-size: 22px;
    font-weight: 400;
    line-height: 1.35;
    color: #6b6155;
  }
  .domain {
    position: absolute;
    left: 84px;
    bottom: 86px;
    font-size: 21px;
    font-weight: 600;
    letter-spacing: 0.005em;
    color: #984426;
    z-index: 3;
  }
  .graph {
    position: absolute;
    inset: 0;
    z-index: 3;
  }
  .node {
    position: absolute;
    border-radius: 50%;
    padding: 4px;
    background: #faf6eb;
    transform: translate(-50%, -50%);
    box-shadow: 0 4px 14px rgba(48, 44, 38, 0.08);
  }
  .node-inner {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .node img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    mix-blend-mode: multiply;
  }
</style>
</head>
<body>
  <div class="card">
    <div class="top-bar"></div>
    <div class="scenery"></div>
    <div class="frame"></div>
    <div class="left">
      <img class="temple" src="${templeSvg}" alt="" />
      <h1 class="brand">Philoso<i>flow</i></h1>
      <p class="subtitle">From antiquity to modern thought</p>
      <div class="rule"></div>
      <p class="tagline">Interactive maps &amp; illustrated timelines</p>
      <p class="stats">${stats}</p>
    </div>
    <div class="domain">www.philosoflow.org</div>
    <svg class="graph" width="1200" height="630" viewBox="0 0 1200 630">
      ${edges
        .map(([a, b, color]) => {
          const na = byNode[a];
          const nb = byNode[b];
          return `<line x1="${na.x}" y1="${na.y}" x2="${nb.x}" y2="${nb.y}" stroke="${color}" stroke-width="2.5" />`;
        })
        .join("\n      ")}
    </svg>
    ${nodes
      .map(
        (n) => `<div class="node" style="left:${n.x}px;top:${n.y}px;width:${n.r * 2}px;height:${n.r * 2}px;border:3.5px solid ${n.tone};z-index:4;">
      <div class="node-inner" style="background:${n.tint};">
        <img src="${n.src}" alt="" />
      </div>
    </div>`,
      )
      .join("\n    ")}
  </div>
</body>
</html>`;

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const outPath = resolve("public/og-image.png");
  await page.screenshot({ path: outPath, type: "png" });
  try {
    execFileSync("python3", [
      "-c",
      `from PIL import Image; p = ${JSON.stringify(outPath)}; Image.open(p).convert("RGB").quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG).save(p, optimize=True, compress_level=9)`,
    ]);
  } catch {
    // Keep uncompressed PNG if Python/Pillow is unavailable
  }
  console.log(`Generated public/og-image.png (${stats})`);
} finally {
  await browser.close();
}
