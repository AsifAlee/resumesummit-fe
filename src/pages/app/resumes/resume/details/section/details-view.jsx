import { ArrowLeft, ChevronDown } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { toast } from "sonner";

import { CustomSectionForm } from "@/components/editor/forms/custom-section-form";
import { EducationForm } from "@/components/editor/forms/education-form";
import { ExperienceForm } from "@/components/editor/forms/experience-form";
import { LanguagesForm } from "@/components/editor/forms/languages-form";
import { PersonalForm } from "@/components/editor/forms/personal-form";
import { SkillsForm } from "@/components/editor/forms/skills-form";
import { SummaryForm } from "@/components/editor/forms/summary-form";
import { MobilePreview, PreviewPanel } from "@/components/editor/preview-panel";
import { SectionNav } from "@/components/editor/section-nav";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useCurrentResume } from "@/context/current-resume-context";
import { neighbours } from "@/lib/detail-steps";

const FORM_ID = "section-form";

/** Step 2: sections | form | live preview. */
export function DetailsView({ section }) {
  const { resume } = useCurrentResume();
  const navigate = useNavigate();
  const { steps, index, prev, next } = neighbours(resume, section);
  const base = `/resumes/${resume.id}`;

  if (index === -1) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
        <h1 className="text-2xl font-semibold text-ink">That section doesn’t exist</h1>
        <Link to={`${base}/details/personal`} className={buttonVariants()}>
          Go to personal details
        </Link>
      </div>
    );
  }

  const nextHref = next ? `${base}/details/${next.key}` : `${base}/download`;
  const nextLabel = next ? `Next: ${next.label}` : "Next: Download";
  const backHref = prev ? `${base}/details/${prev.key}` : `${base}/template`;

  // Common props every section form takes from the details page: onValid is
  // called once the section validates (the page moves on), onInvalid when it fails.
  const formProps = {
    formId: FORM_ID,
    onValid: () => navigate(nextHref),
    onInvalid: () => toast.error("A few fields need a look", { description: "They’re marked in red." }),
  };

  const custom = section.startsWith("custom-")
    ? resume.data.custom.find((c) => `custom-${c.id}` === section)
    : undefined;

  const formEl = (() => {
    switch (section) {
      case "personal":
        return <PersonalForm {...formProps} />;
      case "summary":
        return <SummaryForm {...formProps} />;
      case "experience":
        return <ExperienceForm {...formProps} />;
      case "education":
        return <EducationForm {...formProps} />;
      case "skills":
        return <SkillsForm {...formProps} />;
      case "languages":
        return <LanguagesForm {...formProps} />;
      default:
        return custom ? <CustomSectionForm key={custom.id} section={custom} {...formProps} /> : null;
    }
  })();

  return (
    <div className="flex h-full">
      <aside className="hidden w-[272px] shrink-0 overflow-y-auto border-r border-line lg:block">
        <SectionNav current={section} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col lg:max-w-[624px] lg:border-r lg:border-line">
        {/* Mobile header (Figma M3): back, section + step count, section switcher */}
        <div className="flex h-14 items-center justify-between gap-2 border-b border-line px-2 lg:hidden">
          <Link to={backHref} aria-label="Back" className={buttonVariants({ variant: "ghost", size: "icon-lg" })}>
            <ArrowLeft />
          </Link>
          <DropdownMenu>
            <DropdownMenuTrigger className="flex flex-col items-center rounded-md px-2 py-0.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
              <span className="flex items-center gap-1 text-base font-semibold text-ink">
                {steps[index].label} <ChevronDown className="size-4" />
              </span>
              <span className="text-xs text-muted-ink">
                Section {index + 1} of {steps.length}
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center" className="w-56">
              {steps.map((s) => (
                <DropdownMenuItem key={s.key} onClick={() => navigate(`${base}/details/${s.key}`)}>
                  {s.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <span className="size-10" />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto">
          <MobilePreview />
          <div className="px-5 pt-6 pb-10 sm:px-12 sm:pt-9">
            {/* key: remount the form (and its defaults) whenever the section changes */}
            <div key={section}>{formEl}</div>
          </div>
        </div>

        <footer className="flex h-20 shrink-0 items-center justify-between gap-3 border-t border-line bg-paper px-5 sm:px-12">
          <Link to={backHref} className={buttonVariants({ variant: "outline", className: "max-lg:hidden" })}>
            Back
          </Link>
          <Button type="submit" variant="sign" form={FORM_ID} className="max-lg:w-full">
            {nextLabel}
          </Button>
        </footer>
      </div>

      <PreviewPanel className="hidden min-w-0 flex-1 overflow-y-auto lg:flex" />
    </div>
  );
}
