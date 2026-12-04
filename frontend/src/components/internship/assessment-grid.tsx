import { Reveal } from "@/components/shared/reveal";
import { ASSESSMENT_CRITERIA } from "@/content/internship";

/** Four evaluation criteria with icons. */
export function AssessmentGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {ASSESSMENT_CRITERIA.map(({ icon: Icon, title, description }, i) => (
        <Reveal key={title} index={i}>
          <div className="flex h-full flex-col gap-3 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5">
            <span className="flex size-11 items-center justify-center rounded-xl bg-brand text-white">
              <Icon className="size-5" aria-hidden />
            </span>
            <h3 className="text-base font-semibold text-ink">{title}</h3>
            <p className="text-sm text-ink/70">{description}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
