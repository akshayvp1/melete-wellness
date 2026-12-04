import { cn } from "@/lib/utils";

/** White rounded panel used for each block of the profile page. */
export function ProfileCard({
  title,
  className,
  children,
}: {
  title?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8", className)}>
      {title && <h2 className="mb-4 text-lg font-semibold text-ink">{title}</h2>}
      {children}
    </section>
  );
}
