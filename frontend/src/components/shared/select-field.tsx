import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface SelectFieldProps {
  label: string;
  placeholder: string;
  value: number | undefined;
  options: { id: number; name: string }[];
  onChange: (value: number | undefined) => void;
  className?: string;
}

/** Styled native <select> for numeric ids ("" = no selection). */
export function SelectField({
  label,
  placeholder,
  value,
  options,
  onChange,
  className,
}: SelectFieldProps) {
  return (
    <label className={cn("relative block", className)}>
      <span className="sr-only">{label}</span>
      <select
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value ? Number(e.target.value) : undefined)}
        className="h-11 w-full appearance-none rounded-full border border-black/10 bg-white pl-4 pr-10 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand"
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.id} value={o.id}>
            {o.name}
          </option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ink/40" />
    </label>
  );
}
