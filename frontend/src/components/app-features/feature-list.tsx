import type { AppFeature } from "@/content/app-features";

/**
 * Two-column feature rows (icon + title + description), filled column by
 * column. Intentionally unboxed so it sits directly on the page background.
 */
export function FeatureList({ items }: { items: AppFeature[] }) {
  const rows = Math.ceil(items.length / 2);

  return (
    <ul
      className="grid grid-cols-1 gap-x-12 gap-y-6 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-[repeat(var(--rows),auto)]"
      style={{ "--rows": rows } as React.CSSProperties}
    >
      {items.map(({ icon: Icon, title, desc }) => (
        <li key={title} className="flex items-start gap-3.5">
          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand/10 text-brand">
            <Icon size={15} aria-hidden />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-ink">{title}</h3>
            <p className="mt-0.5 text-sm leading-relaxed text-ink/65">{desc}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
