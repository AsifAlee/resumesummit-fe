import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { Controller, useFieldArray, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Field, TextField } from "@/components/form/field";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useCurrentResume } from "@/context/current-resume-context";
import { useEditor } from "@/context/editor-context";
import { EDUCATION_LEVELS, GRADE_TYPES, OTHER_LEVEL } from "@/lib/constants";
import { educationTitle, gradeTypeOf, newId } from "@/lib/format";
import { educationSchema } from "@/lib/schemas";

import { SectionHeader } from "../section-header";
import { useAutosave } from "../use-autosave";

const TRIGGER_CLASS =
  "w-full bg-paper text-base data-[size=default]:h-12 border-field px-3.5 [&_svg]:size-5 [&_svg]:text-ink";

const ALL_LEVELS = EDUCATION_LEVELS.flatMap((g) => g.levels);

/** Select items need a value, so "no grade" gets one here and is saved as "". */
const NO_GRADE = "none";
const GRADE_ITEMS = [
  { value: NO_GRADE, label: "No grade" },
  ...GRADE_TYPES.map((t) => ({ value: t.id, label: t.name })),
];

function LevelSelect({ control, base, onOpenChange }) {
  return (
    <Controller
      control={control}
      name={`${base}.level`}
      render={({ field, fieldState }) => (
        <Field label="Level" htmlFor={`${base}.level`} error={fieldState.error?.message}>
          <Select
            value={field.value || null}
            onValueChange={(v) => field.onChange(v ?? "")}
            onOpenChange={onOpenChange}
          >
            <SelectTrigger
              ref={field.ref}
              id={`${base}.level`}
              aria-invalid={!!fieldState.error || undefined}
              aria-describedby={fieldState.error ? `${base}.level-desc` : undefined}
              className={TRIGGER_CLASS}
            >
              <SelectValue placeholder="Choose a level" />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false} className="max-h-[min(var(--available-height),380px)]">
              {EDUCATION_LEVELS.map(({ group, levels }) => (
                <SelectGroup key={group}>
                  <SelectLabel>{group}</SelectLabel>
                  {levels.map((l) => (
                    <SelectItem key={l.label} value={l.label} label={l.label}>
                      <span className="flex flex-col whitespace-normal">
                        <span>{l.label}</span>
                        <span className="text-[13px] leading-[18px] text-muted-ink">{l.also}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectGroup>
              ))}
            </SelectContent>
          </Select>
        </Field>
      )}
    />
  );
}

function GradeTypeSelect({ control, base, onOpenChange, onChanged }) {
  return (
    <Controller
      control={control}
      name={`${base}.gradeType`}
      render={({ field }) => (
        <Field label="Grading type" htmlFor={`${base}.gradeType`}>
          <Select
            items={GRADE_ITEMS}
            value={field.value || NO_GRADE}
            onValueChange={(v) => {
              const next = v === NO_GRADE ? "" : v;
              const prev = field.value;
              field.onChange(next);
              onChanged(prev, next);
            }}
            onOpenChange={onOpenChange}
          >
            <SelectTrigger ref={field.ref} id={`${base}.gradeType`} className={TRIGGER_CLASS}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent alignItemWithTrigger={false}>
              {GRADE_ITEMS.map((t) => (
                <SelectItem key={t.value} value={t.value}>
                  {t.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      )}
    />
  );
}

export function EducationForm({ formId, onValid, onInvalid }) {
  const { resume, updateData } = useCurrentResume();
  const { setFocused } = useEditor();
  const form = useForm({
    resolver: zodResolver(educationSchema),
    defaultValues: {
      // Entries saved before levels and grades existed don't have these fields.
      education: resume.data.education.map((e) => ({
        level: "",
        gpa: "",
        totalGpa: "",
        ...e,
        gradeType: gradeTypeOf(e),
      })),
    },
  });
  const { fields, append, remove, insert } = useFieldArray({
    control: form.control,
    name: "education",
    keyName: "key",
  });
  useAutosave(form, ({ education }) => updateData({ education }));
  const errors = form.formState.errors.education;
  const values = useWatch({ control: form.control, name: "education" });

  const add = () =>
    append(
      {
        id: newId("edu"),
        level: "",
        degree: "",
        school: "",
        startYear: "",
        endYear: "",
        gradeType: "",
        gpa: "",
        totalGpa: "",
      },
      { focusName: `education.${fields.length}.level` }
    );

  // A score only makes sense for the type it was typed under, except that
  // GPA and CGPA are the same kind of number.
  const clearGrade = (base, prev, next) => {
    form.clearErrors([`${base}.gpa`, `${base}.totalGpa`]);
    if (prev.endsWith("gpa") && next.endsWith("gpa")) return;
    form.setValue(`${base}.gpa`, "");
    form.setValue(`${base}.totalGpa`, "");
  };

  return (
    <form id={formId} noValidate onSubmit={form.handleSubmit(onValid, onInvalid)} className="flex flex-col gap-4">
      <div className="pb-2">
        <SectionHeader
          title="Education"
          description="Degrees, diplomas and certificates. Most recent first."
          action={
            <Button type="button" variant="outline" onClick={add}>
              <Plus /> Add education
            </Button>
          }
        />
      </div>

      {fields.length === 0 && (
        <button
          type="button"
          onClick={add}
          className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-field px-6 py-10 text-center outline-none hover:border-pine hover:bg-mist/50 focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <span className="text-base font-medium text-ink">Add a degree or certificate</span>
          <span className="text-sm text-muted-ink">No degree? You can skip this section.</span>
        </button>
      )}

      {fields.map((f, i) => {
        const base = `education.${i}`;
        const reg = (name) => ({
          ...form.register(`${base}.${name}`, { onBlur: () => setFocused(null) }),
          onFocus: () => setFocused(`education.${f.id}.${name}`),
        });
        const entry = values?.[i] ?? f;
        const level = ALL_LEVELS.find((l) => l.label === entry.level);
        const gradeType = GRADE_TYPES.find((t) => t.id === entry.gradeType);
        const focusOnOpen = (name) => (open) => setFocused(open ? `education.${f.id}.${name}` : null);
        return (
          <fieldset key={f.key} className="flex flex-col gap-4 rounded-xl border border-field p-5">
            <div className="flex items-center justify-between">
              <legend className="text-base font-semibold text-ink">
                {educationTitle(entry) || "New entry"}
              </legend>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Remove this entry"
                onClick={() => {
                  const removed = form.getValues(base);
                  remove(i);
                  toast("Entry removed", {
                    description: educationTitle(removed) || "Untitled entry",
                    action: { label: "Undo", onClick: () => insert(i, removed) },
                  });
                }}
              >
                <Trash2 className="size-5" />
              </Button>
            </div>
            <LevelSelect control={form.control} base={base} onOpenChange={focusOnOpen("level")} />
            <TextField
              id={`${base}.degree`}
              label={level && level.label !== OTHER_LEVEL ? "Degree or certificate name (optional)" : "Degree or certificate name"}
              placeholder={level?.example}
              hint={
                level && level.label !== OTHER_LEVEL
                  ? `This is what your resume shows. Leave it empty to show “${level.label}”.`
                  : undefined
              }
              error={errors?.[i]?.degree?.message}
              {...reg("degree")}
            />
            <TextField id={`${base}.school`} label="School" error={errors?.[i]?.school?.message} {...reg("school")} />
            <div className="grid grid-cols-2 gap-4">
              <TextField id={`${base}.startYear`} label="Start year" inputMode="numeric" maxLength={4} placeholder="2014" error={errors?.[i]?.startYear?.message} {...reg("startYear")} />
              <TextField id={`${base}.endYear`} label="End year" inputMode="numeric" maxLength={4} placeholder="2018" error={errors?.[i]?.endYear?.message} {...reg("endYear")} />
            </div>
            <GradeTypeSelect
              control={form.control}
              base={base}
              onOpenChange={focusOnOpen("gradeType")}
              onChanged={(prev, next) => clearGrade(base, prev, next)}
            />
            {gradeType && (
              <div className={gradeType.total ? "grid grid-cols-2 gap-4" : undefined}>
                <TextField
                  id={`${base}.gpa`}
                  label={gradeType.label}
                  inputMode={gradeType.text ? "text" : "decimal"}
                  maxLength={gradeType.text ? 40 : 8}
                  placeholder={gradeType.placeholder}
                  error={errors?.[i]?.gpa?.message}
                  {...reg("gpa")}
                />
                {gradeType.total && (
                  <TextField
                    id={`${base}.totalGpa`}
                    label={gradeType.total.label}
                    inputMode="decimal"
                    maxLength={8}
                    placeholder={gradeType.total.placeholder}
                    error={errors?.[i]?.totalGpa?.message}
                    {...reg("totalGpa")}
                  />
                )}
              </div>
            )}
          </fieldset>
        );
      })}
    </form>
  );
}
