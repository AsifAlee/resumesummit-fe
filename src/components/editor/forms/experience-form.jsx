import { zodResolver } from "@hookform/resolvers/zod";
import { ChevronDown, GripVertical, Plus, Trash2 } from "lucide-react";
import * as React from "react";
import {
  Controller,
  useFieldArray,
  useForm,
  useWatch,
} from "react-hook-form";
import { toast } from "sonner";

import { Field, TextField } from "@/components/form/field";
import { MonthField } from "@/components/form/month-field";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { useCurrentResume } from "@/context/current-resume-context";
import { useEditor } from "@/context/editor-context";
import { jobYears, newId } from "@/lib/format";
import { experienceSchema } from "@/lib/schemas";
import { cn } from "@/lib/utils";

import { RichTextEditor } from "../rich-text-editor";
import { SectionHeader } from "../section-header";
import { useAutosave } from "../use-autosave";

const blankJob = () => ({
  id: newId("job"),
  title: "",
  company: "",
  startDate: "",
  endDate: "",
  current: false,
  description: "",
});

/** Figma: 04 Details, experience (6:516) */
export function ExperienceForm({ formId, onValid, onInvalid }) {
  const { resume, updateData } = useCurrentResume();
  const form = useForm({
    resolver: zodResolver(experienceSchema),
    defaultValues: { experience: resume.data.experience },
  });
  const { fields, append, remove, move, insert } = useFieldArray({
    control: form.control,
    name: "experience",
    keyName: "key",
  });
  const [openId, setOpenId] = React.useState(fields[0]?.id ?? null);
  const [dragIndex, setDragIndex] = React.useState(null);

  useAutosave(form, ({ experience }) => updateData({ experience }));

  const addJob = () => {
    const job = blankJob();
    append(job);
    setOpenId(job.id);
  };

  const removeJob = (index) => {
    const job = form.getValues(`experience.${index}`);
    remove(index);
    toast("Job removed", {
      description: job.title || "Untitled job",
      action: { label: "Undo", onClick: () => insert(index, job) },
    });
  };

  // On a failed "Next", open the first job with a problem.
  const handleInvalid = (errors) => {
    const firstBad = errors.experience && Object.keys(errors.experience).find((k) => /^\d+$/.test(k));
    if (firstBad !== undefined) setOpenId(form.getValues(`experience.${Number(firstBad)}.id`));
    onInvalid();
  };

  return (
    <form
      id={formId}
      noValidate
      onSubmit={form.handleSubmit(onValid, handleInvalid)}
      className="flex flex-col gap-4"
    >
      <div className="pb-2">
        <SectionHeader
          title="Experience"
          description="Put your most recent job first."
          action={
            <Button type="button" variant="outline" onClick={addJob}>
              <Plus /> Add a job
            </Button>
          }
        />
      </div>

      {fields.length === 0 && (
        <button
          type="button"
          onClick={addJob}
          className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-field px-6 py-10 text-center outline-none hover:border-pine hover:bg-mist/50 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="text-base font-medium text-ink">Add your first job</span>
          <span className="text-sm text-muted-ink">Start with the one you have now, or had most recently.</span>
        </button>
      )}

      <ol className="flex flex-col gap-4">
        {fields.map((f, index) => (
          <li
            key={f.key}
            onDragOver={(e) => {
              if (dragIndex === null || dragIndex === index) return;
              e.preventDefault();
              move(dragIndex, index);
              setDragIndex(index);
            }}
            className={cn(dragIndex === index && "opacity-60")}
          >
            <JobCard
              form={form}
              index={index}
              open={openId === f.id}
              onToggle={() => setOpenId((cur) => (cur === f.id ? null : f.id))}
              onRemove={() => removeJob(index)}
              onDragStart={() => setDragIndex(index)}
              onDragEnd={() => setDragIndex(null)}
              onMove={(dir) => {
                const to = index + dir;
                if (to >= 0 && to < fields.length) move(index, to);
              }}
            />
          </li>
        ))}
      </ol>
    </form>
  );
}

function JobCard({
  form,
  index,
  open,
  onToggle,
  onRemove,
  onDragStart,
  onDragEnd,
  onMove,
}) {
  const { setFocused } = useEditor();
  const job = useWatch({ control: form.control, name: `experience.${index}` });
  const errors = form.formState.errors.experience?.[index];
  const prefix = `experience.${job.id}`;
  const base = `experience.${index}`;
  const hasError = !!errors;

  const handle = (
    <span
      draggable
      onDragStart={(e) => {
        e.dataTransfer.effectAllowed = "move";
        onDragStart();
      }}
      onDragEnd={onDragEnd}
      onKeyDown={(e) => {
        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
          e.preventDefault();
          onMove(e.key === "ArrowUp" ? -1 : 1);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label="Drag to reorder, or use the arrow keys"
      className="flex size-6 shrink-0 cursor-grab items-center justify-center rounded text-muted-ink outline-none hover:text-ink focus-visible:ring-3 focus-visible:ring-ring/50 active:cursor-grabbing"
    >
      <GripVertical className="size-5" />
    </span>
  );

  if (!open) {
    return (
      <div
        className={cn(
          "flex items-center gap-3 rounded-xl border border-line bg-paper px-5 py-3",
          hasError && "border-destructive"
        )}
      >
        {handle}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={false}
          className="flex min-w-0 flex-1 items-center gap-3 rounded-sm text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="min-w-0 flex-1">
            <span className="block truncate text-base font-medium text-ink">{job.title || "Untitled job"}</span>
            <span className="block truncate text-sm text-muted-ink">
              {[job.company, jobYears(job)].filter(Boolean).join(", ") || "Add the details"}
            </span>
          </span>
          <ChevronDown className="size-5 shrink-0 text-ink" />
        </button>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-4 rounded-xl border border-field bg-paper p-5", hasError && "border-destructive")}>
      <div className="flex items-center gap-2.5">
        {handle}
        <button
          type="button"
          onClick={onToggle}
          aria-expanded
          className="min-w-0 flex-1 truncate rounded-sm text-left text-base font-semibold text-ink outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {job.title || "New job"}
        </button>
        <Button type="button" variant="ghost" size="icon" aria-label="Remove this job" onClick={onRemove}>
          <Trash2 className="size-5" />
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField
          id={`${base}.title`}
          label="Job title"
          error={errors?.title?.message}
          {...form.register(`${base}.title`, { onBlur: () => setFocused(null) })}
          onFocus={() => setFocused(`${prefix}.title`)}
        />
        <TextField
          id={`${base}.company`}
          label="Company"
          error={errors?.company?.message}
          {...form.register(`${base}.company`, { onBlur: () => setFocused(null) })}
          onFocus={() => setFocused(`${prefix}.company`)}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Controller
          control={form.control}
          name={`${base}.startDate`}
          render={({ field, fieldState }) => (
            <Field label="Start date" htmlFor={`${base}.startDate`} error={fieldState.error?.message}>
              <MonthField
                id={`${base}.startDate`}
                value={field.value}
                onChange={field.onChange}
                invalid={!!fieldState.error}
                onFocusChange={(o) => setFocused(o ? `${prefix}.startDate` : null)}
              />
            </Field>
          )}
        />
        <Controller
          control={form.control}
          name={`${base}.endDate`}
          render={({ field, fieldState }) => (
            <Field label="End date" htmlFor={`${base}.endDate`} error={fieldState.error?.message}>
              <MonthField
                id={`${base}.endDate`}
                value={job.current ? "" : field.value}
                onChange={field.onChange}
                disabled={job.current}
                invalid={!!fieldState.error}
                onFocusChange={(o) => setFocused(o ? `${prefix}.endDate` : null)}
              />
            </Field>
          )}
        />
      </div>

      <Controller
        control={form.control}
        name={`${base}.current`}
        render={({ field }) => (
          <label className="flex w-fit cursor-pointer items-center gap-2.5 text-base text-ink">
            <Checkbox
              checked={field.value}
              aria-label="I work here now"
              onCheckedChange={(checked) => {
                field.onChange(checked);
                if (checked) {
                  form.setValue(`${base}.endDate`, "");
                  form.clearErrors(`${base}.endDate`);
                }
              }}
              className="size-5 rounded-[4px] border-field"
            />
            I work here now
          </label>
        )}
      />

      <Controller
        control={form.control}
        name={`${base}.description`}
        render={({ field }) => (
          <Field
            label="What you did"
            htmlFor={`${base}.description`}
            hint="Start with a verb, and add a number if you have one."
          >
            <RichTextEditor
              id={`${base}.description`}
              value={field.value}
              onChange={field.onChange}
              mode="bullets"
              focusKey={`${prefix}.description`}
              onFocusKey={setFocused}
              placeholder="Redesigned… / Led… / Cut costs by…"
              describedBy={`${base}.description-desc`}
            />
          </Field>
        )}
      />
    </div>
  );
}
