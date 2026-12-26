# Growing Philosophy Flow

Start with a question a visitor can follow. Choose one or two thinkers already on the site as entry points. Aim for three to five new profiles per batch, each with at least one explained connection. The suggestions below are research leads. Verify each relationship before drawing an arrow.

## Suggested sequence

| Batch | Question | Reuse | Research next |
| --- | --- | --- | --- |
| 1 · Nature and change | How can anything change if nothing comes from nothing? | Parmenides, Democritus, Aristotle | Zeno of Elea, Empedocles, Anaxagoras, Leucippus |
| 2 · Justice and power | What does a ruler owe the vulnerable? | Amos, Isaiah, Solomon, Jeremiah | Micah, Hosea, Nathan, Huldah |
| 3 · Teaching virtue | Can someone teach us to be good? | Socrates, Plato, Antisthenes | Protagoras, Gorgias, Xenophon, Aristippus |
| 4 · Law and interpretation | How does an inherited law speak to new situations? | Ben Sira, Philo | Hillel, Shammai, Rabbi Akiva |
| 5 · Philosophy in Rome | Which parts of Greek ethics traveled into Roman life? | Epicurus, Chrysippus | Lucretius, Seneca, Musonius Rufus, Epictetus, Marcus Aurelius |

Start batch 1 with Parmenides, Zeno of Elea and Aristotle. Look up Zeno’s arguments about motion and Aristotle’s response in the *Physics*. Then branch from Parmenides to the pluralists and atomists. Keep Zeno of Elea distinct from Zeno of Citium. Before batch 5, add Roman tradition support to the profile type, filter controls, arrow markers and color palette.

## Extending the Asian maps

Use [asia.ts](src/asia.ts) for these profiles. Keep region and timeline period separate. Period labels provide shared navigation across the collection and are approximate. Add common alternate spellings and original-script names to the search aliases. Use the text’s approximate date when an attribution is traditional. For comparisons across distant traditions, use dashed links unless a source documents transmission. Each map’s public URL uses its lowercased English title with punctuation and spaces replaced by a single hyphen.

## Extending the later periods and flows

Use [later.ts](src/later.ts) for post-antique profiles. The record contains an ID, name, dates, philosophy, summary and Stanford entry slug. Assign the appropriate period in [data.ts](src/data.ts) when adding a record outside the modern period. In the same file, use `strands` to generate chapter layouts, `branch` to join strands, and `bridges` to connect profiles across maps.

Add one or more entries to [flows.ts](src/flows.ts) for each later profile. Insert the ID, a short concept and an explanation in historical order. Describe the thinker’s contribution to that specific question. Adjacent entries need no claim of transmission. Direct follow links come from the collection’s documented influences. Test the flow’s era navigation and return to a profile on both small and large screens.

## Repeatable publishing checklist

1. **Research.** Find a specific passage and a reliable overview. Start with the [Stanford Encyclopedia](https://plato.stanford.edu/), [Internet Encyclopedia](https://iep.utm.edu/) or [biblical books and introductions](https://bible.usccb.org/bible). Record uncertainties about dates, attribution and reported anecdotes. Distinguish characters, authors, schools and later interpreters.
2. **Write.** Open with a concrete puzzle. Explain one answer in two or three sentences. Link the reading that best supports it. Name the work or passage inside the connection note when possible.
3. **Add a profile.** Copy a nearby entry in [src/data.ts](src/data.ts) inside `people`. Use the next unused integer ID (currently 84). Keep IDs stable. The example below is already in the collection.
4. **Add a portrait.** Save a square WebP as `public/portraits/<id>.webp`. Match the existing 256 × 256 engravings with dark ink on white, no text or border, and a face centered inside a circular crop. Verify reuse rights and record any required credit. The interface supplies the background color.
5. **Place it.** Add the ID to a chapter’s `positions`. Coordinates mark portrait centers on a 1400 × 640 canvas, measured from the upper left. Allow roughly 200 units between neighbors and 185 units between rows. For a new map, append a chapter with a title, positions and links. Reuse existing IDs. For mobile, add each ID once to `rows`, with one or two IDs per row. Portrait centers sit at x = 100 and 300 (200 for a single portrait), starting at y = 70 and advancing by 190. Horizontal and descending links are automatic. For longer, upward or crossing links, supply a full SVG path in `routes` keyed by the starting and ending IDs, such as `"6-15"`. Use an empty object for a map without overrides. A new map appears in the selector automatically.
6. **Connect it.** Use an arrow for documented reception, including criticism. Use a dashed link for a comparison. Explain what the two ideas share and where they diverge. Each pair belongs to one map. Profiles show connections across maps.
7. **Verify.** Run `npm run check` and `npm run build`. Run `npm run dev` and inspect both label modes at desktop and phone widths. Search by name, follow each connection in both directions and jump back to the map. Check source URLs manually. Automated checks cover structure and files, not historical accuracy, live URLs or visual collisions.
8. **Publish.** Review `git status` and `git diff`, stage the intended files, commit on `master` and push to `origin master`.

## Worked example

The profile fields are ID, tradition, name, date, school, summary and source. A source can be a full HTTPS URL, a Stanford entry slug or a USCCB book/chapter path.

```ts
person(
  19, "Greek", "Hipparchia", "c. 300 BCE", "Cynicism",
  "Hipparchia of Maroneia debated in public and lived as a Cynic. When challenged about leaving the loom, she reportedly asked why time spent on education should count as a loss.",
  "https://iep.utm.edu/hipparch/",
)
```

Her portrait is [19.webp](public/portraits/19.webp). The Good Life places her at `19: [850, 320]`. This relationship starts at Crates (18) and ends at Hipparchia (19).

```ts
[18, 19, "C862 85 754 254",
 "Hipparchia chose to live and argue alongside Crates. Their partnership put Cynic independence to the test inside a marriage."]
```

The four numbers following C are two SVG control points. Move the first to steer the curve out of the starting portrait and the second to guide it into the destination. The renderer supplies both endpoints. Add `true` as the fifth field for a dashed comparison, as in the Hipparchia and Ben Sira link.

## Brief for a future addition

> Expand Philosophy Flow with [names] around [question]. Reuse [existing thinkers]. Verify readings and distinguish influence from thematic parallels. Follow EXPANSION.md, include matching portraits, run the checks and inspect both map label modes on desktop and mobile. Work on master.
