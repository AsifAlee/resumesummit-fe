/**
 * Runs after the two Vite builds (see "build" in package.json). It turns the
 * built index.html into one file per public page with its own search tags, puts
 * the home page's content in the HTML, and writes robots.txt and sitemap.xml.
 *
 *   index.html, sign-in/index.html, sign-up/index.html   public pages
 *   app.html   every other address (see vercel.json); not for search engines
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { loadEnv } from "vite";

const dist = path.resolve(process.argv[2] ?? "dist");
const bundle = path.resolve("node_modules/.prerender/entry-server.js");
const { render, PUBLIC_PAGES, SITE_NAME } = await import(pathToFileURL(bundle).href);

// Vercel sets the second one itself, to the project's main domain.
const env = loadEnv("production", process.cwd(), "");
const address = env.SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL || "";
const site = address && new URL(/^https?:\/\//.test(address) ? address : `https://${address}`).origin;
if (!site) {
  console.warn("prerender: SITE_URL isn't set, so canonical links, link previews and the sitemap are left out.");
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const meta = (key, name, content) => `<meta ${key}="${name}" content="${esc(content)}" />`;

function structuredData() {
  const { description } = PUBLIC_PAGES["/"];
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", name: SITE_NAME, url: `${site}/` },
      { "@type": "Organization", name: SITE_NAME, url: `${site}/`, logo: `${site}/icon.png` },
      {
        "@type": "WebApplication",
        name: SITE_NAME,
        url: `${site}/`,
        description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
    ],
  };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
}

function replaceOnce(html, find, value) {
  if (!find.test(html)) throw new Error(`prerender: ${find} not found in index.html`);
  return html.replace(find, () => value);
}

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

function publicPage(url, { title, description }, content) {
  const tags = [
    meta("property", "og:type", "website"),
    meta("property", "og:site_name", SITE_NAME),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    meta("name", "twitter:card", "summary_large_image"),
  ];
  if (site) {
    tags.push(
      `<link rel="canonical" href="${site}${url}" />`,
      meta("property", "og:url", `${site}${url}`),
      meta("property", "og:image", `${site}/og-image.png`),
      meta("property", "og:image:width", "1200"),
      meta("property", "og:image:height", "630"),
      meta("property", "og:image:alt", "ResumeSummit, a free online resume builder")
    );
    if (url === "/") tags.push(structuredData());
  }
  let html = replaceOnce(template, /<title>.*?<\/title>/s, `<title>${esc(title)}</title>`);
  html = replaceOnce(html, /<meta\s+name="description"[^>]*>/, meta("name", "description", description));
  html = replaceOnce(html, /<\/head>/, `  ${tags.join("\n    ")}\n  </head>`);
  return replaceOnce(html, /<div\s+id="root"\s+class="contents"\s*>\s*<\/div>/, `<div id="root" class="contents">${content}</div>`);
}

function write(file, text) {
  const target = path.join(dist, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, text);
}

write("app.html", replaceOnce(template, /<\/head>/, `  ${meta("name", "robots", "noindex")}\n  </head>`));

for (const [url, page] of Object.entries(PUBLIC_PAGES)) {
  // The forms need the browser, so only the home page comes with its content.
  const content = url === "/" ? await render(url) : "";
  if (url === "/" && !content.includes("<h1")) throw new Error("prerender: the home page came out empty");
  write(path.join(url, "index.html"), publicPage(url, page, content));
}

// Private pages aren't blocked here: crawlers have to open them to see "noindex".
write("robots.txt", `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ""}`);
if (site) {
  const urls = Object.keys(PUBLIC_PAGES).map((url) => `  <url><loc>${site}${url}</loc></url>`);
  write(
    "sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`
  );
}
console.log(`prerender: ${Object.keys(PUBLIC_PAGES).length} public pages written${site ? ` for ${site}` : ""}`);
process.exit(0);
