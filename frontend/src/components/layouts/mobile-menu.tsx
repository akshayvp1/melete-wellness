import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { NAV_LINKS, ROUTES } from "@/config/site";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  isActive: (href: string) => boolean;
}

/** Collapsible menu for small screens (pure CSS animation). */
export function MobileMenu({ open, isActive }: MobileMenuProps) {
  return (
    <div
      id="mobile-menu"
      className={cn(
        "grid transition-[grid-template-rows] duration-300 ease-out md:hidden",
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      )}
    >
      <div className="overflow-hidden">
        <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 pb-6 pt-2" aria-label="Mobile">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              tabIndex={open ? undefined : -1}
              className={cn(
                "rounded-xl px-3 py-2.5 text-base font-medium text-brand-dark",
                isActive(link.href) ? "bg-brand-soft" : "hover:bg-white/60"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={ROUTES.counsellors}
            tabIndex={open ? undefined : -1}
            className={cn(buttonVariants(), "mt-3 rounded-full bg-brand hover:bg-brand-dark")}
          >
            Find an Expert
          </Link>
        </nav>
      </div>
    </div>
  );
}
