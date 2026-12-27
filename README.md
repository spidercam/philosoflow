# Philosophy Flow

An interactive atlas of philosophical traditions from antiquity through the twentieth century. Explore by thinker or school, follow an influence, or compare two approaches to a shared question.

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
