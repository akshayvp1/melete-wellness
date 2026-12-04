import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/config/site";
import { cn } from "@/lib/utils";
import { tryService } from "@/server/container";
import { CounsellorGrid, CounsellorGridSkeleton } from "./counsellor-grid";

const FEATURED_COUNT = 6;

function FeaturedLayout({ children }: { children: React.ReactNode }) {
  return (
    <Section>
      <SectionHeading
        eyebrow="Our Psychologists"
        title="Find Your Psychologist"
        description="Talk to someone who speaks your language and understands your culture."
      />
      <div className="mt-10">{children}</div>
    </Section>
  );
}

/** Home page section: a few live psychologists + "Show more". Hidden on API error. */
export async function FeaturedCounsellors() {
  const counsellors = await tryService((c) => c.counsellorService.featured(FEATURED_COUNT));

  if (!counsellors?.length) return null;

  return (
    <FeaturedLayout>
      <CounsellorGrid counsellors={counsellors} />
      <div className="mt-10 flex justify-center">
        <Link
          href={ROUTES.counsellors}
          className={cn(buttonVariants({ size: "lg" }), "rounded-full bg-brand hover:bg-brand-dark")}
        >
          Show more <ArrowRight className="ml-1.5 size-4" aria-hidden />
        </Link>
      </div>
    </FeaturedLayout>
  );
}

export function FeaturedCounsellorsSkeleton() {
  return (
    <FeaturedLayout>
      <CounsellorGridSkeleton count={FEATURED_COUNT} />
    </FeaturedLayout>
  );
}
