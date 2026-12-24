import { zodResolver } from "@hookform/resolvers/zod";
import { AlertTriangle, Check, Download, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router";
import * as React from "react";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { TextField } from "@/components/form/field";
import { PrintRoot } from "@/components/resume/print-root";
import { ScaledSheet } from "@/components/resume/resume-sheet";
import { Button, buttonVariants } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { useCurrentResume } from "@/context/current-resume-context";
import { downloadWord, printSheet, saveLastDownload } from "@/lib/export";
import { detailSteps } from "@/lib/detail-steps";
import { fileSlug } from "@/lib/format";
import { downloadSchema } from "@/lib/schemas";
import { cn } from "@/lib/utils";

/** Step 3: a last check, then the file. */
export function DownloadView() {
  const { resume } = useCurrentResume();
  const navigate = useNavigate();
  const base = `/resumes/${resume.id}`;
  const steps = detailSteps(resume);
  const lastDetail = steps[steps.length - 1].key;
  const [pages, setPages] = React.useState(1);

  const form = useForm({
    resolver: zodResolver(downloadSchema),
    defaultValues: {
      fileName: `${fileSlug(resume.data.personal.fullName || resume.name)}-Resume`,
      fileType: "pdf",
      paperSize: "a4",
    },
  });
  const fileType = useWatch({ control: form.control, name: "fileType" });
  const { errors, isSubmitting } = form.formState;

  const d = resume.data;
  const checks = [
    {
      // Two pages is normal with some experience; beyond that, suggest trimming.
      ok: pages <= 2,
      label: pages === 1 ? "Fits on one page" : `Runs to ${pages} pages`,
      fix: { href: `${base}/template`, text: "Try smaller text" },
    },
    {
      ok: d.experience.length > 0 && d.experience.every((j) => j.startDate && (j.current || j.endDate)),
      label: d.experience.length ? "Every job has dates" : "No jobs added yet",
      fix: { href: `${base}/details/experience`, text: "Add dates" },
    },
    {
      ok: Boolean(d.personal.email && d.personal.phone),
      label: "Email and phone number included",
      fix: { href: `${base}/details/personal`, text: "Add them" },
    },
  ];

  const onSubmit = form.handleSubmit(async (v) => {
    const ext = v.fileType === "pdf" ? "pdf" : "doc";
    const fileName = `${v.fileName}.${ext}`;
    try {
      if (v.fileType === "pdf") {
        toast("Choose “Save as PDF” in the print window", { duration: 2500 });
        await new Promise((r) => setTimeout(r, 400));
        printSheet(v.paperSize, fileName);
      } else {
        downloadWord(resume, fileName);
      }
      saveLastDownload(resume.id, {
        fileName,
        fileType: v.fileType,
        paperSize: v.paperSize,
        pages,
        at: new Date().toISOString(),
      });
      navigate(`${base}/downloaded`);
    } catch {
      toast.error("The download didn’t start. Try again.");
    }
  });

  return (
    <div className="flex h-full">
      <section
        aria-label="Preview"
        className="hidden min-w-0 flex-1 items-start justify-center overflow-auto bg-mist px-10 py-14 lg:flex"
      >
        <div className="w-full max-w-[595px]">
          <ScaledSheet allPages data={resume.data} design={resume.design} />
        </div>
      </section>

      <div className="flex w-full flex-col overflow-y-auto border-line lg:w-[520px] lg:shrink-0 lg:border-l">
        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-7 px-5 py-8 sm:px-14 sm:py-12">
          <div>
            <h1 className="page-title text-ink">
              Download your resume
            </h1>
            <p className="mt-1.5 text-base text-muted-ink">One last look, then it’s yours to send.</p>
          </div>

          <div className="lg:hidden">
            <ScaledSheet allPages data={resume.data} design={resume.design} />
          </div>

          <ul aria-label="Checks" className="flex flex-col gap-2.5 rounded-control bg-mist px-[18px] py-[18px]">
            {checks.map((c) => (
              <li key={c.label} className="flex items-center gap-2.5 text-base text-ink">
                {c.ok ? (
                  <Check className="size-5 shrink-0 text-pine" aria-label="Passed" />
                ) : (
                  <AlertTriangle className="size-5 shrink-0 text-accent-rust" aria-label="Needs a look" />
                )}
                <span className="flex-1">{c.label}</span>
                {!c.ok && (
                  <Link to={c.fix.href} className="text-sm font-medium text-pine hover:underline">
                    {c.fix.text}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <TextField
            id="fileName"
            label="File name"
            error={errors.fileName?.message}
            trailing={
              <span className="pr-2 text-base text-muted-ink">.{fileType === "pdf" ? "pdf" : "doc"}</span>
            }
            className="pr-14"
            {...form.register("fileName")}
          />

          <Controller
            control={form.control}
            name="fileType"
            render={({ field }) => (
              <fieldset className="flex flex-col gap-2">
                <legend className="mb-2 text-sm font-medium text-ink">File type</legend>
                <RadioGroup value={field.value} onValueChange={field.onChange} className="gap-2">
                  {[
                    { v: "pdf", t: "PDF", d: "Looks the same on every screen. Best for applying." },
                    { v: "word", t: "Word", d: "For recruiters who ask for an editable copy." },
                  ].map((o) => (
                    <label
                      key={o.v}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-xl border px-[18px] py-4 transition-colors",
                        field.value === o.v
                          ? "border-pine shadow-[inset_0_0_0_1px_var(--brand-pine)]"
                          : "border-field hover:bg-mist/50"
                      )}
                    >
                      <RadioGroupItem value={o.v} className="mt-0.5 size-5 border-field" />
                      <span className="flex flex-col">
                        <span className="text-base font-medium text-ink">{o.t}</span>
                        <span className="text-sm text-muted-ink">{o.d}</span>
                      </span>
                    </label>
                  ))}
                </RadioGroup>
              </fieldset>
            )}
          />

          <Controller
            control={form.control}
            name="paperSize"
            render={({ field }) => (
              <div className="flex flex-col gap-2">
                <span id="paper-label" className="text-sm font-medium text-ink">
                  Paper size
                </span>
                <ToggleGroup
                  aria-labelledby="paper-label"
                  value={[field.value]}
                  onValueChange={(v) => v[0] && field.onChange(v[0])}
                  spacing={0}
                  className="grid w-full grid-cols-2 gap-0.5 rounded-control bg-mist p-[3px]"
                >
                  <ToggleGroupItem value="a4" className="h-[38px] rounded-[4px]! text-sm text-ink data-[pressed]:bg-paper data-[pressed]:shadow-[inset_0_0_0_1.5px_var(--text-ink)]">
                    A4
                  </ToggleGroupItem>
                  <ToggleGroupItem value="letter" className="h-[38px] rounded-[4px]! text-sm text-ink data-[pressed]:bg-paper data-[pressed]:shadow-[inset_0_0_0_1.5px_var(--text-ink)]">
                    US Letter
                  </ToggleGroupItem>
                </ToggleGroup>
              </div>
            )}
          />

          <div className="flex flex-col gap-2">
            <Button type="submit" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? <Loader2 className="animate-spin" /> : <Download />}
              {fileType === "pdf" ? "Download PDF" : "Download Word file"}
            </Button>
            <Link to={`${base}/details/${lastDetail}`} className={buttonVariants({ variant: "quiet", className: "w-full" })}>
              Back to your details
            </Link>
          </div>
        </form>
      </div>

      <PrintRoot onPageCount={setPages} />
    </div>
  );
}
