import { Reveal } from "@/components/shared/reveal";
import type { TagItem } from "@/content/internship";
import { cn } from "@/lib/utils";
import { TagCard } from "./tag-card";

/** Responsive grid of TagCards with a staggered fade-up. */
export function TagCardGrid({ items, className }: { items: TagItem[]; className?: string }) {
  return (
    <div className={cn("grid gap-4 sm:grid-cols-2", className)}>
      {items.map((item, i) => (
        <Reveal key={item.title} index={i}>
          <TagCard item={item} />
        </Reveal>
      ))}
    </div>
  );
}
