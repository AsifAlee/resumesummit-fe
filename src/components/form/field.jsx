import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

/**
 * Figma: Field (3:67). A 14px medium label, 48px control, optional 13px hint,
 * and an error line that replaces the hint when validation fails.
 */
export function Field({
  label,
  htmlFor,
  hint,
  error,
  className,
  children,
}) {
  const describedBy = htmlFor ? `${htmlFor}-desc` : undefined;
  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-sm leading-5 font-medium text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p id={describedBy} role="alert" className="text-[13px] leading-[18px] text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p id={describedBy} className="text-[13px] leading-[18px] text-muted-ink">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/** A labelled text input that works with react-hook-form's `register`. */
export function TextField({
  id,
  label,
  hint,
  error,
  /** Element shown at the right edge of the control, e.g. a show-password button. */
  trailing,
  fieldClassName,
  className,
  ...inputProps
}) {
  return (
    <Field label={label} htmlFor={id} hint={hint} error={error} className={fieldClassName}>
      <div className="relative">
        <Input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error || hint ? `${id}-desc` : undefined}
          className={cn(trailing && "pr-11", className)}
          {...inputProps}
        />
        {trailing ? (
          <div className="absolute inset-y-0 right-1.5 flex items-center">{trailing}</div>
        ) : null}
      </div>
    </Field>
  );
}
