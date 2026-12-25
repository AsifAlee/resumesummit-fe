import { Check, CloudOff, Loader2 } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { useResumes } from "@/context/resumes-context";

import { Stepper } from "./stepper";
import { UserMenu } from "./user-menu";

/** 64px bar: logo left, stepper centred, save state + avatar right. */
export function AppBar({ resumeId, step }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-4 border-b border-line bg-paper px-4 sm:px-8">
      <div className="flex w-[260px] items-center">
        <Logo />
      </div>
      {resumeId && step ? (
        <div className="hidden md:block">
          <Stepper resumeId={resumeId} current={step} />
        </div>
      ) : null}
      <div className="flex w-[260px] items-center justify-end gap-4">
        {resumeId ? <SaveIndicator /> : null}
        <UserMenu />
      </div>
    </header>
  );
}

function SaveIndicator() {
  const { saveState } = useResumes();
  if (saveState === "saving") {
    return (
      <span className="flex items-center gap-1.5 text-sm text-muted-ink" aria-live="polite">
        <Loader2 className="size-4 animate-spin" /> Saving
      </span>
    );
  }
  if (saveState === "error") {
    return (
      <span className="flex items-center gap-1.5 text-sm text-destructive" aria-live="polite">
        <CloudOff className="size-4" /> Not saved yet
      </span>
    );
  }
  return (
    <span className="flex items-center gap-1.5 text-sm text-muted-ink" aria-live="polite">
      <Check className="size-4" /> Saved
    </span>
  );
}
