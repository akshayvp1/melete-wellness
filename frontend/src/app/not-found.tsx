import type { Metadata } from "next";
import Link from "next/link";
import { SiteShell } from "@/components/layouts/site-shell";
import { Container } from "@/components/shared/container";
import { EmptyState } from "@/components/shared/empty-state";
import { buttonVariants } from "@/components/ui/button";
import { ROUTES } from "@/config/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const HELPFUL_LINKS = [
  { label: "Our Services", href: ROUTES.services },
  { label: "Find a Psychologist", href: ROUTES.counsellors },
  { label: "About Melete", href: ROUTES.about },
  { label: "Contact Us", href: ROUTES.contact },
];

/** Site-wide 404 page. */
export default function NotFound() {
  return (
    <SiteShell mainClassName="flex items-center pb-20 pt-32 sm:pt-40">
        <Container className="max-w-xl">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-brand">
            Error 404
          </p>
          <EmptyState
            className="mt-4"
            title="We couldn't find that page"
            description="The page you are looking for may have been moved or removed, or the link may be broken."
            action={
              <Link
                href={ROUTES.home}
                className={cn(buttonVariants(), "h-11 rounded-full bg-brand px-6 hover:bg-brand-dark")}
              >
                Return Home
              </Link>
            }
          />
          <nav aria-label="Helpful links" className="mt-8">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium">
              {HELPFUL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-brand hover:text-brand-dark hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-10 text-center text-sm text-ink/60">
            Need support? Our mental health professionals are here to help you on your wellness
            journey.
          </p>
        </Container>
    </SiteShell>
  );
}
