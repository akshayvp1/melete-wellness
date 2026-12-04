import { Fragment } from "react";
import Image from "next/image";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { RECOGNITIONS } from "@/content/about";

/** "Certified and Recognised by" logo strip. */
export function Recognitions() {
  return (
    <Section>
      <SectionHeading title="Certified and Recognised by" />
      <div className="mt-10 flex items-center justify-center gap-6 sm:gap-12 md:gap-16 lg:gap-24">
        {RECOGNITIONS.map((logo, i) => (
          <Fragment key={logo.src}>
            {i > 0 && <div className="h-12 w-px bg-ink/15 sm:h-16 md:h-20" aria-hidden />}
            <div className="relative h-24 w-32 shrink-0 sm:h-28 sm:w-36 md:h-32 md:w-40 lg:h-36 lg:w-44">
              <Image
                src={logo.src}
                alt={logo.alt}
                fill
                sizes="(max-width: 640px) 128px, (max-width: 768px) 144px, (max-width: 1024px) 160px, 176px"
                className="object-contain transition-transform duration-300 hover:scale-105"
              />
            </div>
          </Fragment>
        ))}
      </div>
    </Section>
  );
}
