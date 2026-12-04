import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { EXPERT_PLAY_STORE_URL } from "@/config/site";
import { PROFESSIONAL_POINTS } from "@/content/home";
import { cn } from "@/lib/utils";

/** "Join India's Leading Psychologist Network": recruitment pitch for psychologists. */
export function ForProfessionals() {
  return (
    <Section>
      <Reveal>
        <SectionHeading
          eyebrow="For Professionals"
          title={<>Join India&rsquo;s Leading Psychologist Network</>}
          description="Melete empowers licensed psychologists to provide high-quality mental health care across India, completely on their own terms."
        />
      </Reveal>

      <div className="mt-10 grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <div className="relative h-72 w-full overflow-hidden rounded-3xl sm:h-96">
            <Image
              src="/assets/community.png"
              alt="A psychologist reviewing session notes remotely"
              fill
              sizes="(min-width: 1024px) 540px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal index={1} className="order-1 lg:order-2">
          <ul className="space-y-3.5">
            {PROFESSIONAL_POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden />
                <span className="text-sm text-ink/70">{point}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex justify-center lg:justify-start">
            <a
              href={EXPERT_PLAY_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "rounded-full bg-brand px-5 text-white hover:bg-brand-dark"
              )}
            >
              Join Network
              <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
