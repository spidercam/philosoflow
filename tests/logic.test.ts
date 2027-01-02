import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { amazonBookUrl, amazonReadingUrl, amazonTag, amazonUrl, amazonWorkUrl } from "../src/amazon.ts";
import { picks, recommend, search } from "../src/recommendations.ts";
import { runSearch } from "../src/search.ts";
import {
  branchPath,
  branchUrl,
  flowPath,
  mapPath,
  normalizeText,
  slugify,
  thinkerPath,
  truncateDescription,
} from "../src/slugs.ts";
import { decks, localDay, puzzle } from "../src/symposium.ts";

describe("slugs & text helpers", () => {
  it("normalizes diacritics, Nordic/German letters, and case", () => {
    assert.equal(normalizeText("Søren Kierkegaard"), "soren kierkegaard");
    assert.equal(normalizeText("Ælfric & Weiß"), "aelfric & weiss");
    assert.equal(normalizeText("Dōgen / Nāgārjuna"), "dogen / nagarjuna");
  });

  it("slugifies strings and generates canonical paths", () => {
    assert.equal(slugify("Søren Kierkegaard"), "soren-kierkegaard");
    assert.equal(slugify("  —The Good Life!— "), "the-good-life");
    assert.equal(thinkerPath("W. E. B. Du Bois"), "/thinkers/w-e-b-du-bois/");
    assert.equal(mapPath("The Good Life"), "/maps/the-good-life/");
    assert.equal(flowPath("Reasoning"), "/flows/reasoning/");
    assert.equal(branchPath("stoicism"), "/branches/stoicism/");
    assert.equal(branchUrl("stoicism", "seneca", "virtue"), "/branches/stoicism/?journey=virtue#seneca");
    assert.equal(branchUrl("stoicism"), "/branches/stoicism/");
  });

  it("truncates long descriptions on word boundaries without trailing punctuation", () => {
    assert.equal(truncateDescription("Short text."), "Short text.");
    const long =
      "Philosophy begins in wonder, and across centuries thinkers have questioned reality, knowledge, morality, justice, and the structure of reasoning itself, testing every inherited assumption.";
    const truncated = truncateDescription(long, 120);
    assert.ok(truncated.length <= 120);
    assert.ok(truncated.endsWith("…"));
    assert.ok(!/[.,;:\s]…$/.test(truncated));
  });
});

describe("search", () => {
  it("ranks exact thinker matches first and handles diacritics", () => {
    const aristotle = runSearch("Aristotle");
    assert.ok(aristotle.length > 0);
    assert.equal(aristotle[0].kind, "thinker");
    assert.equal(aristotle[0].person.name, "Aristotle");

    const kierkegaard = runSearch("soren kierkegaard");
    assert.ok(kierkegaard.length > 0);
    assert.equal(kierkegaard[0].kind, "thinker");
    assert.equal(kierkegaard[0].person.name, "Søren Kierkegaard");
  });

  it("returns maps and flows for matching queries", () => {
    const found = runSearch("Foundations");
    assert.ok(found.some((r) => r.kind === "map" && r.title === "Foundations"));

    const reality = runSearch("Reality");
    assert.ok(reality.some((r) => r.kind === "flow" && r.href === "/flows/reality/"));
  });

  it("returns empty array for unmatched queries and all entries for empty query", () => {
    assert.deepEqual(runSearch("zzzznotarealphilosopher999"), []);
    const empty = runSearch("   ");
    assert.ok(empty.some((r) => r.kind === "thinker"));
    assert.ok(empty.some((r) => r.kind === "map"));
    assert.ok(empty.some((r) => r.kind === "flow"));
  });
});

describe("recommendations (Discover)", () => {
  it("searches picks ignoring leading articles and excluding already-selected picks", () => {
    const republic = search("The Republic", []);
    assert.ok(republic.length > 0);
    const plato = picks.get("thinker:6")!;
    const withoutPlato = search("Plato", [plato]);
    assert.ok(!withoutPlato.some((p) => p.key === plato.key));
    assert.deepEqual(search("   ", []), []);
  });

  it("produces ranked recommendations and respects the outside filter", () => {
    const stoicism = picks.get("branch:stoicism")!;
    const plato = picks.get("thinker:6")!;

    const allRecs = recommend([plato], false);
    assert.ok(allRecs.length > 0);
    for (let i = 1; i < allRecs.length; i++) {
      assert.ok(allRecs[i - 1].score >= allRecs[i].score);
    }

    const outsideRecs = recommend([plato], true);
    assert.ok(outsideRecs.length > 0);
    assert.ok(outsideRecs.every((r) => !r.book.ids.includes(6)));

    const branchRecs = recommend([stoicism], false);
    assert.ok(branchRecs.length > 0);
    assert.ok(branchRecs[0].reasons.includes("Stoicism"));
  });
});

describe("symposium daily puzzle", () => {
  it("computes UTC day number from a local Date", () => {
    const d1 = new Date(2027, 0, 1, 0, 5, 0);
    const d2 = new Date(2027, 0, 1, 23, 55, 0);
    const d3 = new Date(2027, 0, 2, 0, 5, 0);
    assert.equal(localDay(d1), localDay(d2));
    assert.equal(localDay(d3), localDay(d1) + 1);
  });

  it("generates deterministic, valid 5-round puzzles per day", () => {
    const day = 20820;
    const p1 = puzzle(day);
    const p2 = puzzle(day);
    assert.deepEqual(p1, p2);
    assert.equal(p1.length, decks.length);

    for (const round of p1) {
      assert.equal(round.choices.length, 3);
      assert.equal(new Set(round.choices).size, 3);
      assert.ok(round.choices.includes(round.answer));
      assert.ok(round.choices.includes(round.hidden));
      assert.notEqual(round.hidden, round.answer);
      assert.ok(round.clue.trim().length > 0);
    }
  });
});

describe("amazon affiliate links", () => {
  it("builds tagged search URLs for works and readings", () => {
    const url = amazonUrl("Plato Republic");
    assert.equal(url, `https://www.amazon.com/s?k=Plato+Republic&tag=${amazonTag}`);
    assert.equal(amazonWorkUrl("platonism"), `https://www.amazon.com/s?k=Plato+Republic&tag=${amazonTag}`);
    assert.equal(amazonWorkUrl("nonexistent-branch"), undefined);
  });

  it("skips excluded hosts and debates/interviews", () => {
    assert.equal(
      amazonReadingUrl(99999, "Genesis 1", "Anonymous", "https://bible.usccb.org/bible/genesis/1"),
      undefined,
    );
    assert.equal(
      amazonReadingUrl(99999, "Famous Debate on Free Will", "Someone", "https://example.com/debate"),
      undefined,
    );
    const valid = amazonReadingUrl(99999, "Meditations, Book II", "Marcus Aurelius", "https://example.com/meditations");
    assert.ok(valid?.includes(`tag=${amazonTag}`));
    assert.ok(valid?.includes("Marcus+Aurelius+Meditations"));
  });

  it("handles amazonBookUrl for work and reading keys", () => {
    const workLink = amazonBookUrl({
      key: "work:stoicism",
      name: "Enchiridion",
      detail: "Epictetus · c. 125 CE",
      url: "https://example.com/enchiridion",
      ids: [105],
    });
    assert.equal(workLink, `https://www.amazon.com/s?k=Epictetus+Enchiridion&tag=${amazonTag}`);

    const readingLink = amazonBookUrl({
      key: "reading:53",
      name: "The Second Sex",
      detail: "Reading for Simone de Beauvoir",
      url: "https://example.com/second-sex",
      ids: [53],
    });
    assert.equal(readingLink, `https://www.amazon.com/s?k=Simone+de+Beauvoir+The+Second+Sex&tag=${amazonTag}`);
  });
});
