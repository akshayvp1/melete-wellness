import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { CORE_SERVICES, VISION_MISSION } from "@/content/about";
import { FeatureCard } from "./feature-card";

/** "Our Vision & Mission" with the four core services beside it. */
export function VisionMission() {
  return (
    <Section>
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <SectionHeading align="left" title="Our Vision & Mission" />
          <div className="mt-8 space-y-5">
            {VISION_MISSION.map((item, i) => (
              <Reveal
                key={item.title}
                index={i}
                className="rounded-2xl border-l-4 border-brand bg-brand-mist p-6"
              >
                <h3 className="text-lg font-semibold text-brand-dark">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-ink/70">{item.content}</p>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {CORE_SERVICES.map((service, i) => (
            <Reveal key={service.title} index={i}>
              <FeatureCard {...service} align="center" />
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
