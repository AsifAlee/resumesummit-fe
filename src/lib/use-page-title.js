import { useEffect } from "react";

import { PUBLIC_PAGES } from "@/lib/seo";

const DEFAULT_TITLE = PUBLIC_PAGES["/"].title;

/** Sets the browser tab's title to "<title> · ResumeSummit" while the page is shown. */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ResumeSummit` : DEFAULT_TITLE;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);
}
