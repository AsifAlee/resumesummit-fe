import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { TextField } from "@/components/form/field";
import { Button } from "@/components/ui/button";
import { useCurrentResume } from "@/context/current-resume-context";
import { useEditor } from "@/context/editor-context";
import { newId } from "@/lib/format";
import { educationSchema } from "@/lib/schemas";

import { SectionHeader } from "../section-header";
import { useAutosave } from "../use-autosave";

export function EducationForm({ formId, onValid, onInvalid }) {
  const { resume, updateData } = useCurrentResume();
  const { setFocused } = useEditor();
  const form = useForm({
    resolver: zodResolver(educationSchema),
    defaultValues: { education: resume.data.education },
  });
  const { fields, append, remove, insert } = useFieldArray({
    control: form.control,
    name: "education",
    keyName: "key",
  });
  useAutosave(form, ({ education }) => updateData({ education }));
  const errors = form.formState.errors.education;
  const values = useWatch({ control: form.control, name: "education" });

  const add = () => append({ id: newId("edu"), degree: "", school: "", startYear: "", endYear: "" });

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
        return (
          <fieldset key={f.key} className="flex flex-col gap-4 rounded-xl border border-field p-5">
            <div className="flex items-center justify-between">
              <legend className="text-base font-semibold text-ink">
                {values?.[i]?.degree || "New entry"}
              </legend>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Remove this entry"
                onClick={() => {
                  const entry = form.getValues(base);
                  remove(i);
                  toast("Entry removed", {
                    description: entry.degree || "Untitled entry",
                    action: { label: "Undo", onClick: () => insert(i, entry) },
                  });
                }}
              >
                <Trash2 className="size-5" />
              </Button>
            </div>
            <TextField id={`${base}.degree`} label="Degree or certificate" error={errors?.[i]?.degree?.message} {...reg("degree")} />
            <TextField id={`${base}.school`} label="School" error={errors?.[i]?.school?.message} {...reg("school")} />
            <div className="grid grid-cols-2 gap-4">
              <TextField id={`${base}.startYear`} label="Start year" inputMode="numeric" maxLength={4} placeholder="2014" error={errors?.[i]?.startYear?.message} {...reg("startYear")} />
              <TextField id={`${base}.endYear`} label="End year" inputMode="numeric" maxLength={4} placeholder="2018" error={errors?.[i]?.endYear?.message} {...reg("endYear")} />
            </div>
          </fieldset>
        );
      })}
    </form>
  );
}
