import { GraduationCap } from "lucide-react";
import { Eyebrow } from "@/components/shared/eyebrow";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { TRAIN_AND_EMPOWER_FEATURES, TRAIN_AND_EMPOWER_INTRO } from "@/content/home";
import { IconFeatureCard } from "./icon-feature-card";

/** "Train & Empower": student training, internships, placement and awareness programs. */
export function TrainAndEmpower() {
  return (
    <Section>
      <Reveal>
        {/* Eyebrow rendered separately so it can carry an icon. */}
        <Eyebrow>
          <span className="inline-flex items-center gap-1.5">
            <GraduationCap size={13} aria-hidden />
            Student Programs
          </span>
        </Eyebrow>
        <SectionHeading
          className="mt-4"
          title={TRAIN_AND_EMPOWER_INTRO.heading}
          description={TRAIN_AND_EMPOWER_INTRO.body}
        />
      </Reveal>

      <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {TRAIN_AND_EMPOWER_FEATURES.map((f, i) => (
          <Reveal key={f.title} as="li" index={i}>
            <IconFeatureCard icon={f.icon} title={f.title} desc={f.desc} tone="solid" />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
