import { AUDIENCE_COPY, type Audience } from "@/content/app-features";

/** Context card for the selected audience: headline, copy and a stat. */
export function AudienceCard({ audience }: { audience: Audience }) {
  const copy = AUDIENCE_COPY[audience];

  return (
    <div className="mx-auto max-w-2xl rounded-3xl bg-white/50 px-6 py-6 text-center shadow-sm ring-1 ring-white/50 backdrop-blur-sm sm:px-10 sm:py-8">
      <div
        key={audience}
        className="melete-swap-in flex flex-col items-center gap-3 sm:flex-row sm:justify-between sm:text-left"
      >
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-brand">
            {copy.eyebrow}
          </span>
          <h3 className="mt-1 text-xl font-bold text-ink">{copy.heading}</h3>
          <p className="mt-1.5 max-w-md text-sm text-ink/65">{copy.body}</p>
        </div>
        <div className="shrink-0 rounded-2xl bg-brand/[0.08] px-5 py-3 text-center">
          <div className="text-2xl font-bold text-brand-dark">{copy.stat.value}</div>
          <div className="text-xs text-ink/60">{copy.stat.label}</div>
        </div>
      </div>
    </div>
  );
}
