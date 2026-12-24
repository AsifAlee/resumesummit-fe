import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { Controller, useFieldArray, useForm } from "react-hook-form";

import { Field, TextField } from "@/components/form/field";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCurrentResume } from "@/context/current-resume-context";
import { useEditor } from "@/context/editor-context";
import { LANGUAGE_LEVELS } from "@/lib/constants";
import { newId } from "@/lib/format";
import { languagesSchema } from "@/lib/schemas";

import { SectionHeader } from "../section-header";
import { useAutosave } from "../use-autosave";

export function LanguagesForm({ formId, onValid, onInvalid }) {
  const { resume, updateData } = useCurrentResume();
  const { setFocused } = useEditor();
  const form = useForm({
    resolver: zodResolver(languagesSchema),
    defaultValues: {
      languages: resume.data.languages.length
        ? resume.data.languages
        : [{ id: newId("lang"), name: "", level: "" }],
    },
  });
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "languages", keyName: "key" });
  useAutosave(form, ({ languages }) =>
    updateData({ languages: languages.filter((l) => l.name.trim()) })
  );
  const errors = form.formState.errors.languages;

  return (
    <form id={formId} noValidate onSubmit={form.handleSubmit(onValid, onInvalid)} className="flex flex-col gap-6">
      <SectionHeader title="Languages" description="Languages you speak, and how well." />

      <div className="flex flex-col gap-4">
        {fields.map((f, i) => (
          <div key={f.key} className="grid grid-cols-[1fr_170px_auto] items-start gap-3">
            <TextField
              id={`languages.${i}.name`}
              label="Language"
              error={errors?.[i]?.name?.message}
              {...form.register(`languages.${i}.name`, { onBlur: () => setFocused(null) })}
              onFocus={() => setFocused("languages")}
            />
            <Controller
              control={form.control}
              name={`languages.${i}.level`}
              render={({ field, fieldState }) => (
                <Field label="Level" htmlFor={`languages.${i}.level`} error={fieldState.error?.message}>
                  <Select
                    value={field.value || null}
                    onValueChange={(v) => field.onChange(v ?? "")}
                    onOpenChange={(o) => setFocused(o ? "languages" : null)}
                  >
                    <SelectTrigger
                      id={`languages.${i}.level`}
                      aria-invalid={!!fieldState.error || undefined}
                      className="w-full bg-paper text-base data-[size=default]:h-12 border-field px-3 [&_svg]:size-5 [&_svg]:text-ink"
                    >
                      <SelectValue placeholder="Choose" />
                    </SelectTrigger>
                    <SelectContent>
                      {LANGUAGE_LEVELS.map((l) => (
                        <SelectItem key={l} value={l}>
                          {l}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              )}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon-lg"
              aria-label="Remove this language"
              className="mt-[30px]"
              onClick={() => remove(i)}
            >
              <Trash2 />
            </Button>
          </div>
        ))}
      </div>

      <Button
        type="button"
        variant="quiet"
        className="w-fit px-3"
        onClick={() => append({ id: newId("lang"), name: "", level: "" })}
      >
        <Plus /> Add a language
      </Button>
    </form>
  );
}
