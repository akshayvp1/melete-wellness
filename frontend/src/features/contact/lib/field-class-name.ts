import { cn } from "@/lib/utils";

/** Shared input/textarea styling, switching to red when the field has an error. */
export function fieldClassName(hasError: boolean, className?: string) {
  return cn(
    "mt-2 w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-ink transition-all duration-200 placeholder:text-gray-400 focus:border-transparent focus:outline-none focus:ring-1 focus:ring-brand",
    hasError && "border-red-400 focus:ring-red-400",
    className
  );
}
