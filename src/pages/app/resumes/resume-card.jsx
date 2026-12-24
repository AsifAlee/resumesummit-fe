import { zodResolver } from "@hookform/resolvers/zod";
import { Copy, Download, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Link, useNavigate } from "react-router";
import * as React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { TextField } from "@/components/form/field";
import { ScaledSheet } from "@/components/resume/resume-sheet";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useResumes } from "@/context/resumes-context";
import { SECTIONS } from "@/lib/constants";
import { relativeTime, sectionComplete } from "@/lib/format";
import { renameSchema } from "@/lib/schemas";

function firstMissingSection(resume) {
  return SECTIONS.find((s) => !sectionComplete(resume.data, s.id));
}

/** One saved resume: its first page, name and what is left to do. */
export function ResumeCard({ resume }) {
  const navigate = useNavigate();
  const { duplicateResume, deleteResume } = useResumes();
  const [renameOpen, setRenameOpen] = React.useState(false);
  const [deleteOpen, setDeleteOpen] = React.useState(false);

  const missing = firstMissingSection(resume);
  const editHref = `/resumes/${resume.id}/details/${missing?.id ?? "personal"}`;

  const menu = (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={<Button variant="ghost" size="icon-lg" aria-label={`More actions for ${resume.name}`} />}
      >
        <MoreHorizontal />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuItem onClick={() => navigate(editHref)}>
          <Pencil /> Edit
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setRenameOpen(true)}>
          <Pencil /> Rename
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => {
            const copy = duplicateResume(resume.id);
            if (copy) toast.success("Copy made", { description: copy.name });
          }}
        >
          <Copy /> Make a copy
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem variant="destructive" onClick={() => setDeleteOpen(true)}>
          <Trash2 /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );

  const subtitle = missing ? `${missing.label} still to add` : `Edited ${relativeTime(resume.updatedAt)}`;

  return (
    <article className="group/card flex min-w-0 gap-4 sm:flex-col">
      <Link
        to={editHref}
        aria-label={`Open ${resume.name}`}
        className="block w-[84px] shrink-0 outline-none transition-shadow focus-visible:ring-3 focus-visible:ring-ring/50 sm:w-full group-hover/card:shadow-[0_0_0_3px_var(--brand-pine)]"
      >
        <ScaledSheet data={resume.data} design={resume.design} withSample sheetClassName="pointer-events-none" />
      </Link>

      <div className="flex min-w-0 flex-1 items-center gap-1 sm:items-start">
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lg leading-6 font-semibold text-ink">
            <Link to={editHref} className="outline-none hover:underline focus-visible:underline">
              {resume.name}
            </Link>
          </h2>
          <p className="truncate text-sm leading-5 text-muted-ink">{subtitle}</p>
        </div>
        {!missing && (
          <Tooltip>
            <TooltipTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-lg"
                  aria-label={`Download ${resume.name}`}
                  onClick={() => navigate(`/resumes/${resume.id}/download`)}
                  className="max-sm:hidden"
                />
              }
            >
              <Download />
            </TooltipTrigger>
            <TooltipContent>Download</TooltipContent>
          </Tooltip>
        )}
        {menu}
      </div>

      <RenameDialog resume={resume} open={renameOpen} onOpenChange={setRenameOpen} />

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent className="gap-6 p-6 sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="dialog-title">Delete this resume?</DialogTitle>
            <DialogDescription className="text-base text-muted-ink">
              “{resume.name}” will be gone for good. Files you’ve already downloaded aren’t affected.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-3 sm:justify-start">
            <Button
              className="bg-destructive hover:bg-destructive/90"
              onClick={() => {
                deleteResume(resume.id);
                setDeleteOpen(false);
                toast("Resume deleted", { description: resume.name });
              }}
            >
              Delete
            </Button>
            <Button variant="outline" onClick={() => setDeleteOpen(false)}>
              Keep it
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </article>
  );
}

function RenameDialog({
  resume,
  open,
  onOpenChange,
}) {
  const { renameResume } = useResumes();
  const form = useForm({
    resolver: zodResolver(renameSchema),
    values: { name: resume.name },
  });

  const onSubmit = form.handleSubmit(({ name }) => {
    renameResume(resume.id, name);
    toast.success("Renamed", { description: name });
    onOpenChange(false);
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-6 p-6 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="dialog-title">Rename resume</DialogTitle>
          <DialogDescription className="text-base text-muted-ink">
            Only you see this name. Try the job or company it’s for.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
          <TextField
            id={`rename-${resume.id}`}
            label="Name"
            autoFocus
            error={form.formState.errors.name?.message}
            {...form.register("name")}
          />
          <DialogFooter className="gap-3 sm:justify-start">
            <Button type="submit">Save</Button>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
