import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/config/site";
import type { SupportPageContent } from "@/content/support";
import { cn } from "@/lib/utils";

/** Page header for a support page: title, intro, CTA and optional image. */
export function SupportHero({ content }: { content: SupportPageContent }) {
  const { eyebrow, title, highlight, description, image } = content;
  return (
    <PageHeader
      eyebrow={eyebrow}
      title={
        <>
          {title}
          {highlight && <span className="block text-brand">{highlight}</span>}
        </>
      }
      description={description}
    >
      <div className="flex justify-center">
        <Link
          href={ROUTES.counsellors}
          className={cn(
            buttonVariants({ size: "lg" }),
            "group h-12 rounded-full bg-brand px-6 text-white hover:bg-brand-dark"
          )}
        >
          Find an Expert
          <ArrowRight className="ml-1 size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
      {image && (
        <div className="relative mx-auto mt-10 h-80 w-full max-w-4xl overflow-hidden rounded-3xl shadow-2xl lg:h-[500px]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 896px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand/20 via-transparent to-transparent" aria-hidden />
        </div>
      )}
    </PageHeader>
  );
}
