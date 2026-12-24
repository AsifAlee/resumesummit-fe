import { useEffect } from "react";

const DEFAULT_TITLE = "ResumeSummit – Resume Builder";

/** Sets the browser tab's title to "<title> · ResumeSummit" while the page is shown. */
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · ResumeSummit` : DEFAULT_TITLE;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [title]);
}
