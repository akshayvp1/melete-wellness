"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { NAV_LINKS, ROUTES, SITE } from "@/config/site";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";

/** Fixed top navigation. Turns solid once the page scrolls. */
export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open ? "bg-brand-page/95 shadow-sm backdrop-blur-md" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:h-24 sm:px-6">
        <Link href={ROUTES.home} className="flex shrink-0 items-center" aria-label="Melete home">
          <Image src={SITE.logo} alt={SITE.name} width={220} height={64} priority
            className="h-12 w-auto sm:h-14 lg:h-16" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "text-sm font-medium transition-colors hover:text-brand-dark",
                isActive(link.href) ? "text-brand-dark" : "text-brand-dark/70"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href={ROUTES.counsellors}
          className={cn(buttonVariants(), "hidden rounded-full bg-brand hover:bg-brand-dark md:inline-flex")}
        >
          Find an Expert
        </Link>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-full text-brand-dark md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <MobileMenu open={open} isActive={isActive} />
    </header>
  );
}
