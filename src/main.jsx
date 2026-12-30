import "./fonts";
import "./globals.css";

import { createRoot, hydrateRoot } from "react-dom/client";
import { createBrowserRouter, matchRoutes, RouterProvider } from "react-router";

import { App } from "./app";
import { routes } from "./router";

// After a new deploy, a tab that was already open can ask for a script that no
// longer exists. Reload to get the new version, but not over and over.
window.addEventListener("vite:preloadError", (event) => {
  try {
    const key = "resumesummit.reloadedAt";
    if (Date.now() - Number(sessionStorage.getItem(key)) < 30_000) return;
    sessionStorage.setItem(key, String(Date.now()));
  } catch {
    return;
  }
  event.preventDefault();
  window.location.reload();
});

const root = document.getElementById("root");
// Public pages arrive with their HTML already in place (scripts/prerender.mjs).
const prerendered = root.hasChildNodes();

if (prerendered) {
  // Have the page's code ready first, so React picks up the HTML that's there
  // instead of showing a spinner over it.
  await Promise.all(
    (matchRoutes(routes, window.location) ?? []).map(async ({ route }) => {
      if (!route.lazy) return;
      Object.assign(route, await route.lazy());
      delete route.lazy;
    })
  );
}

const app = (
  <App>
    <RouterProvider router={createBrowserRouter(routes)} />
  </App>
);

if (prerendered) hydrateRoot(root, app);
else createRoot(root).render(app);
