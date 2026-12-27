# Philosoflow

Use pnpm with the frozen lockfile. Vite serves development builds. The production build uses esbuild and prerenders into `dist/`. Regenerate `src/graph-wasm.ts` with `pnpm build:graph` after changing the Blood graph code.

## Local verification

Run `mise run verify` before pushing. See the README for prerequisites.
