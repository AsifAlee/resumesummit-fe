import "./fonts";
import "./globals.css";

import { createRoot, hydrateRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";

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
const app = (
  <App>
    <RouterProvider router={createBrowserRouter(routes)} />
  </App>
);

// The home page arrives with its HTML already in place (scripts/prerender.mjs).
if (root.hasChildNodes() && window.location.pathname === "/") hydrateRoot(root, app);
else createRoot(root).render(app);
