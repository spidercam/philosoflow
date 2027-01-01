# Philosoflow

An interactive atlas of philosophical traditions from antiquity through modern thought, published at [philosoflow.org](https://www.philosoflow.org/). Start with [Plato](https://www.philosoflow.org/thinkers/plato/), the [Philosophers A–Z](https://www.philosoflow.org/thinkers/) directory, or [About](https://www.philosoflow.org/about/). Currently includes 330 thinkers, 537 explained connections, 56 thematic and historical maps alongside an interactive full timeline, and five cross-tradition flows.

The site uses React and TypeScript with Vite for development and esbuild for production, static prerendering for individual map, flow and thinker pages, and [Blood](https://blood-lang.org/) compiled to WebAssembly to [index connections between thinkers](#how-the-site-uses-blood).

## Exploring the atlas

- **[The Symposium](/daily/)** is a daily game of matching five paraphrased ideas to illustrated thinkers. Each correct answer scores two points, or one with a hint. The puzzle changes at local midnight. Progress and streaks stay in this browser. [The five decks](src/symposium.ts) contain 24 clues each.
- **Maps & Full Timeline.** Open on the Full Timeline or switch between 56 curated maps spanning African, Latin American, Greek, Hebrew, Roman, Chinese, South Asian, Korean, Japanese, Late Antiquity, Medieval, Early Modern and Modern thought—including [Foundations](https://www.philosoflow.org/maps/foundations/), [Chinese Philosophy](https://www.philosoflow.org/maps/chinese-philosophy/), [South Asian Philosophy](https://www.philosoflow.org/maps/south-asian-philosophy/), [Korea & Japan](https://www.philosoflow.org/maps/korea-japan/), [Philosophy in Rome](https://www.philosoflow.org/maps/philosophy-in-rome/) and [Proof and Computation](https://www.philosoflow.org/maps/proof-and-computation/). Filter by tradition, period or connection type, open a thinker’s Focus map to inspect their immediate neighborhood, or browse the full Thinker index.
- **[Branches of thought](/branches/)** shows how traditions converge and divide. Explore 75 diagrams, 15 each in Reality, Knowledge, Morality, Justice and Reasoning. Browse questions by category, press `B` to search by thinker or topic, or follow one of nine guided journeys. Select a river or its label to follow an argument, explore an open question and compare readings. On any branch, choose **How this idea developed** to reveal an argument step by step. Filter by structure or choose **Open debates** to explore 14 unresolved questions from opposing sides. **Trace the idea** follows a shared question across dated works in 20 timelines. Each branch links to a text or a WorldCat search for an edition.
- **[Genealogies](/branches/?concept=freedom).** Follow Freedom, Political liberty, Knowledge, Justice, Care or Proof through time. Switch perspectives at a shared work or explore a related debate. Choose a stop, play at 6, 12 or 20 seconds per stop, or share the current URL. The 20 reading timelines also support playback.
- **Five flows.** Trace shared questions chronologically across [Metaphysics](https://www.philosoflow.org/flows/reality/), [Epistemology](https://www.philosoflow.org/flows/knowledge/), [Ethics](https://www.philosoflow.org/flows/morality/), [Political & Social Philosophy](https://www.philosoflow.org/flows/justice/) and [Logic](https://www.philosoflow.org/flows/reasoning/). Follow links trace documented influences across the collection.
- **Library & search.** Press `/` to run ranked multi-word search across names, alternate spellings, schools, maps, flows and connection notes. Open the Library for guided reading journeys, side-by-side thinker comparisons, a glossary, a day/evening theme toggle, and a local notebook (bookmarks, saved journeys and recent reading trail stored in `localStorage`).

## Local development

Use Node 24 as in CI and pnpm (matching `mise` tasks are defined in [mise.toml](mise.toml)). No accounts, database or API keys are required.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the Vite development server |
| `pnpm build` | Validate data and graph, typecheck, build and prerender static routes to `dist/` |
| `pnpm preview` | Preview the production build locally |
| `pnpm check` | Verify the Blood WASM fingerprint, collection data, portraits, maps, flows and graph tests |
| `pnpm test:browser` | Run Playwright end-to-end and `axe-core` WCAG checks against `dist/` (`ALL_BROWSERS=1` for Chromium, Firefox and WebKit) |
| `pnpm check:readings` | Optional online check for external reading URLs |
| `pnpm build:graph` | Run Blood native tests, rebuild [src/graph-wasm.ts](src/graph-wasm.ts) and test the WASM module |
| `pnpm bench:graph` | Benchmark the Blood/WASM indexer against TypeScript implementations |

Serve `dist/` at the domain root. The build prerenders static HTML with canonical links, Open Graph tags, JSON-LD and a sitemap for every map, flow and thinker, plus a standalone [support page](https://www.philosoflow.org/support/).

## Collection & editorial model

See the [expansion plan and worked example](EXPANSION.md) for suggested batches and a publishing checklist. Collection data is organized across:

- [src/data.ts](src/data.ts) — ancient Western, African and Latin American profiles, authored map chapters, cross-map bridges and the combined index
- [src/asia.ts](src/asia.ts) — Chinese, South Asian, Korean and Japanese profiles
- [src/later.ts](src/later.ts) — Roman, Late Antiquity, Medieval, Early Modern and Modern profiles
- [src/traditions.ts](src/traditions.ts) and [src/developments.ts](src/developments.ts) — branch diagrams and guided readings. Each guide interprets one argument. Give each current a relationship label and introduce it in exactly one step. A step without currents highlights the central idea. Use “Compare” for a dashed comparison.
- [src/genealogies.ts](src/genealogies.ts) and [src/exchanges.ts](src/exchanges.ts) — concept routes and close readings. A route reuses dated works so readers can switch paths at a shared text. Each exchange pairs a branch and current with a challenge, response, question and reading references.
- [src/branch-history.ts](src/branch-history.ts) — reading timelines and reconstructed debates. Dates belong to the cited work or witness. Add each branch to one timeline and use a direct edition link where available. A shared question does not imply direct historical influence.
- [src/flows.ts](src/flows.ts), [src/journeys.ts](src/journeys.ts), [src/reading.ts](src/reading.ts) — thematic flows, guided journeys, reading guides, excerpts and glossary
- `public/portraits/<id>.webp` — 256 × 256 thinker portraits

Each profile has a stable integer ID, tradition, era, dates, school or theme, summary, search aliases and reading link. Each chapter defines its own desktop positions, mobile rows and connections. Edges carry an editorial note and SVG curve controls. Solid arrows describe reception, including indirect reception and criticism; dashed links mark comparisons. Positions prioritize legibility over proportional time, and dates are approximate. Individual biblical voices are distinguished from the later books that preserve their teachings.

Readings draw primarily from the [Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/), [Internet Encyclopedia of Philosophy](https://iep.utm.edu/) and [USCCB biblical texts](https://bible.usccb.org/bible), particularly [Sirach 49](https://bible.usccb.org/bible/sirach/49). This is a growing curated collection, not an exhaustive historical survey.

## Design

Raphael’s *School of Athens* inspired the limestone, blue and terracotta palette. The landscape and portraits are AI-generated illustrations. EB Garamond and Source Sans 3 are bundled locally through Fontsource. The layout uses [Piccalilli’s flow utility](https://piccalil.li/blog/my-favourite-3-lines-of-css/) and a named type scale informed by [Figur’s typography guide](https://figur.fit/blog/ui-typography-rules-ai-agents). [MovieDive](https://moviedive.org/moviedive/) inspired navigation by connected subjects.

## How the site uses Blood

When you open a thinker’s profile, the site looks up incoming and outgoing connections without scanning every link in the collection. Search uses the same index to find matches in connection notes. Neighborhood maps and static thinker pages also use it. Filtered maps build a separate index so highlighting follows only visible connections.

The [TypeScript adapter](src/graph.ts) converts stable thinker IDs to consecutive numbers. The [Blood function `index_edges`](graph/lib.blood) groups links by both endpoints in linear time, preserving their original order. The adapter then retrieves the original links, including their direction, comparison flags and editorial notes.

In **Search**, **Recently added** lists the 12 newest profiles by descending portrait ID. **Recently viewed** keeps the last 40 distinct thinkers on this device. Choose **Compare last two** to reopen the most recent pair side by side. Typing in either collection ranks matches by relevance.

**Library → Compare** includes 12 featured questions with editorial notes on agreements and differences. The notes follow the pair in either order. Other pairs show their profiles, shared flow questions where available, and the connections recorded in the atlas.

In **Library → Compare**, choose two thinkers without a direct link and expand **Trace the connection** to explore a shortest path between them. Each step shows the original editorial note and links to the next intermediate profile. Historical arrows keep their recorded direction even when the path goes backwards. Shared ideas mark comparisons, so a path does not imply a chain of influence.

Select **Follow historical arrows only** to trace reception from the first thinker to the second. Blood skips comparisons and backward steps during the search, so it can find a longer historical route even when the shortest route mixes directions. For example, Plato → Aristotle → Thomas Aquinas → G. K. Chesterton includes criticism as well as influence. If a historical route exists only in reverse, Compare suggests swapping the thinkers.

Blood’s `shortest_path` runs a breadth-first search over the same index, visiting links in source order to settle ties. It returns the original edge numbers in reverse order. The adapter restores traversal order and retrieves the annotated links. The graph checks compare path lengths in both modes for every ordered pair against an independent JavaScript traversal.

Blood also powers four additional analyses over the same CSR index (kept resident in WASM memory for persistent graphs):

- `shared_lineage` runs directed historical searches for both single-thinker profile reach (`historicalReach`) and paired comparisons in **Library → Compare** (common historical influences and thinkers influenced by both, ordered by combined hop distance).
- `connected_components` verifies that both the 322-thinker atlas and the 75 [Branches of thought](/branches/) diagrams form single connected graphs.
- `topological_depths` runs Kahn’s topological sort during `pnpm check` to guarantee that directed historical arrows remain acyclic and measure longest reception chains.
- `bridge_edges` runs an iterative Tarjan bridge search to identify single-edge structural bridges across the atlas.

### Working on the graph engine

The browser and Node.js load the same [embedded WebAssembly module](src/graph-wasm.ts). You can edit the collection and run `pnpm check` without installing Blood. The check verifies that the module matches the source fingerprint and runs the WebAssembly tests.

To change the Blood code, install Blood (tested with 0.0.30) and LLVM’s `wasm-ld` (tested with LLD 22). Set `BLOOD` and `BLOOD_WASM_LD` if the executables are outside the usual locations. Run `pnpm build:graph` to run native tests, regenerate the embedded module and test it against the collection and a synthetic graph. Include the generated file with your source changes.

## Local verification

Validate the graph, build the atlas and run browser checks with `mise run verify`. Install dependencies first with `pnpm install --frozen-lockfile`. Install Chromium once with `pnpm exec playwright install chromium`.

### Performance and accessibility

Run `mise run test:site` after building to check the current export at 390 and 1440 pixels. Playwright checks rendering, keyboard focus on interactive pages, horizontal overflow, images and axe WCAG A/AA rules. Automated checks cover the configured routes only.

[Site budgets](.github/site-budget.json) limit the export size and each route's initial local assets. Sizes use KiB, with gzip estimates for text, combined JavaScript and CSS totals, and the largest individual image and font. The load timer measures local navigation through font and content readiness. CI also times the production build and saves measurements in the run summary. Review the failing route and asset changes before adjusting a limit.

### Editorial checks

Run `mise run check:content` after editing the atlas. This checks the graph, slugs, portraits, guides and journeys offline. Every focus map and the full timeline must retain the original relationships, direction and evidence. The check also compares mobile and desktop focus layouts and rejects repeated journey steps or duplicate reading prompts. Run `pnpm check:readings` separately for live source URLs.
