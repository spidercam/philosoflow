# Philosophy Flow

An interactive atlas of philosophical traditions from antiquity through the twentieth century. Explore by thinker or school, follow an influence, or compare two approaches to a shared question.

The site uses React and TypeScript for the interface and [Blood](https://blood-lang.org/) compiled to WebAssembly to [index connections between thinkers](#how-the-site-uses-blood).

## Asian philosophy maps

- [Chinese Philosophy](https://www.philosoflow.org/#chinese-philosophy) follows debates over human nature, knowledge, ritual and government.
- [South Asian Philosophy](https://www.philosoflow.org/#south-asian-philosophy) compares Jain, Buddhist and Vedānta accounts of selfhood and includes Ambedkar’s anti-caste thought.
- [Korea & Japan](https://www.philosoflow.org/#korea-japan) connects Korean and Japanese thinkers with Chinese Chan and Neo-Confucian thought.

## Five flows

Explore [Metaphysics](https://www.philosoflow.org/#reality), [Epistemology](https://www.philosoflow.org/#knowledge), [Ethics](https://www.philosoflow.org/#morality), [Political and Social Philosophy](https://www.philosoflow.org/#justice) and [Logic](https://www.philosoflow.org/#reasoning). The timeline orders perspectives historically. Follow links trace selected influences across the collection.

## Local development

Use Node 22.12+ and pnpm. Run `pnpm install --frozen-lockfile` and `pnpm dev`. Run `pnpm build` for a type check and static production build. Serve `dist/` at the domain root. No accounts, database or API keys are required.

## Growing the collection

See the [expansion plan and worked example](EXPANSION.md) for suggested batches and a publishing checklist. Run `pnpm check` to validate the map data and portrait files.

## Editorial model

Edit `src/data.ts` to expand the collection. Each record has a stable ID, tradition, dates, school or theme, summary and reading link. Each chapter defines its own map positions and connections. Edges carry a reading note and SVG curve controls. Arrows describe reception, including indirect reception and criticism. Dashed connections mark comparisons. Positions prioritize legibility over proportional time. Dates are approximate. Individual biblical voices are distinguished from the later books that preserve their teachings.

Readings include the [Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/) and [USCCB biblical texts](https://bible.usccb.org/bible), particularly [Sirach 49](https://bible.usccb.org/bible/sirach/49). This is a starter collection, not a comprehensive historical survey.

## Design

Raphael’s *School of Athens* inspired the limestone, blue and terracotta palette. The landscape and portraits are AI-generated illustrations. EB Garamond and Source Sans 3 are bundled locally through Fontsource. The layout uses [Piccalilli’s flow utility](https://piccalil.li/blog/my-favourite-3-lines-of-css/) and a named type scale informed by [Figur’s typography guide](https://figur.fit/blog/ui-typography-rules-ai-agents). [MovieDive](https://moviedive.org/moviedive/) inspired navigation by connected subjects.

## How the site uses Blood

When you open a thinker’s profile, the site looks up incoming and outgoing connections without scanning every link in the collection. Search uses the same index to find matches in connection notes. Neighborhood maps and static thinker pages also use it. Filtered maps build a separate index so highlighting follows only visible connections.

The [TypeScript adapter](src/graph.ts) converts stable thinker IDs to consecutive numbers. The [Blood function `index_edges`](graph/lib.blood) groups links by both endpoints in linear time, preserving their original order. The adapter then retrieves the original links, including their direction, comparison flags and editorial notes.

### Working on the graph engine

The browser and Node.js load the same [embedded WebAssembly module](src/graph-wasm.ts). You can edit [the collection](src/data.ts) and run `pnpm check` without installing Blood. The check verifies that the module matches the source fingerprint and runs the WebAssembly tests.

To change the Blood code, install Blood (tested with 0.0.24) and LLVM’s `wasm-ld` (tested with LLD 22). Set `BLOOD` and `BLOOD_WASM_LD` if the executables are outside the usual locations. Run `pnpm build:graph` to run native tests, regenerate the embedded module and test it against the collection and a synthetic graph. Include the generated file with your source changes.
