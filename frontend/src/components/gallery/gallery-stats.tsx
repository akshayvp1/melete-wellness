import { GALLERY_STATS } from "@/content/gallery";
import { AnimatedCounter } from "./animated-counter";

/** Quick-glance impact numbers that count up when scrolled into view. */
export function GalleryStats() {
  return (
    <dl className="mx-auto mt-8 flex max-w-md divide-x divide-brand-dark/10 rounded-2xl bg-white/50 ring-1 ring-white/50 backdrop-blur-sm">
      {GALLERY_STATS.map((stat) => (
        <div key={stat.label} className="flex flex-1 flex-col-reverse px-4 py-4 text-center">
          <dt className="mt-1 text-xs text-ink/60">{stat.label}</dt>
          <dd className="text-2xl font-bold text-brand-dark sm:text-3xl">
            <AnimatedCounter value={stat.value} suffix={stat.suffix} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
