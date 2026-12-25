import { zodResolver } from "@hookform/resolvers/zod";
import * as React from "react";
import { Controller, useForm, useWatch } from "react-hook-form";

import { Field, TextField } from "@/components/form/field";
import { useCurrentResume } from "@/context/current-resume-context";
import { useEditor } from "@/context/editor-context";
import { isCertificatesSection } from "@/lib/certificates";
import { customSectionSchema } from "@/lib/schemas";

import { CustomSectionHeader } from "../custom-section-header";
import { RichTextEditor } from "../rich-text-editor";
import { useAutosave } from "../use-autosave";
import { CertificatesForm } from "./certificates-form";

/** Certificates have fields of their own; every other added section is free text. */
export function CustomSectionForm(props) {
  // Decided once, so the form doesn't change while the section name is typed.
  const [certificates] = React.useState(() => isCertificatesSection(props.section));
  return certificates ? <CertificatesForm {...props} /> : <FreeTextForm {...props} />;
}

function FreeTextForm({
  section,
  formId,
  onValid,
  onInvalid,
}) {
  const { resume, updateData } = useCurrentResume();
  const { setFocused } = useEditor();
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

  return (
    <form id={formId} noValidate onSubmit={form.handleSubmit(onValid, onInvalid)} className="flex flex-col gap-6">
      <CustomSectionHeader
        section={section}
        title={title}
        description="Anything that doesn’t fit elsewhere: projects, awards, volunteering."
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
