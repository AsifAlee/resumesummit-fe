import { zodResolver } from "@hookform/resolvers/zod";
import { Trash2 } from "lucide-react";
import { useNavigate } from "react-router";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { Field, TextField } from "@/components/form/field";
import { Button } from "@/components/ui/button";
import { useCurrentResume } from "@/context/current-resume-context";
import { useEditor } from "@/context/editor-context";
import { customSectionSchema } from "@/lib/schemas";

import { RichTextEditor } from "../rich-text-editor";
import { SectionHeader } from "../section-header";
import { useAutosave } from "../use-autosave";

export function CustomSectionForm({
  section,
  formId,
  onValid,
  onInvalid,
}) {
  const { resume, updateData } = useCurrentResume();
  const { setFocused } = useEditor();
  const navigate = useNavigate();
  const form = useForm({
    resolver: zodResolver(customSectionSchema),
    defaultValues: { title: section.title, content: section.content },
  });

  const title = useWatch({ control: form.control, name: "title" });

  useAutosave(form, (values) =>
    updateData({
      custom: resume.data.custom.map((c) => (c.id === section.id ? { ...c, ...values } : c)),
    })
  );

  const deleteSection = () => {
    const before = resume.data.custom;
    updateData({ custom: before.filter((c) => c.id !== section.id) });
    navigate(`/resumes/${resume.id}/details/languages`);
    toast("Section removed", {
      description: section.title || "Untitled section",
      action: { label: "Undo", onClick: () => updateData({ custom: before }) },
    });
  };

  return (
    <form id={formId} noValidate onSubmit={form.handleSubmit(onValid, onInvalid)} className="flex flex-col gap-6">
      <SectionHeader
        title={title || "New section"}
        description="Anything that doesn’t fit elsewhere: projects, awards, volunteering."
        action={
          <Button type="button" variant="outline" onClick={deleteSection}>
            <Trash2 /> Remove
          </Button>
        }
      />
      <TextField
        id="custom-title"
        label="Section name"
        autoFocus={!section.title}
        error={form.formState.errors.title?.message}
        {...form.register("title")}
      />
      <Controller
        control={form.control}
        name="content"
        render={({ field }) => (
          <Field label="Content" htmlFor="custom-content">
            <RichTextEditor
              id="custom-content"
              value={field.value}
              onChange={field.onChange}
              mode="bullets"
              focusKey={`custom.${section.id}`}
              onFocusKey={(k) => setFocused(k ? `custom.${section.id}` : null)}
            />
          </Field>
        )}
      />
    </form>
  );
}
