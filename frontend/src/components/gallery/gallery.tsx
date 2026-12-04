import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { GalleryShowcase } from "./gallery-showcase";
import { GalleryStats } from "./gallery-stats";
import { GalleryStyles } from "./gallery-styles";

/** "Moments from our programs": photos of programs Melete has conducted. */
export function Gallery() {
  return (
    <Section>
      <GalleryStyles />
      <Reveal>
        <SectionHeading
          eyebrow="Out in the field"
          title="Moments from our programs"
          description="Workshops, screenings, outreach sessions, and awareness programs conducted by Melete across schools, colleges, hospitals, and communities."
        />
      </Reveal>
      <Reveal index={1}>
        <GalleryStats />
      </Reveal>
      <GalleryShowcase />
    </Section>
  );
}
