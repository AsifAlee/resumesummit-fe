import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { Field } from "@/components/form/field";
import { useCurrentResume } from "@/context/current-resume-context";
import { useEditor } from "@/context/editor-context";
import { htmlToText } from "@/lib/format";
import { summarySchema } from "@/lib/schemas";

import { RichTextEditor } from "../rich-text-editor";
import { SectionHeader } from "../section-header";
import { useAutosave } from "../use-autosave";

const IDEAL = 400;

export function SummaryForm({ formId, onValid, onInvalid }) {
  const { resume, updateData } = useCurrentResume();
  const { setFocused } = useEditor();
  const form = useForm({
    resolver: zodResolver(summarySchema),
    defaultValues: { summary: resume.data.summary },
  });
  useAutosave(form, ({ summary }) => updateData({ summary }));

  return (
    <form id={formId} noValidate onSubmit={form.handleSubmit(onValid, onInvalid)} className="flex flex-col gap-6">
      <SectionHeader
        title="Summary"
        description="Two or three sentences about who you are and what you’re good at."
      />
      <Controller
        control={form.control}
        name="summary"
        render={({ field }) => {
          const length = htmlToText(field.value).length;
          return (
            <Field
              label="About you"
              htmlFor="summary"
              hint={
                <span className="flex justify-between gap-4">
                  <span>Say what you do, for whom, and one thing you’re proud of.</span>
                  <span className={length > IDEAL ? "text-accent-rust" : undefined}>
                    {length}/{IDEAL}
                  </span>
                </span>
              }
            >
              <RichTextEditor
                id="summary"
                value={field.value}
                onChange={field.onChange}
                focusKey="summary"
                onFocusKey={(k) => setFocused(k)}
                placeholder="Product designer with eight years of experience in…"
                describedBy="summary-desc"
              />
            </Field>
          );
        }}
      />
    </form>
  );
}
