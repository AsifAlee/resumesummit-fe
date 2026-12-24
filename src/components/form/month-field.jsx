import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const thisYear = new Date().getFullYear();
const YEARS = Array.from({ length: 50 }, (_, i) => String(thisYear - i));

/**
 * Month + year picker that stores "YYYY-MM". Figma shows a single dropdown
 * ("March 2023 ▾"); we split it in two so both parts are quick to pick.
 */
export function MonthField({
  id,
  value,
  onChange,
  onFocusChange,
  disabled,
  invalid,
  placeholder = "Month",
}) {
  const [year = "", month = ""] = value ? value.split("-") : [];

  const set = (y, m) => {
    if (y && m) onChange(`${y}-${m}`);
    else if (!y && !m) onChange("");
    else onChange(`${y || String(thisYear)}-${m || "01"}`);
  };

  const trigger =
    "w-full min-w-0 bg-paper text-base data-[size=default]:h-12 border-field pl-3 pr-2 [&_svg]:size-4 [&_svg]:text-ink aria-invalid:border-destructive";

  return (
    <div className="grid grid-cols-2 gap-2">
      <Select
        value={month || null}
        onValueChange={(m) => set(year, m ?? "")}
        onOpenChange={(o) => onFocusChange?.(o)}
        disabled={disabled}
      >
        <SelectTrigger id={id} aria-label="Month" aria-invalid={invalid || undefined} className={trigger}>
          <SelectValue placeholder={disabled ? "Present" : placeholder}>
            {(v) => (v ? MONTHS[Number(v) - 1]?.slice(0, 3) : disabled ? "Present" : placeholder)}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {MONTHS.map((m, i) => (
            <SelectItem key={m} value={String(i + 1).padStart(2, "0")}>
              {m}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select
        value={year || null}
        onValueChange={(y) => set(y ?? "", month)}
        onOpenChange={(o) => onFocusChange?.(o)}
        disabled={disabled}
      >
        <SelectTrigger aria-label="Year" aria-invalid={invalid || undefined} className={cn(trigger)}>
          <SelectValue placeholder={disabled ? "" : "Year"} />
        </SelectTrigger>
        <SelectContent>
          {YEARS.map((y) => (
            <SelectItem key={y} value={y}>
              {y}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
