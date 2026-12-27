import assert from "node:assert/strict";
import { chromium } from "playwright";
import { resolve, sep } from "node:path";

const browser = await chromium.launch();
try {
  const context = await browser.newContext();
  const page = await context.newPage();
  page.setDefaultTimeout(6000);
  const root = resolve("dist");
  await context.route("**/*", route => {
    const url = new URL(route.request().url());
    if (url.origin !== "https://site.test") return route.abort();
    const file = resolve(root, "." + decodeURIComponent(url.pathname),
      url.pathname.endsWith("/") ? "index.html" : "");
    if (!file.startsWith(root + sep)) return route.abort();
    return route.fulfill({ path: file });
  });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("https://site.test/maps/foundations/");
  await page.getByRole("button", { name: "Search thinkers" }).click();
  const search = page.getByRole("searchbox");
  await search.fill("Aristotle");
  await page.getByRole("option", { name: /Aristotle/ }).first().waitFor();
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
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
