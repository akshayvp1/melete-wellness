import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { CURRICULUM, CURRICULUM_HEADING } from "@/content/internship-curriculum";
import { CurriculumMonthCard } from "./curriculum-month-card";

/** Three-month curriculum, one expandable card per month. */
export function CurriculumSection() {
  return (
    <Section containerClassName="max-w-4xl">
      <SectionHeading
        title={CURRICULUM_HEADING.title}
        description={CURRICULUM_HEADING.description}
      />
      <div className="mt-10 flex flex-col gap-4">
        {CURRICULUM.map((month, i) => (
          <Reveal key={month.id} index={i}>
            <CurriculumMonthCard month={month} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
