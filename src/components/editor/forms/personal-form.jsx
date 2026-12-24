import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import { Field, TextField } from "@/components/form/field";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCurrentResume } from "@/context/current-resume-context";
import { useEditor } from "@/context/editor-context";
import { COUNTRIES } from "@/lib/constants";
import { personalSchema } from "@/lib/schemas";

import { PhotoField } from "../photo-field";
import { SectionHeader } from "../section-header";
import { useAutosave } from "../use-autosave";

/** Figma: 03 Details, personal (6:309) */
export function PersonalForm({ formId, onValid, onInvalid }) {
  const { resume, updateData } = useCurrentResume();
  const { setFocused } = useEditor();

  const form = useForm({
    resolver: zodResolver(personalSchema),
    defaultValues: resume.data.personal,
    mode: "onTouched",
  });
  const { errors } = form.formState;

  useAutosave(form, (personal) => updateData({ personal }));

  // Report the focused field so the sheet can mark it; still let RHF see the blur.
  const field = (name) => ({
    ...form.register(name, { onBlur: () => setFocused(null) }),
    onFocus: () => setFocused(`personal.${name}`),
  });

  return (
    <form id={formId} noValidate onSubmit={form.handleSubmit(onValid, onInvalid)} className="flex flex-col gap-6">
      <SectionHeader
        title="Personal details"
        description="This goes at the top of your resume, so people know how to reach you."
      />
      <div className="flex flex-col gap-5">
        <PhotoField />
        <TextField id="fullName" label="Full name" autoComplete="name" error={errors.fullName?.message} {...field("fullName")} />
        <TextField
          id="title"
          label="Professional title"
          hint="Use the title of the job you want next."
          error={errors.title?.message}
          {...field("title")}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_196px]">
          <TextField id="email" label="Email" type="email" autoComplete="email" error={errors.email?.message} {...field("email")} />
          <TextField id="phone" label="Phone" type="tel" autoComplete="tel" error={errors.phone?.message} {...field("phone")} />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextField id="city" label="City" autoComplete="address-level2" error={errors.city?.message} {...field("city")} />
          <Controller
            control={form.control}
            name="country"
            render={({ field: f }) => (
              <Field label="Country" htmlFor="country" error={errors.country?.message}>
                <Select
                  value={f.value || null}
                  onValueChange={(v) => f.onChange(v ?? "")}
                  onOpenChange={(open) => setFocused(open ? "personal.country" : null)}
                >
                  <SelectTrigger id="country" className="w-full bg-paper text-base data-[size=default]:h-12 border-field px-3.5 [&_svg]:size-5 [&_svg]:text-ink">
                    <SelectValue placeholder="Choose a country" />
                  </SelectTrigger>
                  <SelectContent>
                    {COUNTRIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            )}
          />
        </div>
        <TextField
          id="website"
          label="Website or portfolio (optional)"
          autoComplete="url"
          error={errors.website?.message}
          {...field("website")}
        />
      </div>
    </form>
  );
}
