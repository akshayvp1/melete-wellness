/**
 * FeatureList — two-column index-style feature rows (icon + title +
 * description), used for both the clients and professionals feature
 * sets in the AppFeatures section.
 */

import type { APP_FEATURES } from "@/lib/constants";

function splitInHalf<T>(items: T[]): [T[], T[]] {
  const mid = Math.ceil(items.length / 2);
  return [items.slice(0, mid), items.slice(mid)];
}

export function FeatureList({ items }: { items: (typeof APP_FEATURES)["clients"] }) {
  const [left, right] = splitInHalf(items);
  const column = (list: typeof items) => (
    <div className="space-y-6">
      {list.map((f) => (
        <div key={f.title} className="flex items-start gap-3.5">
          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#0E6B54]/10 text-[#0E6B54]">
            <f.icon size={15} />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-[#12241F]">{f.title}</h3>
            <p className="mt-0.5 text-sm leading-relaxed text-[#12241F]/65">{f.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
  // No outer card, border, or background box here on purpose — the list
  // sits directly on the page's flowing gradient/curves, so it never reads
  // as a separate boxed panel.
  return (
    <div className="grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2">
      {column(left)}
      {column(right)}
    </div>
  );
}