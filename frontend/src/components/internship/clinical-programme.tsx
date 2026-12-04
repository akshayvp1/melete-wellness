import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  ASSESSMENT_HEADING,
  AUDIENCE,
  AUDIENCE_HEADING,
  CORE_PILLARS,
  HIGHLIGHTS,
  PILLARS_HEADING,
} from "@/content/internship";
import { AssessmentGrid } from "./assessment-grid";
import { CertificateCallout } from "./certificate-callout";
import { CurriculumSection } from "./curriculum-section";
import { GoalsCards } from "./goals-cards";
import { JoinCta } from "./join-cta";
import { TagCardGrid } from "./tag-card-grid";

/** Full Clinical Psychology track: highlights, audience, curriculum and evaluation. */
export function ClinicalProgramme() {
  return (
    <>
      <Section className="pt-0 sm:pt-0">
        <TagCardGrid items={HIGHLIGHTS} className="lg:grid-cols-4" />
      </Section>

      <Section>
        <SectionHeading title={AUDIENCE_HEADING} />
        <TagCardGrid items={AUDIENCE} className="mt-10 md:grid-cols-3" />
        <div className="mt-10">
          <GoalsCards />
        </div>
      </Section>

      <Section>
        <SectionHeading title={PILLARS_HEADING.title} description={PILLARS_HEADING.description} />
        <TagCardGrid items={CORE_PILLARS} className="mt-10 lg:grid-cols-3" />
      </Section>

      <CurriculumSection />

      <Section>
        <SectionHeading
          title={ASSESSMENT_HEADING.title}
          description={ASSESSMENT_HEADING.description}
        />
        <div className="mt-10 flex flex-col gap-6">
          <AssessmentGrid />
          <CertificateCallout />
        </div>
      </Section>

      <Section className="pt-0 sm:pt-0" containerClassName="max-w-4xl">
        <JoinCta />
      </Section>
    </>
  );
}
