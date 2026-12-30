import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router";

import { App } from "./app";
import { routes } from "./router";

export { ADSENSE_CLIENT, PUBLIC_PAGES, SITE_NAME } from "./lib/seo";

/** The HTML of one page, for scripts/prerender.mjs. */
export async function render(path) {
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(`http://localhost${path}`));
  return renderToString(
    <App>
      <StaticRouterProvider router={createStaticRouter(handler.dataRoutes, context)} context={context} hydrate={false} />
    </App>
  );
}
