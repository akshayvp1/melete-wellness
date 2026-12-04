import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { WHY_CHOOSE } from "@/content/about";
import { FeatureCard } from "./feature-card";

export function WhyChoose() {
  return (
    <Section>
      <SectionHeading
        title={
          <>
            Why Choose <span className="text-brand">Melete</span>?
          </>
        }
        description={WHY_CHOOSE.description}
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {WHY_CHOOSE.reasons.map((reason, i) => (
          <Reveal key={reason.title} index={i}>
            <FeatureCard {...reason} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
