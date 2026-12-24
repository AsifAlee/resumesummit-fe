import { Download } from "lucide-react";
import { Link, useNavigate } from "react-router";
import * as React from "react";
import { toast } from "sonner";

import { SummitScene } from "@/components/brand/summit";
import { PrintRoot } from "@/components/resume/print-root";
import { ScaledSheet } from "@/components/resume/resume-sheet";
import { Button, buttonVariants } from "@/components/ui/button";
import { useCurrentResume } from "@/context/current-resume-context";
import { useResumes } from "@/context/resumes-context";
import { downloadWord, printSheet, readLastDownload } from "@/lib/export";

/** The summit: the finished page over the ridge, and what to do next. */
export function DownloadedView() {
  const { resume } = useCurrentResume();
  const { duplicateResume } = useResumes();
  const navigate = useNavigate();
  const [record, setRecord] = React.useState(null);
  const [checked, setChecked] = React.useState(false);

  React.useEffect(() => {
    // sessionStorage is only available in the browser.
    /* eslint-disable react-hooks/set-state-in-effect */
    setRecord(readLastDownload(resume.id));
    setChecked(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [resume.id]);

  // Arriving here without having downloaded: go to the download step.
  React.useEffect(() => {
    if (checked && !record) navigate(`/resumes/${resume.id}/download`, { replace: true });
  }, [checked, record, navigate, resume.id]);

  if (!record) return null;

  const again = () => {
    if (record.fileType === "pdf") printSheet(record.paperSize, record.fileName);
    else downloadWord(resume, record.fileName);
  };

  const copyForAnotherJob = () => {
    const copy = duplicateResume(resume.id, `${resume.name} (copy)`);
    if (!copy) return;
    toast.success("Copy made", { description: "Tailor it for the next job. The original is unchanged." });
    navigate(`/resumes/${copy.id}/details/summary`);
  };

  const paper = record.paperSize === "a4" ? "A4" : "US Letter";

  return (
    <div className="flex h-full">
      <section
        aria-label="Preview"
        className="hidden min-w-0 flex-1 lg:block"
      >
        <SummitScene className="h-full">
          <ScaledSheet data={resume.data} design={resume.design} />
        </SummitScene>
      </section>

      <div className="flex w-full flex-col justify-center overflow-y-auto border-line px-5 py-10 sm:px-14 lg:w-[520px] lg:shrink-0 lg:border-l">
        <div className="flex flex-col gap-7">
          <div>
            <h1 className="page-title text-ink">
              Resume downloaded
            </h1>
            <p className="mt-2 text-base text-muted-ink">
              Good luck with the application. Your details are saved, so the next version will be quicker.
            </p>
          </div>

          <div className="flex items-center gap-3.5 rounded-xl border border-line px-[17px] py-[17px]">
            <span className="flex h-12 w-10 shrink-0 items-center justify-center bg-mint text-pine">
              <Download className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-base font-medium text-ink">{record.fileName}</span>
              <span className="block text-sm text-muted-ink">
                {record.pages} page{record.pages > 1 ? "s" : ""}, {paper}
              </span>
            </span>
          </div>

          <p className="text-sm">
            <span className="text-muted-ink">Didn’t get the file?</span>{" "}
            <button type="button" onClick={again} className="font-medium text-pine hover:underline">
              Download again
            </button>
          </p>

          <div className="flex flex-col gap-3">
            <Button className="w-full" onClick={copyForAnotherJob}>
              Copy it for another job
            </Button>
            <Link to="/resumes" className={buttonVariants({ variant: "outline", className: "w-full" })}>
              Back to my resumes
            </Link>
          </div>
        </div>
      </div>

      <PrintRoot />
    </div>
  );
}
