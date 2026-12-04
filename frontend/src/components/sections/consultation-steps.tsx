import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { StoreButtons } from "@/components/shared/store-buttons";
import { STEPS } from "@/content/home";
import { ConsultationStep } from "./consultation-step";

/** "Looking for a Consultation?": a three-step horizontal stepper (vertical on mobile). */
export function ConsultationSteps() {
  return (
    <Section>
      <Reveal>
        <SectionHeading
          eyebrow="Getting started"
          title="Looking for a Consultation?"
          description={
            <>
              Melete connects you with India&rsquo;s top-rated psychologists for trusted,
              professional mental health support.
            </>
          }
        />
      </Reveal>

      <div className="relative mt-12 sm:mt-16">
        {/* Connecting line behind the badges: horizontal on desktop, vertical on mobile. */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-[16.6%] right-[16.6%] top-[58px] hidden h-px bg-gradient-to-r from-brand/15 via-brand/45 to-brand/15 md:block"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-10 left-8 top-10 w-px bg-gradient-to-b from-brand/15 via-brand/45 to-brand/15 md:hidden"
        />

        <ol className="relative grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, i) => (
            <Reveal key={step.n} as="li" index={i}>
              <ConsultationStep n={step.n} title={step.title} desc={step.desc} icon={step.icon}>
                {i === 0 && <StoreButtons />}
              </ConsultationStep>
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
