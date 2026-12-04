import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import type { SupportPageContent, SupportSectionCopy } from "@/content/support";
import { SupportApproachCard } from "./support-approach-card";
import { SupportHero } from "./support-hero";
import { SupportServiceCard } from "./support-service-card";

function heading<T>(copy: SupportSectionCopy<T>) {
  return (
    <SectionHeading
      title={
        <>
          {copy.title}
          <span className="block text-brand">{copy.highlight}</span>
        </>
      }
      description={copy.description}
    />
  );
}

/**
 * Template for the audience support pages (adult, child, old age, parent,
 * pregnancy). Sections render only when the content provides them.
 */
export function SupportPage({ content }: { content: SupportPageContent }) {
  const { services, approach } = content;
  return (
    <div >
      <SupportHero content={content} />

      {services && (
        <Section>
          {heading(services)}
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {services.items.map((service, i) => (
              <Reveal key={service.title} index={i}>
                <SupportServiceCard service={service} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {approach && (
        <Section>
          {heading(approach)}
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {approach.items.map((item, i) => (
              <Reveal key={item.title} index={i}>
                <SupportApproachCard approach={item} />
              </Reveal>
            ))}
          </div>
        </Section>
      )}
    </div>
  );
}
