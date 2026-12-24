import { Plus } from "lucide-react";
import { useNavigate } from "react-router";

import { Ridge } from "@/components/brand/summit";
import { AppBar } from "@/components/layout/app-bar";
import { Button } from "@/components/ui/button";
import { useResumes } from "@/context/resumes-context";
import { SHEET_HEIGHT, SHEET_WIDTH } from "@/lib/constants";

import { ResumeCard } from "./resume-card";

/** Every saved resume, laid out as pages. */
export function ResumesView() {
  const { resumes, createResume } = useResumes();
  const navigate = useNavigate();

  const start = () => {
    const resume = createResume();
    navigate(`/resumes/${resume.id}/template`);
  };

  return (
    <div className="flex min-h-dvh flex-col bg-mist">
      <AppBar />
      {resumes.length === 0 ? (
        <EmptyState onStart={start} />
      ) : (
        <main className="mx-auto w-full max-w-[1360px] flex-1 px-4 pt-8 pb-28 sm:px-10 sm:pt-12 sm:pb-16">
          <h1 className="page-title mb-6 text-ink sm:mb-8">My resumes</h1>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-10 md:grid-cols-3 xl:grid-cols-4">
            <button
              type="button"
              onClick={start}
              style={{ aspectRatio: `${SHEET_WIDTH} / ${SHEET_HEIGHT}` }}
              className="hidden flex-col items-center justify-center gap-3 self-start border-2 border-dashed border-field text-ink outline-none transition-colors hover:border-pine hover:bg-paper focus-visible:ring-3 focus-visible:ring-ring/50 sm:flex"
            >
              <Plus className="size-8 text-pine" />
              <span className="text-lg font-semibold">New resume</span>
            </button>
            {resumes.map((r) => (
              <ResumeCard key={r.id} resume={r} />
            ))}
          </div>

          {/* On phones the main action sits at the bottom of the screen. */}
          <div className="fixed inset-x-0 bottom-0 border-t border-line bg-paper p-4 sm:hidden">
            <Button onClick={start} className="w-full">
              <Plus /> New resume
            </Button>
          </div>
        </main>
      )}
    </div>
  );
}

function EmptyState({ onStart }) {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden bg-sky px-6 pt-14 pb-64 sm:px-10 sm:pt-24">
      <Ridge layer="back" />
      <Ridge layer="front" />
      <div className="relative mx-auto w-full max-w-[1280px]">
        <h1 className="display-title max-w-[9em] text-ink">Start your first resume</h1>
        <p className="mt-5 max-w-[32em] text-lg text-ink">
          Choose a template, add your details and download the finished page. It’s saved as you type.
        </p>
        <Button variant="sign" onClick={onStart} className="mt-8">
          Start a resume
        </Button>
      </div>
    </main>
  );
}
