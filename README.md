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

- `src/main.jsx`: starts the app.
- `src/router.jsx`: every page and its address.
- `src/pages/`: one folder per page; layouts hold the shared parts of a group of pages.
- `src/components/`: shared components. `resume/templates.jsx` has the resume templates.
- `src/context/`: sign-in, saved resumes and editor state.
- `src/lib/`: helpers, constants, form schemas and the API client.
- `src/fonts.js`: the fonts the app and templates use.
- `public/`: the logo and icons, served as-is.

## Deploying

This is a single-page app: every address is handled by `index.html`. The host must send unknown paths to `index.html`, or opening a link like `/resumes` directly gives a 404. On Vercel, add a `vercel.json` with:

```json
{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }
```
