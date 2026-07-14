/**
 * Footer.
 */

import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { APP_STORE_URL, FOOTER_COLUMNS, PLAY_STORE_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="pt-10 pb-6 text-[#12241F]/70 sm:pt-16 sm:pb-8">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Logo */}
          <div>
            <a href="/" className="inline-flex items-center">
              <Image
                src="/assets/Melete-logo-2.svg"
                alt="Melete Wellness"
                width={160}
                height={48}
                priority
                className="h-10 w-auto sm:h-12 lg:h-14"
              />
            </a>

            <p className="mt-3 max-w-xs text-sm text-[#12241F]/60">
              India&apos;s leading network of psychologists, caring,
              confidential, and always within reach.
            </p>
          </div>

          {/* Footer Links */}
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-[#0A4F3F]">
                {column.title}
              </h4>

              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-[#12241F]/60 transition-colors hover:text-[#0A4F3F]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="mt-14 bg-white/40" />

        <div className="flex flex-col items-center justify-between gap-4 pt-6 sm:flex-row">
          <p className="text-xs text-[#12241F]/55">
            © 2026 Melete Wellness. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-[#12241F]/55 transition-colors hover:text-[#0A4F3F]"
            >
              App Store
            </a>

            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className="text-xs text-[#12241F]/55 transition-colors hover:text-[#0A4F3F]"
            >
              Play Store
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
