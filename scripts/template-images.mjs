/**
 * Makes public/templates/<id>.jpg, the pictures on the /templates page, by
 * photographing the sample resume in each template. Run it again after changing
 * a template or the sample (macOS, needs Google Chrome):
 *
 *   node scripts/template-images.mjs
 */
import { execFile } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";

import { createServer } from "vite";

const run = promisify(execFile);
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const out = path.resolve("public/templates");
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "template-images-"));
const PORT = 3199;

const page = `<!doctype html><html lang="en"><body style="margin:0;overflow:hidden"><div id="sheet"></div>
<script type="module">
import "/src/fonts.js";
import "/src/globals.css";
import React from "react";
import { createRoot } from "react-dom/client";
import { ResumeSheet } from "/src/components/resume/resume-sheet.jsx";
import { SAMPLE_DATA } from "/src/lib/sample.js";
import { EditorProvider } from "/src/context/editor-context.jsx";
import { TEMPLATES } from "/src/lib/constants.js";
const template = new URLSearchParams(location.search).get("id");
// The sample has no photo of its own, so those templates show the placeholder.
const withSample = Boolean(TEMPLATES.find((t) => t.id === template)?.photo);
createRoot(document.getElementById("sheet")).render(
  React.createElement(EditorProvider, null,
    React.createElement(ResumeSheet, { data: SAMPLE_DATA, withSample, design: { template, accent: "pine", textSize: "medium" } })));
</script></body></html>`;

const server = await createServer({
  server: { port: PORT, strictPort: true },
  plugins: [
    {
      name: "sheet-page",
      configureServer(s) {
        s.middlewares.use("/__sheet", async (req, res) => {
          res.setHeader("Content-Type", "text/html");
          res.end(await s.transformIndexHtml("/__sheet.html", page));
        });
      },
    },
  ],
});

try {
  await server.listen();
  const { TEMPLATES, SHEET_WIDTH, SHEET_HEIGHT } = await server.ssrLoadModule("/src/lib/constants.js");
  fs.mkdirSync(out, { recursive: true });
  const shoot = async (id, file) =>
    run(chrome, [
      "--headless=new", "--hide-scrollbars", "--force-device-scale-factor=1.25", "--virtual-time-budget=8000",
      `--user-data-dir=${path.join(tmp, "profile")}`, `--window-size=${SHEET_WIDTH},${SHEET_HEIGHT}`,
      `--screenshot=${file}`, `http://localhost:${PORT}/__sheet?id=${id}`,
    ]);
  // The first visit makes Vite prepare its packages and reload, so it doesn't count.
  await shoot(TEMPLATES[0].id, path.join(tmp, "warm-up.png"));
  for (const { id } of TEMPLATES) {
    const png = path.join(tmp, `${id}.png`);
    await shoot(id, png);
    await run("sips", ["-s", "format", "jpeg", "-s", "formatOptions", "70", png, "--out", path.join(out, `${id}.jpg`)]);
    console.log(id);
  }
} finally {
  await server.close();
  fs.rmSync(tmp, { recursive: true, force: true });
}
process.exit(0);
