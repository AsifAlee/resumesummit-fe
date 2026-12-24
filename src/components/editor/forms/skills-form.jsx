import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, X } from "lucide-react";
import * as React from "react";
import { useFieldArray, useForm } from "react-hook-form";

import { Field } from "@/components/form/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCurrentResume } from "@/context/current-resume-context";
import { useEditor } from "@/context/editor-context";
import { skillsSchema } from "@/lib/schemas";

import { SectionHeader } from "../section-header";
import { useAutosave } from "../use-autosave";

const SUGGESTIONS = [
  "Communication",
  "Project management",
  "Data analysis",
  "Leadership",
  "Problem solving",
  "Customer service",
];

export function SkillsForm({ formId, onValid, onInvalid }) {
  const { resume, updateData } = useCurrentResume();
  const { setFocused } = useEditor();
  const [draft, setDraft] = React.useState("");
  const form = useForm({
    resolver: zodResolver(skillsSchema),
    defaultValues: { skills: resume.data.skills.map((value) => ({ value })) },
  });
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "skills" });
  useAutosave(form, ({ skills }) => updateData({ skills: skills.map((s) => s.value).filter(Boolean) }));

  const have = new Set(fields.map((f) => f.value.toLowerCase()));
  const add = (raw) => {
    raw
      .split(",")
      .map((s) => s.trim())
      .filter((s) => s && !have.has(s.toLowerCase()))
      .forEach((value) => {
        have.add(value.toLowerCase());
        append({ value });
      });
    setDraft("");
  };

  return (
    <form id={formId} noValidate onSubmit={form.handleSubmit(onValid, onInvalid)} className="flex flex-col gap-6">
      <SectionHeader title="Skills" description="The tools and strengths you want a recruiter to notice." />

      <Field
        label="Add a skill"
        htmlFor="skill-input"
        hint="Press Enter after each one, or paste a comma-separated list."
      >
        <div className="flex gap-2">
          <Input
            id="skill-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onFocus={() => setFocused("skills")}
            onBlur={() => setFocused(null)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                add(draft);
              } else if (e.key === "Backspace" && !draft && fields.length) {
                remove(fields.length - 1);
              }
            }}
            placeholder="e.g. User research"
          />
          <Button type="button" variant="outline" onClick={() => add(draft)} disabled={!draft.trim()}>
            Add
          </Button>
        </div>
      </Field>

      {fields.length > 0 ? (
        <ul aria-label="Your skills" className="flex flex-wrap gap-2">
          {fields.map((f, i) => (
            <li
              key={f.id}
              className="flex items-center gap-1 rounded-control bg-mint py-1 pr-1 pl-3 text-base text-ink"
            >
              {f.value}
              <button
                type="button"
                onClick={() => remove(i)}
                aria-label={`Remove ${f.value}`}
                className="flex size-7 items-center justify-center rounded-[3px] text-muted-ink outline-none hover:bg-paper hover:text-ink focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <X className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-ink">No skills yet. Six to ten is plenty.</p>
      )}

      <div className="flex flex-col gap-2">
        <p className="text-sm font-medium text-ink">Suggestions</p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.filter((s) => !have.has(s.toLowerCase())).map((s) => (
            <Button key={s} type="button" variant="outline" size="md" onClick={() => add(s)}>
              <Plus /> {s}
            </Button>
          ))}
        </div>
      </div>
    </form>
  );
}
