import { histories, workUrl } from "../src/branch-history.ts";
// Optional online check. Rate limits and access controls require manual review.
import { people } from "../src/data.ts";
import { excerpts } from "../src/reading.ts";

const editions = histories.flatMap(([, ...works]) => works.filter((work) => work[4]).map(workUrl));
const queue = [...new Set([...editions, ...people.map((p) => p.url), ...Object.values(excerpts).map((q) => q[2])])];
const count = queue.length;
let broken = 0,
  unverified = 0;
async function worker() {
  while (queue.length) {
    const url = queue.shift();
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(15000),
        headers: { "User-Agent": "PhilosophyFlow/1.0 reading link verification (philosoflow.org)" },
      });
      await response.body?.cancel();
      if ([404, 410].includes(response.status)) {
        broken++;
        console.error("Missing", response.status, url);
      } else if (!response.ok) {
        unverified++;
        console.warn("Review", response.status, url);
      }
    } catch (e) {
      unverified++;
      console.warn("Review", e.cause?.code ?? e.name, url);
    }
    await new Promise((resolve) => setTimeout(resolve, 350));
  }
}
await Promise.all(Array.from({ length: 3 }, worker));
console.log({ count, broken, unverified });
if (broken) process.exitCode = 1;
