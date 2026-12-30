import { redirectDocument } from "react-router";

import { PUBLIC_PAGES } from "@/lib/seo";

/** Whether this tab's document was one of the pages that come with the ad script. */
const loadedWithAds =
  typeof window !== "undefined" &&
  Boolean(PUBLIC_PAGES[window.location.pathname.replace(/(.)\/+$/, "$1")]?.ads);

/**
 * Route loader for screens that must not show ads: sign-in, sign-up and the app.
 * Once the ad script has loaded it stays for as long as the document does, so
 * going from an ad page to one of these loads a fresh document without it.
 */
export function leaveAdsBehind({ request }) {
  if (!loadedWithAds) return null;
  const { pathname, search } = new URL(request.url);
  return redirectDocument(pathname + search);
}
