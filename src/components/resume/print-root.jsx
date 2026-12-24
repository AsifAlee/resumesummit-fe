import * as React from "react";
import { createPortal } from "react-dom";

import { useCurrentResume } from "@/context/current-resume-context";

import { ResumeSheet } from "./resume-sheet";

/**
 * Off-screen, full-size copy of every page without sample text. Only this is
 * visible when printing (see the @media print rules in globals.css). It sits
 * directly in <body> so the rest of the app can be dropped from the printout.
 */
export function PrintRoot({ onPageCount }) {
  const { resume } = useCurrentResume();
  const [pages, setPages] = React.useState(1);

  return createPortal(
    <div id="print-root" aria-hidden className="pointer-events-none fixed top-0 -left-[10000px]">
      {Array.from({ length: pages }, (_, i) => (
        <div key={i} className="print-page">
          <ResumeSheet
            data={resume.data}
            design={resume.design}
            page={i}
            onPageCount={
              i === 0
                ? (n) => {
                    setPages(n);
                    onPageCount?.(n);
                  }
                : undefined
            }
          />
        </div>
      ))}
    </div>,
    document.body
  );
}
