import { Sparkles } from "lucide-react";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { SPECIALTIES, SPECIALTIES_INTRO } from "@/content/services";
import { SpecialtyCard } from "./specialty-card";

/** "Our Mental Health Specialties" grid plus the excellence callout. */
export function Specialties() {
  return (
    <Section>
      <SectionHeading
        title={
          <>
            Our Mental Health <span className="text-brand">Specialties</span>
          </>
        }
        description={SPECIALTIES_INTRO.description}
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {SPECIALTIES.map((specialty, i) => (
          <Reveal key={specialty.title} index={i % 4}>
            <SpecialtyCard specialty={specialty} />
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12 rounded-3xl bg-white p-8 text-center ring-1 ring-brand/10 sm:p-10">
        <div className="mx-auto mb-6 grid size-16 place-items-center rounded-full bg-brand-soft">
          <Sparkles className="size-8 text-brand" aria-hidden />
        </div>
        <h3 className="text-2xl font-semibold text-ink sm:text-3xl">
          {SPECIALTIES_INTRO.excellenceTitle}
        </h3>
        <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-ink/70">
          {SPECIALTIES_INTRO.excellenceText}
        </p>
      </Reveal>
    </Section>
  );
}
