"use client";

/**
 * Navbar — same gradient as the page, so it never reads as separate.
 */

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open ? "bg-[#FBF9F5]/85 backdrop-blur-md" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:h-24">
        <a href="/" className="flex shrink-0 items-center">
          <Image
            src="/assets/Melete-logo-2.svg"
            alt="Melete"
            width={220}
            height={64}
            priority
            className="h-12 w-auto sm:h-14 lg:h-16"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-[#0A4F3F]/80 transition-colors hover:text-[#0A4F3F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/user/login"
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "rounded-full text-[#0A4F3F] hover:bg-white/50 hover:text-[#0A4F3F]"
            )}
          >
            {/* Login */}
          </a>
          <a
            href="https://apps.apple.com/in/app/melete-find-your-psychologist/id6747531288"
            className={cn(buttonVariants(), "rounded-full bg-[#0E6B54] hover:bg-[#0A4F3F]")}
          >
            Find an Expert
          </a>
        </div>

        <button
          className="grid h-9 w-9 place-items-center rounded-full text-[#0A4F3F] md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-[#FBF9F5]/95 backdrop-blur-md md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className="text-base font-medium text-[#0A4F3F]"
                >
                  {link.label}
                </a>
              ))}
              <Separator className="bg-white/50" />
              <a
                href="/user/login"
                onClick={closeMenu}
                className={cn(buttonVariants({ variant: "outline" }), "rounded-full border-[#0E6B54]/25 text-[#0A4F3F]")}
              >
                Login
              </a>
              <a
                href="/user/experts"
                onClick={closeMenu}
                className={cn(buttonVariants(), "rounded-full bg-[#0E6B54] hover:bg-[#0A4F3F]")}
              >
                Find an Expert
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}