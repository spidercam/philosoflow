import assert from "node:assert/strict";
import { resolve, sep } from "node:path";
import { chromium, firefox, webkit } from "playwright";
import { debates, historyByBranch, workUrl } from "../src/branch-history.ts";
import { byId, links, people } from "../src/data.ts";
import { developments } from "../src/developments.ts";
import { thinkerPath } from "../src/slugs.ts";
import { localDay, puzzle } from "../src/symposium.ts";
import { branches } from "../src/traditions.ts";

// Firefox and WebKit omit a 0px Y value, serializing translate(36px, 0px) as translate(36px).
function parseWorldTransform(transform) {
  const match = transform.match(/translate\(([-\d.]+)px(?:,\s*([-\d.]+)px)?\)(?:\s*scale\(([-\d.]+)\))?/);
  return match ? [Number(match[1]), Number(match[2] ?? 0), match[3] == null ? null : Number(match[3])] : null;
}

for (const engine of process.env.ALL_BROWSERS ? [chromium, firefox, webkit] : [chromium]) {
  console.log("Testing", engine.name());
  const browser = await engine.launch();
  try {
    const context = await browser.newContext();
    const page = await context.newPage();
    page.setDefaultTimeout(6000);
    const root = resolve("dist");
    await context.route("**/*", (route) => {
      const url = new URL(route.request().url());
      if (url.origin !== "https://site.test") return route.abort();
      const file = resolve(
        root,
        "." + decodeURIComponent(url.pathname),
        url.pathname.endsWith("/") ? "index.html" : "",
      );
      if (!file.startsWith(root + sep)) return route.abort();
      return route.fulfill({ path: file });
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    // Page-specific actions must not move the primary navigation.
    const positions = new Map();
    for (const route of ["/", "/branches/", "/daily/", "/discover/", "/support/"]) {
      await page.goto("https://site.test" + route);
      await page.locator(".site-actions button").first().waitFor();
      const primary = page.locator(".site-nav > a:nth-child(-n+3)");
      assert.deepEqual(await primary.allTextContents(), ["Map", "Branches", "Flows"]);
      const icons = await primary.locator("svg").evaluateAll((items) => items.map((item) => item.innerHTML));
      assert.equal(new Set(icons).size, 3, "Map, Branches and Flows need distinct icons");
      for (const width of [390, 835, 1024, 1280]) {
        await page.setViewportSize({ width, height: 800 });
        await page.locator(".more-toggle").waitFor({ state: width <= 580 ? "visible" : "detached" });
        const boxes = await page
          .locator(".site-header, .site-header .brand, .site-nav > *, .site-actions > *")
          .evaluateAll(async (items) => {
            await document.fonts.ready;
            return items.map((item) => {
              const { x, y, width, height } = item.getBoundingClientRect();
              return [x, y, width, height].map(Math.round);
            });
          });
        if (route === "/") positions.set(width, boxes);
        else assert.deepEqual(boxes, positions.get(width), route + " header at " + width);
      }
    }
    await page.getByRole("link", { name: "Discover", exact: true }).click();
    const starters = page.locator(".starters");
    const shuffle = page.getByRole("button", { name: "Shuffle" });
    await shuffle.waitFor();
    for (const width of [390, 835, 1280]) {
      await page.setViewportSize({ width, height: 720 });
      await shuffle.scrollIntoViewIfNeeded();
      const cards = starters.locator("button");
      const layout = () =>
        cards.evaluateAll((items) =>
          items.map((item) => {
            const { x, y, width, height } = item.getBoundingClientRect();
            return [x, y, width, height];
          }),
        );
      const before = await layout();
      const names = await starters.textContent();
      await shuffle.click();
      await page.waitForFunction((old) => document.querySelector(".starters").textContent !== old, names);
      assert.deepEqual(await layout(), before, `Shuffle moved cards at ${width}px`);
    }
    await page.setViewportSize({ width: 1280, height: 800 });
    const picker = page.getByRole("combobox");
    for (const term of ["Stoicism", "Plato", "Meditations"]) {
      await picker.fill(term);
      await picker.press("Enter");
      await page.getByRole("button", { name: `Remove ${term}`, exact: true }).waitFor();
    }
    assert.equal(await page.locator(".picker button").count(), 3);
    assert.equal(await page.locator("article").count(), 0);
    await page.reload();
    await page.getByRole("button", { name: "Find books" }).click();
    await page.locator("article").first().waitFor();
    assert.equal(await page.getByRole("heading", { name: "Meditations", exact: true }).count(), 0);
    const discoverAmazon = page.locator("article .amazon-link").first();
    await discoverAmazon.waitFor();
    assert.match(await discoverAmazon.getAttribute("href"), /[?&]tag=philosoflow-20$/);
    assert.match(
      await page.locator(".discover > small").textContent(),
      /As an Amazon Associate I earn from qualifying purchases\./,
    );
    await page.getByRole("checkbox").check();
    await page.reload();
    await page.getByRole("button", { name: "Remove Plato" }).waitFor();
    assert(await page.getByRole("checkbox").isChecked());
    await page.locator("article").first().waitFor();
    await picker.press("Backspace");
    assert.equal(await page.locator(".picker button").count(), 2);
    assert.equal(await page.locator("article").count(), 0);
    await picker.press("Enter");
    await page.locator("article").first().waitFor();
    await page.getByRole("button", { name: "Clear all" }).click();
    await page.getByText("Starting points").waitFor();
    assert.equal(new URL(page.url()).search, "");
    await page.goto("https://site.test/");
    await page.locator(".map.full-timeline").waitFor();
    const worldTransform = async () =>
      parseWorldTransform(await page.locator(".world").evaluate((el) => el.style.transform));
    const initialTransform = await worldTransform();
    assert.ok(initialTransform?.[2] != null, "Full Timeline should set a world transform");
    await page.locator(".map .node").filter({ hasText: "Jeremiah" }).click();
    await page.getByRole("button", { name: "Focus map" }).click();
    await page.getByRole("button", { name: "Exit focus · Jeremiah" }).click();
    await page.locator(".map.full-timeline").waitFor();
    await page.waitForFunction(
      ([expectedX, expectedY]) => {
        const match = document
          .querySelector(".world")
          ?.style.transform.match(/translate\(([-\d.]+)px(?:,\s*([-\d.]+)px)?\)/);
        return match && Math.abs(Number(match[1]) - expectedX) < 1 && Math.abs(Number(match[2] ?? 0) - expectedY) < 1;
      },
      [initialTransform[0], initialTransform[1]],
    );
    const slider = page.getByRole("slider", { name: "Pan timeline" });
    const timelineProgress = async () => Number(await slider.getAttribute("aria-valuenow"));
    await page.getByRole("button", { name: "Later thinkers" }).click();
    await page.waitForFunction(
      () => Number(document.querySelector("[aria-label='Pan timeline']")?.getAttribute("aria-valuenow")) > 0,
    );
    assert.ok((await timelineProgress()) > 0);
    await slider.press("End");
    assert.equal(await slider.getAttribute("aria-valuenow"), "100");
    await slider.press("Home");
    assert.equal(await slider.getAttribute("aria-valuenow"), "0");
    const thumb = await page.locator(".timeline-thumb").boundingBox();
    await page.mouse.move(thumb.x + thumb.width - 4, thumb.y + thumb.height / 2);
    await page.mouse.down();
    assert.equal(await slider.getAttribute("aria-valuenow"), "0");
    await page.mouse.move(thumb.x + 200, thumb.y + thumb.height / 2);
    await page.mouse.up();
    await page.waitForFunction(
      () => Number(document.querySelector("[aria-label='Pan timeline']")?.getAttribute("aria-valuenow")) > 0,
    );
    assert.ok((await timelineProgress()) > 0);
    await page.goto("https://site.test/maps/foundations/");
    await page.getByRole("button", { name: "Search thinkers… ⌘K" }).click();
    const search = page.getByRole("searchbox");
    await search.waitFor();
    assert(await search.evaluate((input) => input === document.activeElement));
    await search.fill("Kant");
    await search.press("Escape");
    assert.equal(await search.inputValue(), "");
    assert.equal(await page.locator("dialog[open]").count(), 1);
    const scopes = page.getByRole("group", { name: "Result type" });
    await scopes.getByRole("button", { name: "Maps" }).click();
    await search.press("ArrowUp");
    assert.ok(await page.locator("#results").evaluate((list) => list.scrollTop > 0));
    assert.equal(await page.locator("dialog[open]").evaluate((dialog) => dialog.scrollTop), 0);
    await search.fill("Aristotle");
    await page.getByRole("button", { name: /Show all results/ }).click();
    assert.equal(await page.locator("#results").evaluate((list) => list.scrollTop), 0);
    await page
      .getByRole("option", { name: /Aristotle/ })
      .first()
      .waitFor();
    await search.press("Enter");
    await page.waitForURL("**/thinkers/aristotle/");
    await page.goBack();
    await page.waitForURL("**/maps/foundations/");
    await page.locator("dialog[open]").waitFor({ state: "hidden" });
    await page.goForward();
    await page.locator("dialog[open]").getByText("Aristotle", { exact: true }).first().waitFor();
    await page.reload();
    await page.locator("dialog[open]").waitFor();
    await page.goto("https://site.test/#justice");
    await page.waitForURL("**/flows/justice/");
    const button = (name) => page.getByRole("button", { name, exact: true });
    const heading = (name) => page.locator("dialog").getByRole("heading", { name, exact: true }).first().waitFor();
    const panel = page.locator("dialog[open]");
    const audit = async () => {
      if (engine !== chromium) return;
      await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {}))));
      if (!(await page.evaluate(() => !!window.axe)))
        await page.addScriptTag({ path: "node_modules/axe-core/axe.min.js" });
      const violations = await page.evaluate(async () =>
        (
          await window.axe.run({ runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] } })
        ).violations.map((v) => [v.id, v.nodes[0].target, v.nodes[0].failureSummary]),
      );
      assert.deepEqual(violations, []);
    };
    for (const width of [390, 1280]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto("https://site.test/maps/philosophy-in-rome/");
      await button("Search thinkers… ⌘K").click();
      await button("Recently added").click();
      assert.equal(await panel.getByRole("option").count(), 12);
      const newest = people.reduce((a, b) => (a.id > b.id ? a : b));
      await search.fill(newest.name);
      await search.press("Enter");
      await page.waitForURL("**" + thinkerPath(newest.name));
      for (const slug of ["musonius-rufus", "epictetus", "musonius-rufus"]) {
        await page.goto("https://site.test/thinkers/" + slug + "/");
        await button("Compare").waitFor();
      }
      await page.goto("https://site.test/?panel=search");
      await button("Recently viewed").click();
      const viewed = panel.getByRole("option");
      assert.match(await viewed.first().innerText(), /Musonius Rufus/);
      assert.match(await viewed.nth(1).innerText(), /Epictetus/);
      assert.equal(await viewed.filter({ hasText: "Musonius Rufus" }).count(), 1);
      await audit();
      await button("Compare last two").click();
      await heading("How do we learn to live well?");
      await button("Swap thinkers").click();
      assert.equal(await page.getByLabel("First thinker").inputValue(), "105");
      await panel.getByText("Where they agree").waitFor();
      await panel.getByLabel("Featured comparisons").selectOption({ index: 2 });
      await heading("Do we need anger?");
      await panel.getByText("Where they differ").waitFor();
      await audit();
      await page.goto("https://site.test/branches/idealism/");
      const hit = page.locator(".river-hit").nth(1);
      await hit.scrollIntoViewIfNeeded();
      const point = await hit.evaluate((path) => {
        const p = path.getPointAtLength(36).matrixTransform(path.getScreenCTM());
        return { x: p.x, y: p.y };
      });
      await page.mouse.click(point.x, point.y);
      await page.waitForURL("**/branches/idealism/#empiricism");
      await page
        .locator(".exchange")
        .getByRole("link", { name: /Second Analogy/ })
        .waitFor();
      await page.locator(".sources button").first().press("Enter");
      await page.waitForURL("**/branches/idealism/#rationalism");
      await page.goBack();
      await page
        .locator(".exchange")
        .getByRole("link", { name: /David Hume/ })
        .waitFor();
    }
    await page.getByRole("link", { name: "Genealogies", exact: true }).click();
    const player = page.getByRole("region", { name: "Idea genealogies" });
    await player.waitFor();
    await player.getByRole("button", { name: /Immanuel Kant/ }).click();
    await player.getByRole("link", { name: "Political liberty" }).click();
    await page.waitForURL("**/branches/?concept=liberty&stop=2");
    await page.reload();
    await player.locator("[aria-current=step]").filter({ hasText: "Immanuel Kant" }).waitFor();
    await audit();
    await page.goBack();
    await page.waitForURL("**/branches/?concept=freedom&stop=3");
    await page.setViewportSize({ width: 320, height: 844 });
    await player.getByLabel("Idea genealogies", { exact: true }).selectOption("knowledge");
    await button("Next stop").click();
    await button("Previous stop").click();
    await player.getByLabel("Time per stop").selectOption("6000");
    await button("Play").click();
    await page.waitForURL("**/branches/?concept=knowledge&stop=2", { timeout: 10000 });
    await button("Pause").click();
    await player.getByRole("button", { name: /Immanuel Kant/ }).click();
    await player.getByRole("link", { name: "Connection · David Hume" }).click();
    await page
      .locator(".exchange")
      .getByRole("link", { name: /Second Analogy/ })
      .waitFor();
    await button("Back to diagram").click();
    await page.goBack();
    await button("Replay").click();
    await button("Pause").click();
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await player.getByRole("link", { name: "Explore Platonism" }).click();
    await page.locator("#trace-works summary").click();
    await page.getByRole("link", { name: "Open historical playback" }).click();
    await page.waitForURL("**/branches/?concept=works-platonism");
    await button("Next stop").click();
    await player.getByRole("link", { name: "Explore Aristotelianism" }).waitFor();
    // Exercise every authored reveal, including branches with uneven banks.
    for (const [id, guide] of Object.entries(developments)) {
      await page.setViewportSize({ width: id === "social-contract" ? 320 : 390, height: 844 });
      await page.goto("https://site.test/branches/" + id + "/");
      await page.locator(".work-line a").first().waitFor();
      assert.equal(
        await page.locator(".work-line a").first().getAttribute("href"),
        workUrl(historyByBranch.get(id).work),
      );
      const amazon = page.locator(".work-line .amazon-link");
      assert.equal(await amazon.count(), 1, id);
      assert.match(await amazon.getAttribute("href"), /[?&]tag=philosoflow-20$/);
      assert.equal(
        await page.locator(".work-line small").textContent(),
        "As an Amazon Associate I earn from qualifying purchases.",
      );
      await button("How this idea developed").click();
      const chart = page.locator(".chart");
      assert.equal(await chart.getAttribute("data-kind"), guide.kind);
      let visible = 0;
      for (const [i, step] of guide.steps.entries()) {
        if (i) await button("Next").click();
        visible += step.length - 2;
        assert.equal(await chart.locator("button:not(.centre):visible").count(), visible, id);
        assert.equal(await chart.locator(".threads > g").count(), visible, id);
        assert.equal(await chart.locator(".river-hit").count(), visible, id);
        assert.equal(await chart.locator("[data-lit=true]").count(), step.length - 2);
        assert(
          await page
            .locator(".step-copy")
            .innerText()
            .then((t) => t.includes(step[1])),
        );
      }
      if (id === "idealism") {
        await audit();
        await button("Back").click();
        await button("Next").click();
      }
      await button("Finish").click();
      assert(await button("How this idea developed").evaluate((el) => el === document.activeElement));
      assert.equal(await chart.locator("button:visible").count(), visible + 1);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), id);
    }
    await page.goto("https://site.test/branches/platonism/");
    await page.locator("#trace-works summary").click();
    await page.locator("#trace-works").getByRole("link", { name: "Aristotelianism" }).click();
    await page.waitForURL("**/branches/aristotelianism/#trace-works");
    await page.locator("#trace-works[open]").waitFor();
    await page.goBack();
    await page.waitForURL("**/branches/platonism/#trace-works");
    await page.locator("#trace-works[open]").waitFor();
    await page.goForward();
    await page.waitForURL("**/branches/aristotelianism/#trace-works");
    await page.reload();
    await page.locator("#trace-works[open] [aria-current=step]").waitFor();
    await audit();
    await button("Find a branch").click();
    const directoryFilters = page.getByRole("dialog", { name: "Branch index" });
    const structure = directoryFilters.getByLabel("Filter by structure");
    await directoryFilters.getByLabel("Open debates").check();
    assert.equal(await directoryFilters.getByRole("link").count(), debates.length);
    await structure.selectOption("Dialectic");
    await directoryFilters.getByRole("button", { name: "Justice" }).click();
    await directoryFilters.getByRole("searchbox").fill("Rawls");
    await directoryFilters.getByRole("link", { name: /Fairness & Libertarianism/ }).click();
    await page.locator("#debate-libertarianism[open]").getByRole("link").click();
    await page.waitForURL("**/branches/libertarianism/#debate-fairness");
    await page.locator("#debate-fairness[open]").waitFor();
    await page.goBack();
    await page.locator("#debate-libertarianism[open]").waitFor();
    await audit();
    await page.goto("https://site.test/branches/hermeneutics/#history");
    await page.getByRole("button", { name: /^History /, pressed: true }).waitFor();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("https://site.test/");
    const eraPicker = page.getByLabel("Jump to era");
    await eraPicker.selectOption("Modern");
    assert.ok(await page.locator(".map").evaluate((map) => map.scrollTop > map.scrollHeight / 2));
    await eraPicker.selectOption("Ancient");
    assert.equal(await page.locator(".map").evaluate((map) => map.scrollTop), 0);
    await button("Filters").click();
    await button("Korean").click();
    const koreanCount = people.filter((p) => p.tradition === "Korean").length;
    await button(`Show ${koreanCount} thinkers`).click();
    await page.waitForURL("**/?period=Korean");
    const nodes = page.locator(".node");
    const ys = await nodes.evaluateAll((ns) => ns.map((n) => n.getBoundingClientRect().y));
    assert.equal(ys.length, koreanCount);
    assert(Math.max(...ys) - Math.min(...ys) < 400);
    await nodes.first().locator("strong").click();
    await page.waitForURL("**/thinkers/**");
    await page.goBack();
    await panel.waitFor({ state: "hidden" });
    assert.equal(await nodes.count(), koreanCount);
    await page.reload();
    await nodes.nth(koreanCount - 1).waitFor();
    assert.equal(await nodes.count(), koreanCount);
    await button("Index").click();
    await page.waitForURL("**/?view=index");
    await page.reload();
    await page.getByText("Thinker index", { exact: true }).waitFor();
    await page.goto("https://site.test/thinkers/plato/");
    await heading("Plato");
    await button("Save").click();
    await panel.locator("summary").click();
    await panel.locator("blockquote").waitFor();
    await audit();
    await button("Compare").click();
    await page.getByLabel("Second thinker").selectOption("7");
    await heading("What stays the same when everything changes?");
    await page.getByLabel("Second thinker").selectOption("57");
    await panel.getByText("Trace the connection · 2 links").click();
    await panel.getByText("Plato → Aristotle").waitFor();
    await panel.getByText("Aristotle · Confucius").waitFor();
    await panel.getByRole("button", { name: "Read about Aristotle" }).waitFor();
    await audit();
    const arrows = panel.getByRole("checkbox", { name: "Follow historical arrows only" });
    await arrows.check();
    await panel.getByText(/no historical path from Plato to Confucius/).waitFor();
    await page.getByLabel("Second thinker").selectOption("88");
    await panel.getByText("Trace the connection · 3 links").click();
    await panel.getByText("Aristotle → Thomas Aquinas").waitFor();
    await panel.getByText("Critique", { exact: true }).first().waitFor();
    await button("Swap thinkers").click();
    await panel.getByText(/Swap thinkers to follow the arrows/).waitFor();
    await arrows.uncheck();
    await panel.getByText("Trace the connection · 2 links").waitFor();
    // Spinoza (34) and Leibniz (36) share Descartes (33) as a historical ancestor.
    await page.getByLabel("First thinker").selectOption("34");
    await page.getByLabel("Second thinker").selectOption("36");
    await panel.getByText(/Shared (lineage|influences) ·/).click();
    await panel.getByRole("button", { name: "René Descartes" }).waitFor();
    await audit();
    await button("Journeys").click();
    await panel.locator(".path").first().click();
    await button("Save journey").click();
    await button("Next perspective").click();
    await panel.getByText("Perspective 2 of 3").waitFor();
    await button("Switch to evening theme").click();
    await page.reload();
    await button("Library").click();
    await button("Notebook").click();
    await panel.getByText("Plato", { exact: true }).first().waitFor();
    await panel
      .getByText(/Resume at 2/)
      .first()
      .click();
    await panel.getByText("Perspective 2 of 3").waitFor();
    await audit();
    await button("Close").click();
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("https://site.test/thinkers/plato/");
    await button("Focus map").click();
    await page.waitForURL("**/?focus=6");
    const platoIds = new Set([6]);
    for (const [a, b] of links) {
      if (a === 6) platoIds.add(b);
      if (b === 6) platoIds.add(a);
    }
    assert.deepEqual(
      await nodes.evaluateAll((items) => items.map((item) => item.pathname).sort()),
      [...platoIds].map((id) => thinkerPath(byId(id).name)).sort(),
    );
    await page
      .getByRole("button", { name: /Influence|Shared ideas|Critique/ })
      .and(page.locator(".legend"))
      .click();
    await panel.locator(".path").first().click();
    await heading("Connection");
    await button("Compare thinkers").click();
    await heading("Historical connection");
    await button("Close").click();
    await page.goto("https://site.test/");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await button("Modern").click();
    await page.waitForURL(/x=-/);
    assert.equal(await page.locator(".world").evaluate((el) => getComputedStyle(el).transitionDuration), "0s");
    await button("Zoom in").click();
    await page.waitForURL(/zoom=1.25/);
    await page.reload();
    await page.locator(".world.detail").waitFor();
    await audit();
    await page.goto("https://site.test/flows/justice/");
    await button("Guided journeys").waitFor();
    await audit();
    await page.goto("https://site.test/");
    await nodes.first().focus();
    for (let i = 0; i < 20; i++) {
      await page.keyboard.press("Tab");
      const x = await page.evaluate(() => {
        const box = document.activeElement.getBoundingClientRect();
        return box.x + box.width / 2;
      });
      assert(x >= 0 && x <= 1280, "Focus left viewport at " + i);
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("link", { name: "Branches", exact: true }).click();
    await page.waitForURL("**/branches/");
    const categories = page.getByRole("region", { name: "Choose a category" });
    await categories.waitFor();
    assert.equal(await categories.getByRole("button").count(), 5);
    assert.equal(await page.locator("#branch-details").count(), 0);
    await audit();
    await categories.getByRole("button", { name: /Reality/ }).click();
    const directory = page.getByRole("dialog", { name: "Branch index" });
    assert.equal(await directory.getByRole("link").count(), branches.filter((b) => b.category === "Reality").length);
    await directory.locator('a[href="/branches/platonism/"]').click();
    await page.waitForURL("**/branches/platonism/");
    await page.getByRole("heading", { name: "Platonism", exact: true }).waitFor();
    await page.getByRole("link", { name: "All categories" }).click();
    await page.waitForURL("**/branches/");
    await categories.getByRole("button", { name: /Justice/ }).click();
    await directory.locator('a[href="/branches/marxism/"]').click();
    await page.waitForURL("**/branches/marxism/");
    await page.getByRole("heading", { name: "Marxism" }).waitFor();
    await audit();
    await button("Compare").click();
    const comparison = page.getByRole("dialog", { name: "Compare branches" });
    await comparison.getByText(/Hegel and Marx/).waitFor();
    await comparison.getByLabel("First branch").selectOption("rationalism");
    await comparison.getByLabel("Second branch").selectOption("empiricism");
    await comparison.getByText(/Both ask what warrants belief/).waitFor();
    await audit();
    await button("Close").click();
    await button("Journeys").click();
    await page.getByRole("link", { name: /What keeps a society/ }).click();
    await page.getByRole("link", { name: /Next · Marxism/ }).click();
    await page.getByRole("button", { name: /French Socialism/ }).click();
    await page.reload();
    await page.getByText("Step 2 of 3").waitFor();
    await page.locator(".read-guide summary").click();
    await page.getByText(/Manifesto of the Communist Party/).waitFor();
    await button("Save to Library").click();
    await page.getByRole("link", { name: /Next · Critical Theory/ }).click();
    await page.getByText(/Think of a streaming service/).waitFor();
    await page.getByRole("link", { name: "Finish journey" }).click();
    await button("Save to Library").click();
    await page.getByRole("link", { name: "Notebook" }).click();
    await button("Remove Critical Theory").click();
    await page.getByRole("link", { name: "French Socialism · Marxism" }).click();
    await button("Saved").click();
    await page.getByRole("button", { name: /Marxism Mid-19th century/ }).click();
    for (const width of [390, 835]) {
      await page.setViewportSize({ width, height: 844 });
      assert(
        await page.locator(".offshoots").evaluate((bank) => {
          const box = bank.getBoundingClientRect();
          const pin = bank.querySelector("button");
          const style = getComputedStyle(pin, "::after");
          const rect = pin.getBoundingClientRect();
          const x = rect.left + parseFloat(style.left) * (style.left.endsWith("%") ? rect.width / 100 : 1);
          const end = box.left + box.width * (innerWidth <= 760 ? 0.25 : 0.5);
          return Math.abs(x - end) < 1;
        }),
        "Branch pin must meet the end of the river",
      );
    }
    await page.getByRole("button", { name: /British Political Economy/ }).click();
    await page.locator(".people").getByRole("link", { name: "Adam Smith" }).waitFor();
    await page.getByRole("button", { name: /Critical Theory/ }).click();
    await page.getByRole("link", { name: "Explore this branch" }).click();
    await page.waitForURL("**/branches/critical-theory/");
    await page.getByRole("link", { name: "The Frankfurt School" }).waitFor();
    await page.getByRole("heading", { name: "Critical Theory" }).waitFor();
    await page.goBack();
    await page.waitForURL("**/branches/marxism/#critical-theory");
    await page.getByRole("link", { name: "Explore this branch" }).waitFor();
    await page.reload();
    await page.getByRole("button", { name: /Critical Theory/, pressed: true }).waitFor();
    // Legacy hash URLs should upgrade cleanly to canonical branch paths.
    await page.goto("https://site.test/branches/#marxism/critical-theory");
    await page.waitForURL("**/branches/marxism/#critical-theory");
    await page.getByRole("button", { name: /Critical Theory/, pressed: true }).waitFor();
    await page.setViewportSize({ width: 390, height: 844 });
    const findBranch = page.getByRole("button", { name: "Find a branch" });
    await findBranch.click();
    const index = page.getByRole("dialog", { name: "Branch index" });
    const branchSearch = index.getByRole("searchbox");
    assert.equal(await index.getByRole("link").count(), branches.length);
    await index.getByRole("button", { name: "Reasoning" }).click();
    assert.equal(await index.getByRole("link").count(), branches.filter((b) => b.category === "Reasoning").length);
    await index.getByRole("button", { name: "All", exact: true }).click();
    await audit();
    await branchSearch.fill("no such current");
    await index.getByText(/No matches/).waitFor();
    await index.getByRole("button", { name: "show all branches" }).click();
    await branchSearch.fill("adam smith");
    await index.getByRole("link", { name: /British Political Economy/ }).click();
    await page.waitForURL("**/branches/marxism/#british-political-economy");
    await page.locator(".people").getByRole("link", { name: "Adam Smith" }).waitFor();
    await findBranch.click();
    await branchSearch.fill("Platonism");
    await branchSearch.press("Enter");
    await page.waitForURL("**/branches/platonism/");
    await findBranch.click();
    await page.keyboard.press("Escape");
    assert(await findBranch.evaluate((button) => button === document.activeElement));
    assert.equal(
      await page.locator(".centre").evaluate((el) => getComputedStyle(el).backgroundColor),
      "rgb(32, 63, 84)",
    );
    await button("Platonism").click();
    await index.getByRole("button", { name: "Reality", pressed: true }).waitFor();
    await branchSearch.fill("matter itself think");
    await branchSearch.press("ArrowDown");
    await page.keyboard.press("Enter");
    await page.waitForURL("**/branches/materialism/");
    await page.getByRole("button", { name: /^Perception / }).click();
    await page.getByRole("link", { name: "Explore this branch" }).click();
    await page.waitForURL("**/branches/perception/");
    await page.setViewportSize({ width: 1280, height: 800 });
    await page
      .getByRole("navigation", { name: "Related branches" })
      .getByRole("link", { name: /Embodiment/ })
      .click();
    await page.waitForURL("**/branches/embodiment/");
    await page.keyboard.press("b");
    await index.waitFor();
    await page.keyboard.press("Escape");
    for (const category of ["Knowledge", "Morality", "Justice", "Reasoning", "Reality"]) {
      await page
        .locator(".traditions")
        .getByRole("link", { name: new RegExp("^" + category) })
        .click();
      const picker = page.getByRole("navigation", { name: category + " branches" });
      await picker.waitFor();
      const options = picker.getByRole("link");
      assert.equal(await options.count(), branches.filter((b) => b.category === category).length);
      await options.last().click();
      await page
        .getByRole("heading", { name: (await options.last().innerText()).split("\n")[0], exact: true })
        .waitFor();
      assert.equal(await options.last().getAttribute("aria-current"), "page");
    }
    await page.locator('aside a[href="/branches/idealism/"]').click();
    await page.getByRole("heading", { name: "German Idealism" }).waitFor();
    await audit();
    await page.getByRole("link", { name: "Map", exact: true }).click();
    await page.waitForLoadState("load");
    await page.setViewportSize({ width: 390, height: 844 });
    await page.clock.install({ time: new Date("2026-12-27T12:00:00") });
    await page.getByRole("button", { name: "More", exact: true }).click();
    await page.getByRole("link", { name: "Daily", exact: true }).click();
    await page.waitForURL("**/daily/");
    const daily = puzzle(localDay(new Date("2026-12-27T12:00:00")));
    await page.locator(".choices").waitFor();
    await audit();
    await button("How to play").click();
    await button("Close").click();
    await page.locator(".hint").click();
    await page.reload();
    await page.locator(".choices button:disabled").waitFor();
    for (const [i, round] of daily.entries()) {
      const id = i === 1 ? round.hidden : round.answer;
      if (i === 0) await page.keyboard.press("abc"[round.choices.indexOf(id)]);
      else await button(byId(id).name).click();
      await page.locator(".reveal").waitFor();
      assert.equal(await page.locator(".choices button:disabled").count(), 3);
      if (i === 0) await page.reload();
      await page.locator(".primary").click();
    }
    await page.reload();
    assert.equal(await page.locator(".score").innerText(), "7 / 10");
    await audit();
    await page.clock.fastForward(12 * 3600 * 1000 + 2000);
    await page.getByText("Round 1 / 5").waitFor();
    await button("Statistics").click();
    assert.match(await panel.innerText(), /Current streak\s*1/);
    await page.goto("https://site.test/support/");
    await page.getByRole("heading", { name: /Support Philosoflow/ }).waitFor();
    await audit();
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
}
