/** Space kept clear around a page break, in sheet px. Page 1 uses the template's own top padding. */
const PAGE_TOP = 40;
const PAGE_BOTTOM = 36;

/** Rounding slack when comparing positions, in sheet px. */
const SLACK = 0.5;

const isList = (el) => el?.tagName === "UL" || el?.tagName === "OL";

/** Blocks that never split across pages. */
function isUnbreakable(el) {
  if (el.dataset.keep !== undefined || el.childElementCount === 0) return true;
  if (["P", "H1", "H2", "HEADER"].includes(el.tagName)) return true;
  if (el.tagName === "LI") return !el.querySelector("ul, ol");
  return getComputedStyle(el).columnCount !== "auto";
}

/** Headings and lead-in lines that mustn't be left alone at the bottom of a page. */
function keepsWithNext(el) {
  if (el.tagName === "H2" || el.dataset.keep === "next") return true;
  if (el.tagName !== "P" || !el.parentElement?.classList.contains("sheet-rt")) return false;
  if (isList(el.nextElementSibling)) return true;
  // A fully bold paragraph reads as a heading, e.g. a project name.
  const bold = el.querySelector("strong")?.textContent?.trim();
  return !!bold && bold === el.textContent?.trim() && !!el.nextElementSibling;
}

function collectBlocks(el, out = []) {
  for (const child of Array.from(el.children)) {
    if (isUnbreakable(child)) out.push(child);
    else collectBlocks(child, out);
  }
  return out;
}

/**
 * Breaks a template into pages. The template stays one tall column of pages:
 * any block that would cross a page edge gets a top margin that moves it to
 * the next page. Columns sit side by side in that flow, so each one breaks on
 * its own and tinted sidebars run the full height.
 *
 * Only the blocks on `pageIndex` are left visible, so a page showing that
 * slice doesn't carry the other pages' text into a PDF or a screen reader.
 *
 * @param scale screen px per sheet px, to undo zoom and transforms
 * @returns the number of pages
 */
export function paginate(root, pageHeight, scale, pageIndex) {
  root.querySelectorAll("[data-page-push]").forEach((el) => {
    el.style.removeProperty("margin-top");
    delete el.dataset.pagePush;
  });
  root.querySelectorAll("[data-page-off]").forEach((el) => {
    el.style.removeProperty("visibility");
    delete el.dataset.pageOff;
  });
  root.style.height = "auto";

  const origin = root.getBoundingClientRect().top;
  const box = (el) => {
    const r = el.getBoundingClientRect();
    return { top: (r.top - origin) / scale, bottom: (r.bottom - origin) / scale };
  };
  const blocks = collectBlocks(root);
  const contentBottom = () => Math.max(0, ...blocks.map((b) => box(b).bottom));

  // Content that fits one page is left exactly as designed.
  if (contentBottom() > pageHeight + 1) {
    const pageStart = (page) => (page > 0 ? page * pageHeight + PAGE_TOP : 0);
    const pageOf = (top) => Math.max(0, Math.floor((top + SLACK) / pageHeight));

    // Each push can send us back over a heading; the cap is only a safety net.
    let steps = blocks.length * 5;
    for (let i = 0; i < blocks.length && steps > 0; i++, steps--) {
      const { top, bottom } = box(blocks[i]);
      const page = pageOf(top);
      const limit = (page + 1) * pageHeight - PAGE_BOTTOM;
      const fitsOnAPage = bottom - top <= pageHeight - PAGE_TOP - PAGE_BOTTOM;

      let target;
      if (top < pageStart(page) - SLACK) target = pageStart(page);
      else if (bottom > limit + SLACK && fitsOnAPage) target = pageStart(page + 1);
      else continue;

      // Bring the heading along, unless it already starts this page.
      let first = i;
      while (first > 0 && keepsWithNext(blocks[first - 1])) first--;
      if (box(blocks[first]).top <= pageStart(page) + SLACK) first = i;

      // Move the outermost wrapper that starts here, so borders and side labels follow.
      let unit = blocks[first];
      while (unit.parentElement && unit.parentElement !== root && unit.parentElement.firstElementChild === unit) {
        unit = unit.parentElement;
      }
      const push = () => {
        const margin = parseFloat(getComputedStyle(unit).marginTop) || 0;
        unit.style.marginTop = `${margin + target - box(blocks[first]).top}px`;
      };
      unit.dataset.pagePush = "";
      push();
      // Collapsing margins can swallow part of the first push.
      if (Math.abs(box(blocks[first]).top - target) > SLACK) push();
      i = first - 1;
    }
  }

  const pages = Math.max(1, Math.ceil((contentBottom() - 1) / pageHeight));
  root.style.height = `${pages * pageHeight}px`;

  if (pages > 1) {
    for (const block of blocks) {
      const { top, bottom } = box(block);
      if (bottom <= pageIndex * pageHeight || top >= (pageIndex + 1) * pageHeight) {
        block.style.visibility = "hidden";
        block.dataset.pageOff = "";
      }
    }
  }
  return pages;
}
