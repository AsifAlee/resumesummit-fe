import { useEffect } from "react";

import { PUBLIC_PAGES } from "@/lib/seo";

const DEFAULT_TITLE = PUBLIC_PAGES["/"].title;

/**
 * Sets the browser tab's title while the page is shown. Public pages keep the
 * one from seo.js, so search engines that run scripts see the same title as the
 * HTML has. Others get "<title> · ResumeSummit".
 */
export function usePageTitle(title) {
  useEffect(() => {
    const page = PUBLIC_PAGES[window.location.pathname.replace(/(.)\/+$/, "$1")];
    document.title = page?.title ?? (title ? `${title} · ResumeSummit` : DEFAULT_TITLE);
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);
}
