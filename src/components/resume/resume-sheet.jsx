import * as React from "react";

import { ACCENTS, SHEET_HEIGHT, SHEET_WIDTH, TEXT_SIZES } from "@/lib/constants";
import { cn } from "@/lib/utils";

import { paginate } from "./paginate";
import { buildSheetModel } from "./sheet-model";
import { TEMPLATE_COMPONENTS } from "./templates";

/**
 * Figma: Resume sheet (4:6). One A4 page laid out at 595 × 842 px. Scale it
 * with <ScaledSheet>; don't resize it directly.
 */
export function ResumeSheet({
  data,
  design,
  /** Fill empty sections with faded sample content. */
  withSample = false,
  className,
  /** Which page to show, counting from 0. */
  page = 0,
  /** Told how many pages the content needs. */
  onPageCount,
}) {
  const innerRef = React.useRef(null);
  const model = React.useMemo(() => buildSheetModel(data, withSample), [data, withSample]);
  const Template = TEMPLATE_COMPONENTS[design.template];
  const accent = ACCENTS.find((a) => a.id === design.accent)?.value ?? "var(--brand-pine)";
  const zoom = TEXT_SIZES.find((t) => t.id === design.textSize)?.scale ?? 1;

  const pageHeight = SHEET_HEIGHT / zoom;

  // Text reflows when a web font arrives, so the page breaks need another look.
  const [, recheck] = React.useReducer((n) => n + 1, 0);
  React.useEffect(() => {
    document.fonts.addEventListener("loadingdone", recheck);
    return () => document.fonts.removeEventListener("loadingdone", recheck);
  }, []);

  React.useLayoutEffect(() => {
    const inner = innerRef.current;
    const root = inner?.firstElementChild;
    if (!inner || !root) return;
    const scale = inner.getBoundingClientRect().width / (SHEET_WIDTH / zoom);
    // Not on screen yet, or <ScaledSheet> hasn't measured its container.
    if (!scale) return;
    const pages = paginate(root, pageHeight, scale, page);
    onPageCount?.(pages);
  });

  return (
    <div
      data-sheet-page
      // Clip, not hidden: a hidden box can still be scrolled to another page's slice.
      className={cn("relative overflow-clip bg-paper shadow-sheet", className)}
      style={{ width: SHEET_WIDTH, height: SHEET_HEIGHT, ["--accent-c"]: accent }}
    >
      {/* `zoom` reflows the text at the chosen size while the page stays A4. */}
      <div
        ref={innerRef}
        style={{
          zoom,
          width: SHEET_WIDTH / zoom,
          height: pageHeight,
          transform: page ? `translateY(${-page * pageHeight}px)` : undefined,
        }}
      >
        <Template m={model} />
      </div>
    </div>
  );
}

/**
 * Fits a ResumeSheet into whatever width its container has, keeping the
 * page's proportions. Shows the first page, or every page with `allPages`.
 * Until the container is measured it only holds the space, so the sample resumes
 * aren't in the home page's prerendered HTML.
 */
export function ScaledSheet({
  className,
  sheetClassName,
  maxScale = 1,
  allPages = false,
  ...sheet
}) {
  const ref = React.useRef(null);
  const [scale, setScale] = React.useState(0);
  const [pageCount, setPageCount] = React.useState(1);

  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(Math.min(maxScale, el.clientWidth / SHEET_WIDTH));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [maxScale]);

  return (
    // Search engines shouldn't quote a resume's text as the page's own.
    <div ref={ref} data-nosnippet="" className={cn("flex w-full flex-col gap-5", className)}>
      {Array.from({ length: allPages ? pageCount : 1 }, (_, i) => (
        <div
          key={i}
          className="relative mx-auto shrink-0"
          style={
            scale
              ? { width: SHEET_WIDTH * scale, height: SHEET_HEIGHT * scale }
              : { width: "100%", maxWidth: SHEET_WIDTH * maxScale, aspectRatio: `${SHEET_WIDTH} / ${SHEET_HEIGHT}` }
          }
        >
          {scale > 0 && (
            <div className="absolute top-0 left-0 origin-top-left" style={{ transform: `scale(${scale})` }}>
              <ResumeSheet
                {...sheet}
                className={sheetClassName}
                page={i}
                onPageCount={i === 0 && allPages ? setPageCount : undefined}
              />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
