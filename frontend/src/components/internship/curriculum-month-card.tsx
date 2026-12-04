import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { CurriculumMonth } from "@/content/internship-curriculum";

/** One month of the curriculum: header plus an accordion of topics. */
export function CurriculumMonthCard({ month }: { month: CurriculumMonth }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5">
      <div className="flex items-center gap-4 bg-brand-mist p-5 sm:px-6">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand text-base font-bold text-white">
          {month.number}
        </span>
        <div>
          <h3 className="text-lg font-semibold text-ink">{month.label}</h3>
          <p className="text-sm font-medium text-brand">{month.theme}</p>
        </div>
      </div>

      <div className="px-5 py-2 sm:px-6">
        <Accordion type="single" collapsible className="w-full">
          {month.topics.map((topic, index) => (
            <AccordionItem key={topic.title} value={`${month.id}-${index}`}>
              <AccordionTrigger className="text-ink">{topic.title}</AccordionTrigger>
              <AccordionContent>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {topic.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-ink/70">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand-light" aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
