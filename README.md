# Philosophy Flow

An interactive atlas of ancient Greek philosophy and Hebrew prophetic and wisdom traditions. Explore by thinker or school, follow an influence, or compare two approaches to a shared question.

## Local development

Use Node 22.12+ and npm. Run `npm ci` and `npm run dev`. Run `npm run build` for a type check and static production build. Serve `dist/` at the domain root. No accounts, database or API keys are required.

## Growing the collection

See the [expansion plan and worked example](EXPANSION.md) for suggested batches and a publishing checklist. Run `npm run check` to validate the map data and portrait files.

## Editorial model

Edit `src/data.ts` to expand the collection. Each record has a stable ID, tradition, dates, school or theme, summary and reading link. Each chapter defines its own map positions and connections. Edges carry a reading note and SVG curve controls. Arrows describe reception, including indirect reception and criticism. Dashed connections mark comparisons. Positions prioritize legibility over proportional time. Dates are approximate. Individual biblical voices are distinguished from the later books that preserve their teachings.

Readings include the [Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/) and [USCCB biblical texts](https://bible.usccb.org/bible), particularly [Sirach 49](https://bible.usccb.org/bible/sirach/49). This is a starter collection, not a comprehensive historical survey.

## Design

Raphael’s *School of Athens* inspired the limestone, blue and terracotta palette. The landscape and portraits are AI-generated illustrations. EB Garamond and Source Sans 3 are bundled locally through Fontsource. The layout uses [Piccalilli’s flow utility](https://piccalil.li/blog/my-favourite-3-lines-of-css/) and a named type scale informed by [Figur’s typography guide](https://figur.fit/blog/ui-typography-rules-ai-agents). [MovieDive](https://moviedive.org/moviedive/) inspired navigation by connected subjects.
