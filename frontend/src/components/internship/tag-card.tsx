import type { TagItem } from "@/content/internship";

/** White card with a title, short description and pill tags. */
export function TagCard({ item }: { item: TagItem }) {
  return (
    <div className="flex h-full flex-col justify-between gap-6 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
        <p className="text-sm leading-relaxed text-ink/70">{item.description}</p>
      </div>
      <ul className="flex flex-wrap gap-1.5">
        {item.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-medium text-brand-dark"
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}
