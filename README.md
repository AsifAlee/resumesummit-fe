# ResumeSummit frontend

A React app built with [Vite](https://vite.dev) and [React Router](https://reactrouter.com), written in JavaScript. Styling is Tailwind CSS with shadcn/ui components.

## Running it

```bash
npm install
npm run dev       # http://localhost:3000, reloads as you edit
npm run build     # production build into dist/
npm start         # serves the production build on http://localhost:3000
npm run lint
```

Sign-in needs the backend running (`npm start` in `../backend`, port 5002). The backend only accepts requests from `http://localhost:3000`, so keep that port.

## Settings

`.env.local` holds the backend address:

```
VITE_API_URL=http://localhost:5002/api
```

Only variables starting with `VITE_` reach the browser.

## Where things are

- `src/main.jsx`: starts the app in the browser. `src/entry-server.jsx` renders it during the build.
- `src/router.jsx`: every page and its address.
- `src/pages/`: one folder per page; layouts hold the shared parts of a group of pages.
- `src/content/`: the guides. `guides.js` lists them; each one's text is in `guides/<slug>.jsx`.
- `src/components/`: shared components. `resume/templates.jsx` has the resume templates.
- `src/context/`: sign-in, saved resumes and editor state.
- `src/lib/`: helpers, constants, form schemas and the API client.
- `src/fonts.js`: the fonts the app and templates use.
- `public/`: the logo and icons, served as-is.

## Search engines

`npm run build` also runs `scripts/prerender.mjs`, which puts each public page's content into its HTML and writes the search tags, `robots.txt` and `sitemap.xml`. Titles and descriptions are in `src/lib/seo.js`. The picture shown when a link is shared is `public/og-image.png`.

The words on `/templates` are in `src/content/templates.js`. Its pictures are made by `node scripts/template-images.mjs`; run that again after changing a template.

Canonical links, link previews and the sitemap need the site's address. On Vercel it's found automatically. Anywhere else, or to choose a different domain, set `SITE_URL` (for example `https://example.com`) when building.

## Ads

Only pages marked `ads: true` in `src/lib/seo.js` load the AdSense script: the home page and the guides. AdSense rejects sites that show ads on forms, navigation, the app or error pages, so don't add the script to `index.html`. Going from an ad page to sign-in or the app loads a fresh document without the script (`src/lib/ads.js`). `public/ads.txt` names the AdSense account.

## Deploying

Build with `npm run build`, not `vite build`, or the search pages are left out. Public pages have their own HTML file. `/reset-password`, `/resumes` and everything below `/resumes` must be answered with `app.html`, or opening such a link directly gives a 404. `vercel.json` does this on Vercel. Any other new private page needs a line there too. Vercel answers any other address with `404.html`.
