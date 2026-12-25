import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import * as React from "react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { TextField } from "@/components/form/field";
import { Button } from "@/components/ui/button";
import { useCurrentResume } from "@/context/current-resume-context";
import { useEditor } from "@/context/editor-context";
import { certificatesHtml, certificatesOf, filledCertificates, newCertificate } from "@/lib/certificates";
import { certificatesSchema } from "@/lib/schemas";

import { CustomSectionHeader } from "../custom-section-header";
import { useAutosave } from "../use-autosave";

export function CertificatesForm({ section, formId, onValid, onInvalid }) {
  const { resume, updateData } = useCurrentResume();
  const { setFocused } = useEditor();
  const [defaultValues] = React.useState(() => {
    const saved = certificatesOf(section);
    return { title: section.title, certificates: saved.length ? saved : [newCertificate()] };
  });
  const form = useForm({ resolver: zodResolver(certificatesSchema), defaultValues });
  const { fields, append, remove, insert } = useFieldArray({
    control: form.control,
    name: "certificates",
    keyName: "key",
  });
  useAutosave(form, (values) => {
    const certificates = filledCertificates(values.certificates);
    updateData({
      custom: resume.data.custom.map((c) =>
        c.id === section.id
          ? { ...c, title: values.title, certificates, content: certificatesHtml(certificates) }
          : c
      ),
    });
  });
  const errors = form.formState.errors;
  const [title, values] = useWatch({ control: form.control, name: ["title", "certificates"] });

  // Empty rows aren't on the resume, so count only the filled ones above this one.
  const mark = (i) => {
    const above = filledCertificates(form.getValues("certificates").slice(0, i));
    setFocused(`custom.${section.id}.${above.length}`);
  };

  return (
    <form id={formId} noValidate onSubmit={form.handleSubmit(onValid, onInvalid)} className="flex flex-col gap-6">
      <CustomSectionHeader
        section={section}
        title={title}
        description="What you earned and who issued it. Most recent first."
      />
      <TextField
        id="custom-title"
        label="Section name"
        error={errors.title?.message}
        {...form.register("title")}
      />

      {fields.map((f, i) => {
        const base = `certificates.${i}`;
        const reg = (name) => ({
          id: `${base}.${name}`,
          error: errors.certificates?.[i]?.[name]?.message,
          ...form.register(`${base}.${name}`, { onBlur: () => setFocused(null) }),
          onFocus: () => mark(i),
        });
        return (
          <fieldset key={f.key} className="flex flex-col gap-4 rounded-xl border border-field p-5">
            <div className="flex items-center justify-between gap-3">
              <legend className="min-w-0 text-base font-semibold break-words text-ink">
                {values?.[i]?.name || "New certificate"}
              </legend>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Remove this certificate"
                onClick={() => {
                  const removed = form.getValues(base);
                  remove(i);
                  toast("Certificate removed", {
                    description: removed.name || "Untitled certificate",
                    action: { label: "Undo", onClick: () => insert(i, removed) },
                  });
                }}
              >
                <Trash2 className="size-5" />
              </Button>
            </div>
            <TextField label="Certificate name" placeholder="Google Data Analytics" {...reg("name")} />
            <TextField label="Issued by" placeholder="Coursera" {...reg("issuer")} />
            <TextField label="Year (optional)" fieldClassName="max-w-40" inputMode="numeric" maxLength={4} placeholder="2024" {...reg("year")} />
          </fieldset>
        );
      })}

      <Button
        type="button"
        variant="quiet"
        className="w-fit px-3"
        onClick={() => append(newCertificate(), { focusName: `certificates.${fields.length}.name` })}
      >
        <Plus /> Add a certificate
      </Button>
    </form>
  );
}
