import Image from "next/image";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { FOUNDER_NOTE } from "@/content/about";

const BLOB_RADIUS = "rounded-[63%_37%_54%_46%/55%_48%_52%_45%]";

/** Founder's note with a blob-shaped portrait. */
export function FounderNote() {
  return (
    <Section>
      <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <SectionHeading
            align="left"
            title={
              <>
                Founder&apos;s <span className="text-brand">Note</span>
              </>
            }
          />
          <div className="mt-4 font-serif text-8xl leading-none text-brand" aria-hidden>
            &ldquo;
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-ink/75">
            {FOUNDER_NOTE.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal index={1} className="flex flex-col items-center">
          <div className="relative aspect-square w-full max-w-md">
            <div className={`absolute inset-0 bg-brand ${BLOB_RADIUS}`} aria-hidden />
            <div className={`relative size-full overflow-hidden ${BLOB_RADIUS}`}>
              <Image
                src={FOUNDER_NOTE.image}
                alt={FOUNDER_NOTE.name}
                fill
                sizes="(min-width: 1024px) 448px, 90vw"
                className="object-cover object-top"
              />
            </div>
          </div>
          <div className="mt-8 text-center">
            <h3 className="text-3xl font-bold text-brand-dark md:text-4xl">{FOUNDER_NOTE.name}</h3>
            <p className="mt-2 text-xl font-medium text-ink/60">{FOUNDER_NOTE.title}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
