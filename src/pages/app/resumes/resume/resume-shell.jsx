import { FileQuestion } from "lucide-react";
import { Link, useLocation } from "react-router";

import { AppBar } from "@/components/layout/app-bar";
import { buttonVariants } from "@/components/ui/button";
import { CurrentResumeProvider } from "@/context/current-resume-context";
import { EditorProvider } from "@/context/editor-context";
import { useResumes } from "@/context/resumes-context";

function stepFromPath(pathname) {
  if (pathname.includes("/template")) return "template";
  if (pathname.includes("/download")) return "download";
  return "details";
}

/** App bar + providers shared by every step of one resume. */
export function ResumeShell({ id, children }) {
  const { getResume, replaced } = useResumes();
  const { pathname } = useLocation();
  const resume = getResume(id);

  if (!resume) {
    return (
      <div className="flex min-h-dvh flex-col">
        <AppBar />
        <main className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
          <FileQuestion className="size-10 text-muted-ink" />
          <h1 className="page-title text-ink">We can’t find that resume</h1>
          <p className="text-muted-ink">It may have been deleted, or the link is wrong.</p>
          <Link to="/resumes" className={buttonVariants({ className: "mt-4" })}>
            Back to my resumes
          </Link>
        </main>
      </div>
    );
  }

  return (
    <CurrentResumeProvider resume={resume}>
      {/* key: start the forms again when the resume is swapped for a newer version */}
      <EditorProvider key={`${id}-${replaced[id] ?? 0}`}>
        <div className="flex h-dvh flex-col overflow-hidden">
          <AppBar resumeId={id} step={stepFromPath(pathname)} />
          <div className="min-h-0 flex-1">{children}</div>
        </div>
      </EditorProvider>
    </CurrentResumeProvider>
  );
}
