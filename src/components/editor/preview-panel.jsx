import { Maximize2 } from "lucide-react";
import * as React from "react";

import { ScaledSheet } from "@/components/resume/resume-sheet";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { useCurrentResume } from "@/context/current-resume-context";
import { useEditor } from "@/context/editor-context";
import { TEMPLATES } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** Figma: "Preview" column — live sheet with sample text faded. */
export function PreviewPanel({ className }) {
  const { resume } = useCurrentResume();
  const [open, setOpen] = React.useState(false);
  const template = TEMPLATES.find((t) => t.id === resume.design.template);

  // Keep the marked line in view when it's on a later page.
  const { focused } = useEditor();
  const pagesRef = React.useRef(null);
  React.useEffect(() => {
    if (!focused) return;
    // Every page holds a full copy of the resume, so find the copy that's showing.
    const marked = Array.from(pagesRef.current?.querySelectorAll(".bg-marker, .is-marked") ?? []);
    marked
      .find((el) => {
        const page = el.closest("[data-sheet-page]")?.getBoundingClientRect();
        const mark = el.getBoundingClientRect();
        return page && mark.top < page.bottom && mark.bottom > page.top;
      })
      ?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [focused]);

  return (
    <aside aria-label="Live preview" className={cn("flex flex-col items-center bg-mist px-[30px] py-10", className)}>
      <div className="flex w-full max-w-[500px] flex-col gap-5">
        <div className="flex items-center justify-between text-sm">
          <span className="text-ink">{template?.name} template</span>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="rounded-sm font-medium text-pine outline-none hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Open full size
          </button>
        </div>
        <div ref={pagesRef}>
          <ScaledSheet allPages data={resume.data} design={resume.design} withSample />
        </div>
        <p className="text-center text-[13px] leading-[18px] text-muted-ink">
          Faded text is sample content. It won’t appear in your download.
        </p>
      </div>
      <FullSizeDialog open={open} onOpenChange={setOpen} />
    </aside>
  );
}

export function FullSizeDialog({ open, onOpenChange }) {
  const { resume } = useCurrentResume();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[94dvh] w-auto max-w-[calc(100vw-2rem)] overflow-auto bg-mist p-6 sm:max-w-none sm:p-10">
        <DialogTitle className="sr-only">Full-size preview</DialogTitle>
        <div className="hidden w-[595px] max-w-full sm:block">
          <ScaledSheet allPages data={resume.data} design={resume.design} withSample />
        </div>
        <div className="w-[80vw] sm:hidden">
          <ScaledSheet allPages data={resume.data} design={resume.design} withSample />
        </div>
      </DialogContent>
    </Dialog>
  );
}

/** Compact preview for small screens (Figma M3 shows the sheet above the form). */
export function MobilePreview() {
  const { resume } = useCurrentResume();
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative h-[190px] overflow-hidden bg-mist px-6 pt-4 lg:hidden">
      <ScaledSheet data={resume.data} design={resume.design} withSample />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-mist to-transparent" />
      <Button
        variant="outline"
        size="md"
        onClick={() => setOpen(true)}
        className="absolute right-3 bottom-3 bg-paper/95"
      >
        <Maximize2 /> Preview
      </Button>
      <FullSizeDialog open={open} onOpenChange={setOpen} />
    </div>
  );
}
