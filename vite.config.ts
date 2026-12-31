import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  server: { port: 4309, strictPort: true },
  // Production prerenders each branch. In development serve the same entry
  // point on direct visits, keeping the browser URL for the branch router.
  plugins: [{
    name: "branch-pages",
    configureServer(server) {
      server.middlewares.use((request, _response, next) => {
        request.url = request.url?.replace(/^\/branches\/[a-z0-9-]+\/?(?=\?|$)/, "/branches/index.html");
        next();
      });
    },
  }],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        branches: resolve(import.meta.dirname, "branches/index.html"),
        daily: resolve(import.meta.dirname, "daily/index.html"),
        discover: resolve(import.meta.dirname, "discover/index.html"),
        support: resolve(import.meta.dirname, "support/index.html"),
      },
    },
  },
});
