import { Reveal } from "@/components/shared/reveal";
import { GOALS } from "@/content/internship";

/** Objectives and Outcomes, side by side. */
export function GoalsCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {GOALS.map((goal, i) => (
        <Reveal key={goal.title} index={i}>
          <div className="h-full rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
            <h3 className="text-xl font-semibold text-ink">{goal.title}</h3>
            <p className="mt-1 text-sm text-ink/60">{goal.subtitle}</p>
            <ul className="mt-5 space-y-3">
              {goal.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-ink/80">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
