import { Check } from "lucide-react";
import { Link } from "react-router";

import { ScaledSheet } from "@/components/resume/resume-sheet";
import { buttonVariants } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useCurrentResume } from "@/context/current-resume-context";
import { ACCENTS, TEMPLATES, TEXT_SIZES } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** Step 1: every template drawn with the user's own details, and a large preview. */
export function TemplateView() {
  const { resume, updateDesign } = useCurrentResume();
  const base = `/resumes/${resume.id}`;

  return (
    <div className="flex h-full">
      <div className="flex min-w-0 flex-1 flex-col lg:max-w-[800px]">
        <div className="min-h-0 flex-1 overflow-y-auto px-5 pt-6 pb-10 sm:px-12 sm:pt-9">
          <h1 className="page-title text-ink">
            Choose a template
          </h1>
          <p className="mt-1.5 text-base text-muted-ink">
            Pick the look you like. You can switch at any time, and your details carry over.
          </p>
          {!resume.data.photo && TEMPLATES.find((t) => t.id === resume.design.template)?.photo && (
            <p className="mt-1.5 text-base text-muted-ink">
              This template has room for a photo.{" "}
              <Link to={`${base}/details/personal`} className="font-medium text-pine hover:underline">
                Add yours
              </Link>
            </p>
          )}

          <div
            role="radiogroup"
            aria-label="Template"
            className="mt-7 grid grid-cols-2 gap-x-[22px] gap-y-7 sm:grid-cols-3"
          >
            {TEMPLATES.map((t) => {
              const selected = resume.design.template === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => updateDesign({ template: t.id })}
                  className="group flex flex-col gap-3 rounded-control text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span
                    className={cn(
                      "relative block w-full transition-shadow",
                      selected
                        ? "shadow-[0_0_0_3px_var(--brand-pine)]"
                        : "group-hover:shadow-[0_0_0_2px_var(--border-field)]"
                    )}
                  >
                    <ScaledSheet
                      data={resume.data}
                      design={{ ...resume.design, template: t.id }}
                      withSample
                      sheetClassName="pointer-events-none"
                    />
                    {selected && (
                      <span className="absolute top-0 right-0 flex size-9 items-center justify-center bg-pine text-on-pine">
                        <Check className="size-5" strokeWidth={2.5} />
                      </span>
                    )}
                  </span>
                  <span>
                    <span className="block text-base font-semibold text-ink">{t.name}</span>
                    <span className="block text-sm text-muted-ink">{t.description}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* On small screens the adjust controls sit under the gallery. */}
          <div className="mt-8 lg:hidden">
            <AdjustBar />
          </div>
        </div>

        <footer className="flex h-20 shrink-0 items-center justify-between gap-3 border-t border-line bg-paper px-5 sm:px-12">
          <Link to="/resumes" className={buttonVariants({ variant: "outline" })}>
            Back
          </Link>
          <Link to={`${base}/details/personal`} className={buttonVariants({ variant: "sign" })}>
            Next: Details
          </Link>
        </footer>
      </div>

      <aside
        aria-label="Preview"
        className="hidden min-w-0 flex-1 flex-col items-center gap-6 overflow-y-auto bg-mist px-6 py-14 lg:flex"
      >
        <div className="w-full max-w-[524px]">
          <ScaledSheet allPages data={resume.data} design={resume.design} withSample />
        </div>
        {/* Stays in reach however many pages there are. */}
        <div className="sticky bottom-0 flex w-full justify-center">
          <AdjustBar />
        </div>
      </aside>
    </div>
  );
}

/** Colour swatches and text-size segmented control. */
function AdjustBar() {
  const { resume, updateDesign } = useCurrentResume();
  return (
    <div className="flex w-full max-w-[592px] flex-wrap items-center gap-x-5 gap-y-3 rounded-xl bg-paper px-5 py-2.5 shadow-sheet">
      <div role="radiogroup" aria-label="Colour" className="flex items-center gap-3">
        <span className="text-sm text-ink">Colour</span>
        {ACCENTS.map((a) => {
          const selected = resume.design.accent === a.id;
          return (
            <button
              key={a.id}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={a.label}
              title={a.label}
              onClick={() => updateDesign({ accent: a.id })}
              className={cn(
                "flex size-[30px] items-center justify-center rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                selected ? "shadow-[inset_0_0_0_2px_var(--text-ink)]" : "hover:shadow-[inset_0_0_0_1px_var(--border-field)]"
              )}
            >
              <span className="size-[22px] rounded-full" style={{ background: a.value }} />
            </button>
          );
        })}
      </div>
      <span aria-hidden className="hidden h-7 w-px bg-line sm:block" />
      <div className="flex items-center gap-3">
        <span id="text-size-label" className="text-sm text-ink">
          Text
        </span>
        <ToggleGroup
          aria-labelledby="text-size-label"
          value={[resume.design.textSize]}
          onValueChange={(v) => {
            const next = v[0];
            if (next) updateDesign({ textSize: next });
          }}
          spacing={0}
          className="gap-0.5 rounded-control bg-mist p-[3px]"
        >
          {TEXT_SIZES.map((t) => (
            <ToggleGroupItem
              key={t.id}
              value={t.id}
              className="h-[38px] rounded-[4px]! px-3.5 text-sm text-ink data-[pressed]:bg-paper data-[pressed]:shadow-[inset_0_0_0_1.5px_var(--text-ink)] hover:bg-paper/60"
            >
              {t.label}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
    </div>
  );
}
