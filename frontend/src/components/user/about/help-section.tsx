import { Heart } from "lucide-react";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { HELP } from "@/content/about";

/** "You're Not Alone" reassurance block. */
export function HelpSection() {
  return (
    <Section>
      <div className="mx-auto mb-6 grid size-16 place-items-center rounded-full bg-brand-soft">
        <Heart className="size-8 text-brand" aria-hidden />
      </div>
      <SectionHeading
        title={
          <>
            You&apos;re Not Alone in Your{" "}
            <span className="text-brand">Mental Health Journey</span>
          </>
        }
        description={HELP.description}
      />
      <Reveal className="mx-auto mt-12 max-w-5xl rounded-3xl bg-brand-mist p-8 ring-1 ring-brand/10 sm:p-10">
        <div className="grid gap-8 md:grid-cols-3">
          {HELP.features.map(({ icon: Icon, title, description }) => (
            <article key={title} className="text-center">
              <div className="mx-auto mb-4 grid size-14 place-items-center rounded-full bg-white text-brand shadow-sm">
                <Icon className="size-7" aria-hidden />
              </div>
              <h3 className="text-lg font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{description}</p>
            </article>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-3xl text-center text-lg leading-relaxed text-ink/80">
          {HELP.closing}
        </p>
      </Reveal>
    </Section>
  );
}
