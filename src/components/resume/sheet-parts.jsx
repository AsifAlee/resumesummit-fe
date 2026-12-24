import * as React from "react";

import { useEditor } from "@/context/editor-context";
import { cn } from "@/lib/utils";

/** Faded wrapper for sample content. */
export function Faded({
  sample,
  /** False hides the block entirely (an empty section in the real resume). */
  show = true,
  className,
  children,
  as: Tag = "div",
}) {
  if (!show) return null;
  return <Tag className={cn(sample && "opacity-30", className)}>{children}</Tag>;
}

/**
 * Yellow marker behind the part of the sheet that matches the field the user
 * is typing in. `keys` may be a list or a prefix ("experience.abc." matches
 * every field of that job).
 */
export function Mark({
  keys,
  prefix,
  /** Never split this block across two pages. */
  keep,
  className,
  children,
  as: Tag = "span",
}) {
  const { focused } = useEditor();
  const on =
    !!focused &&
    ((keys?.includes(focused) ?? false) || (prefix ? focused.startsWith(prefix) : false));
  return (
    <Tag
      data-keep={keep ? "" : undefined}
      className={cn(
        "rounded-[2px] transition-[background-color,box-shadow] duration-200",
        on && "bg-marker shadow-[0_0_0_3px_var(--surface-marker)]",
        className
      )}
    >
      {children}
    </Tag>
  );
}

/**
 * Renders rich text written in our own Tiptap editor. When the user's cursor
 * is in bullet N of this field, bullet N gets the marker.
 */
export function RichHtml({
  html,
  /** e.g. "experience.<id>.description" */
  focusKey,
  className,
}) {
  const ref = React.useRef(null);
  const { focused } = useEditor();

  let markedIndex = -1;
  if (focusKey && focused?.startsWith(`${focusKey}.`)) {
    markedIndex = Number(focused.slice(focusKey.length + 1));
  }
  const wholeMarked = !!focusKey && focused === focusKey;

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.querySelectorAll("li.is-marked").forEach((li) => li.classList.remove("is-marked"));
    if (markedIndex >= 0) {
      el.querySelectorAll(":scope > ul > li, :scope > ol > li")[markedIndex]?.classList.add("is-marked");
    }
  }, [markedIndex, html]);

  return (
    <div
      ref={ref}
      className={cn(
        "sheet-rt rounded-[2px] transition-colors",
        wholeMarked && "bg-marker shadow-[0_0_0_3px_var(--surface-marker)]",
        className
      )}
      // Content comes from our own Tiptap editor (no raw user HTML input).
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
