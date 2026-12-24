import { Check, Plus } from "lucide-react";
import { Link, useNavigate } from "react-router";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ProgressRange } from "@/components/brand/summit";
import { useCurrentResume } from "@/context/current-resume-context";
import { CUSTOM_SECTION_SUGGESTIONS } from "@/lib/constants";
import { detailSteps } from "@/lib/detail-steps";
import { newId } from "@/lib/format";
import { cn } from "@/lib/utils";

/** The climb so far, then a link to every section. */
export function SectionNav({ current }) {
  const { resume, updateData } = useCurrentResume();
  const navigate = useNavigate();
  const steps = detailSteps(resume);
  const filled = steps.filter((s) => s.complete).length;
  const taken = new Set(resume.data.custom.map((c) => c.title));

  const addSection = (title) => {
    const section = { id: newId("sec"), title, content: "" };
    updateData({ custom: [...resume.data.custom, section] });
    navigate(`/resumes/${resume.id}/details/custom-${section.id}`);
  };

  return (
    <nav aria-label="Resume sections" className="flex flex-col gap-0.5 px-4 pt-6 pb-8">
      <div className="mb-5 px-3">
        <ProgressRange steps={steps} current={current} />
        <p className="border-t-2 border-pine pt-2 text-sm text-muted-ink">
          {filled === steps.length ? "Every section is filled in" : `${filled} of ${steps.length} sections filled in`}
        </p>
      </div>
      {steps.map((s) => {
        const active = s.key === current;
        return (
          <Link
            key={s.key}
            to={`/resumes/${resume.id}/details/${s.key}`}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex h-11 items-center justify-between gap-3 rounded-control px-3 text-base outline-none transition-colors focus-visible:ring-3 focus-visible:ring-ring/50",
              active ? "bg-mint font-semibold text-ink" : "text-ink hover:bg-mist"
            )}
          >
            <span className="truncate">{s.label}</span>
            {s.complete && <Check className="size-[18px] shrink-0 text-pine" strokeWidth={2.5} aria-label="Filled in" />}
          </Link>
        );
      })}

      <div className="pt-3">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="quiet" className="px-3" />}>
            <Plus /> Add a section
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-52">
            {CUSTOM_SECTION_SUGGESTIONS.filter((t) => !taken.has(t)).map((title) => (
              <DropdownMenuItem key={title} onClick={() => addSection(title)}>
                {title}
              </DropdownMenuItem>
            ))}
            <DropdownMenuItem onClick={() => addSection("")}>Something else…</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}
