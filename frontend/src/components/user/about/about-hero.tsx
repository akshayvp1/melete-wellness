import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/config/site";
import { ABOUT_HERO } from "@/content/about";
import { cn } from "@/lib/utils";

export function AboutHero() {
  return (
    <PageHeader
      eyebrow={ABOUT_HERO.eyebrow}
      title={
        <>
          Welcome to <span className="text-brand">Melete</span>
        </>
      }
      description={ABOUT_HERO.tagline}
    >
      <p className="mx-auto max-w-3xl text-center leading-relaxed text-ink/60">
        {ABOUT_HERO.description}
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link
          href={ROUTES.counsellors}
          className={cn(
            buttonVariants({ size: "lg" }),
            "group h-12 rounded-full bg-brand px-6 text-white hover:bg-brand-dark"
          )}
        >
          {ABOUT_HERO.primaryCta}
          <ArrowRight className="ml-1 size-4 transition-transform group-hover:translate-x-1" />
        </Link>
        <Link
          href={ROUTES.services}
          className={cn(
            buttonVariants({ size: "lg", variant: "outline" }),
            "h-12 rounded-full border-brand/25 bg-white px-6 text-brand-dark hover:bg-brand-soft"
          )}
        >
          {ABOUT_HERO.secondaryCta}
        </Link>
      </div>
    </PageHeader>
  );
}
