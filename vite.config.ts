import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        daily: resolve(import.meta.dirname, "daily/index.html"),
        support: resolve(import.meta.dirname, "support/index.html"),
      },
    },
  },
});
