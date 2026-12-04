import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { AI_FEATURES } from "@/content/home";
import { AiSupportCard } from "./ai-support-card";
import { IconFeatureCard } from "./icon-feature-card";

/** On-demand consultation intro, the AI support card and the AI feature grid. */
export function OnDemandAndAI() {
  return (
    <Section>
      <Reveal>
        <SectionHeading
          eyebrow="On-Demand Consultation"
          title="Get immediate support when you need it most"
          description="Flexible scheduling and trusted professionals, ready whenever you are."
        />
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-10 sm:gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <AiSupportCard />
        </Reveal>

        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {AI_FEATURES.map((f, i) => (
            <Reveal key={f.title} as="li" index={i + 1}>
              <IconFeatureCard icon={f.icon} title={f.title} desc={f.desc} />
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
