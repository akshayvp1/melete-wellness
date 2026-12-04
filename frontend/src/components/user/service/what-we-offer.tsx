import Link from "next/link";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/config/site";
import { WHAT_WE_OFFER } from "@/content/services";
import { cn } from "@/lib/utils";
import { AudienceCard } from "./audience-card";

/** Students / professionals / institutions offering cards. */
export function WhatWeOffer() {
  return (
    <Section>
      <SectionHeading title={WHAT_WE_OFFER.title} description={WHAT_WE_OFFER.description} />
      <div className="-mx-4 mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
        {WHAT_WE_OFFER.audiences.map((audience, i) => (
          <Reveal key={audience.title} index={i} className="w-80 shrink-0 snap-center md:w-auto">
            <AudienceCard audience={audience} />
          </Reveal>
        ))}
      </div>
      <div className="mt-12 text-center">
        <Link
          href={ROUTES.services}
          className={cn(
            buttonVariants({ size: "lg", variant: "outline" }),
            "h-12 rounded-full border-2 border-brand px-8 font-semibold text-brand hover:bg-brand hover:text-white"
          )}
        >
          {WHAT_WE_OFFER.cta}
        </Link>
      </div>
    </Section>
  );
}
