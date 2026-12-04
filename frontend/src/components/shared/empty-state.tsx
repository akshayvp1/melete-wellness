import { cn } from "@/lib/utils";

interface EmptyStateProps {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

/** Friendly message card for "no results" and error states. */
export function EmptyState({ title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn("rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-black/5", className)}>
      <p className="text-lg font-semibold text-ink">{title}</p>
      {description && <p className="mt-2 text-sm text-ink/60">{description}</p>}
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}
