import fs from "node:fs";
import path from "node:path";

import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/** Makes `npm start` serve the built pages the way vercel.json does. */
const previewPages = {
  name: "preview-pages",
  configurePreviewServer(server) {
    const dist = path.resolve(server.config.root, server.config.build.outDir);
    server.middlewares.use((req, _res, next) => {
      const { pathname } = new URL(req.url, "http://localhost");
      if (pathname !== "/" && !path.extname(pathname)) {
        const page = path.join(pathname, "index.html");
        const isApp = /^\/(resumes(\/|$)|reset-password\/?$)/.test(pathname);
        req.url = fs.existsSync(path.join(dist, page)) ? page : isApp ? "/app.html" : "/404.html";
      }
      next();
    });
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), previewPages],
  resolve: {
    alias: { "@": path.resolve(import.meta.dirname, "src") },
  },
  // The backend only accepts requests from localhost:3000 (CLIENT_URL in backend/.env).
  server: { port: 3000, strictPort: true },
  preview: { port: 3000, strictPort: true },
});
