/**
 * Runs after the two Vite builds (see "build" in package.json). It turns the
 * built index.html into one file per public page with its own search tags and
 * content, and writes robots.txt and sitemap.xml.
 *
 *   index.html, guides/index.html, sign-in/index.html, ...   public pages
 *   app.html   the signed-in app, /resumes and below (see vercel.json)
 *   404.html   every other address
 *
 * Only pages marked `ads` in src/lib/seo.js get the AdSense script. AdSense
 * doesn't allow ads on forms, navigation, the app itself or error pages.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { loadEnv } from "vite";

const dist = path.resolve(process.argv[2] ?? "dist");
const bundle = path.resolve("node_modules/.prerender/entry-server.js");
const { render, PUBLIC_PAGES, SITE_NAME, ADSENSE_CLIENT } = await import(pathToFileURL(bundle).href);

// Vercel sets the second one itself, to the project's main domain.
const env = loadEnv("production", process.cwd(), "");
const address = env.SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL || "";
const site = address && new URL(/^https?:\/\//.test(address) ? address : `https://${address}`).origin;
if (!site) {
  console.warn("prerender: SITE_URL isn't set, so canonical links, link previews and the sitemap are left out.");
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const meta = (key, name, content) => `<meta ${key}="${name}" content="${esc(content)}" />`;

const adScript = `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}" crossorigin="anonymous"></script>`;
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

/** Where the page sits in the site, shown above its title in search results. */
function breadcrumbs(url, page) {
  const trail = [["/", "Home"]];
  if (page.parent) trail.push([page.parent, PUBLIC_PAGES[page.parent].name]);
  trail.push([url, page.heading ?? page.name]);
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([path, name], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${site}${path}`,
    })),
  });
}

function articleData(url, { heading, description, published, updated }) {
  const publisher = { "@type": "Organization", name: SITE_NAME, url: `${site}/` };
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: heading,
    description,
    image: `${site}/og-image.png`,
    datePublished: published,
    dateModified: updated,
    mainEntityOfPage: `${site}${url}`,
    author: publisher,
    publisher,
  });
}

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
  return jsonLd(data);
}

function replaceOnce(html, find, value) {
  if (!find.test(html)) throw new Error(`prerender: ${find} not found in index.html`);
  return html.replace(find, () => value);
}

// The fonts at the top of every public page. Asking for them early means the
// heading doesn't wait for the stylesheet, or change shape once it's drawn.
const fontLinks = ["barlow-condensed-latin-700-normal", "barlow-latin-400-normal"].map((name) => {
  const file = fs.readdirSync(path.join(dist, "assets")).find((f) => f.startsWith(name) && f.endsWith(".woff2"));
  if (!file) throw new Error(`prerender: no font file for ${name}`);
  return `<link rel="preload" href="/assets/${file}" as="font" type="font/woff2" crossorigin />`;
});

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");

function publicPage(url, page, content) {
  const { title, description } = page;
  const tags = [
    meta("property", "og:type", page.article ? "article" : "website"),
    meta("property", "og:site_name", SITE_NAME),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    meta("name", "twitter:card", "summary_large_image"),
  ];
  if (!page.form) tags.unshift(...fontLinks);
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
    if (page.article) tags.push(articleData(url, page));
    if (page.article || page.name) tags.push(breadcrumbs(url, page));
  }
  if (page.ads) tags.push(adScript);
  let html = replaceOnce(template, /<title>.*?<\/title>/s, `<title>${esc(title)}</title>`);
  html = replaceOnce(html, /<meta\s+name="description"[^>]*>/, meta("name", "description", description));
  html = replaceOnce(html, /<\/head>/, `  ${tags.join("\n    ")}\n  </head>`);
  return withContent(html, content);
}

function withContent(html, content) {
  return replaceOnce(html, /<div\s+id="root"\s+class="contents"\s*>\s*<\/div>/, `<div id="root" class="contents">${content}</div>`);
}

async function renderPage(url) {
  const content = await render(url);
  if (!content.includes("<h1")) throw new Error(`prerender: ${url} came out empty`);
  return content;
}

function write(file, text) {
  const target = path.join(dist, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, text);
}

const privatePage = replaceOnce(template, /<\/head>/, `  ${meta("name", "robots", "noindex")}\n  </head>`);
write("app.html", privatePage);
write("404.html", withContent(privatePage, await renderPage("/404")));

for (const [url, page] of Object.entries(PUBLIC_PAGES)) {
  // The sign-in and sign-up forms need the browser, so they come without content.
  write(path.join(url, "index.html"), publicPage(url, page, page.form ? "" : await renderPage(url)));
}

// Private pages aren't blocked here: crawlers have to open them to see "noindex".
write("robots.txt", `User-agent: *\nAllow: /\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ""}`);
if (site) {
  const urls = Object.entries(PUBLIC_PAGES)
    .filter(([, page]) => !page.form)
    .map(([url, { updated, images = [] }]) => {
      const lastmod = updated ? `<lastmod>${updated}</lastmod>` : "";
      const pictures = images.map((src) => `<image:image><image:loc>${site}${src}</image:loc></image:image>`).join("");
      return `  <url><loc>${site}${url}</loc>${lastmod}${pictures}</url>`;
    });
  write(
    "sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls.join("\n")}\n</urlset>\n`
  );
}
console.log(`prerender: ${Object.keys(PUBLIC_PAGES).length} public pages written${site ? ` for ${site}` : ""}`);
process.exit(0);
