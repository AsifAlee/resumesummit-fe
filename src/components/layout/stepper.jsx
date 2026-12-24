import { Check } from "lucide-react";
import { Link } from "react-router";

import { buttonVariants } from "@/components/ui/button";
import { STEPS } from "@/lib/constants";
import { cn } from "@/lib/utils";

/** Template, Details, Download. The current step is the signpost; every step is a link. */
export function Stepper({ resumeId, current }) {
  const currentIndex = STEPS.findIndex((s) => s.id === current);
  const hrefs = {
    details: `/resumes/${resumeId}/details/personal`,
    template: `/resumes/${resumeId}/template`,
    download: `/resumes/${resumeId}/download`,
  };

  return (
    <nav aria-label="Progress">
      <ol className="flex items-center gap-1">
        {STEPS.map((step, i) => {
          const done = i < currentIndex;
          const active = i === currentIndex;
          return (
            <li key={step.id}>
              <Link
                to={hrefs[step.id]}
                aria-current={active ? "step" : undefined}
                className={cn(
                  buttonVariants({ variant: active ? "sign" : "ghost", size: "md" }),
                  "text-[15px]",
                  !active && "text-muted-ink",
                  done && "text-pine"
                )}
              >
                {done && <Check strokeWidth={2.5} />}
                {step.label}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
