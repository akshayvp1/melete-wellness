import { MotionKeyframes } from "@/components/sections/motion-keyframes";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { AudienceSwitcher } from "./audience-switcher";

/** "Built for clients. Built for practices.": app features per audience. */
export function AppFeatures() {
  return (
    <Section>
      <MotionKeyframes />
      <Reveal>
        <SectionHeading
          eyebrow="Everything in one app"
          title="Built for clients. Built for practices."
          description="The same secure platform, tuned to what each side of a session actually needs."
        />
      </Reveal>

      <Reveal index={1} className="mt-10">
        <AudienceSwitcher />
      </Reveal>
    </Section>
  );
}
