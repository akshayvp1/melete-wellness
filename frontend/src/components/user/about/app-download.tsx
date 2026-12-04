import { CheckSquare } from "lucide-react";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { StoreButtons } from "@/components/shared/store-buttons";
import { Reveal } from "@/components/shared/reveal";
import { APP_DOWNLOAD } from "@/content/about";
import { PhoneMockup } from "./phone-mockup";

/** "Download the MELETE App" section with feature list and phone preview. */
export function AppDownload() {
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            align="left"
            eyebrow={APP_DOWNLOAD.eyebrow}
            title={
              <>
                Mental Health Support <br />
                <span className="text-brand">Anytime, Anywhere</span>
              </>
            }
            description={APP_DOWNLOAD.description}
          />
          <ul className="mt-6 space-y-3">
            {APP_DOWNLOAD.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm text-ink/70 sm:text-base">
                <CheckSquare className="size-5 shrink-0 text-brand" aria-hidden />
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <StoreButtons />
          </div>
        </Reveal>
        <Reveal index={1} className="flex justify-center lg:justify-end">
          <PhoneMockup src={APP_DOWNLOAD.image} alt={APP_DOWNLOAD.imageAlt} />
        </Reveal>
      </div>
    </Section>
  );
}
