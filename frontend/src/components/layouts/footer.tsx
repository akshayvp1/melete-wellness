import Image from "next/image";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { APP_STORE_URL, PLAY_STORE_URL, ROUTES, SITE } from "@/config/site";
import { FOOTER_COLUMNS } from "@/content/footer";

const linkClass = "text-sm text-ink/60 transition-colors hover:text-brand-dark";

export function Footer() {
  return (
    <footer className="pb-6 pt-10 text-ink/70 sm:pb-8 sm:pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Link href={ROUTES.home} className="inline-flex items-center" aria-label="Melete home">
              <Image src={SITE.logo} alt={SITE.name} width={160} height={48} className="h-12 w-auto" />
            </Link>
            <p className="mt-3 max-w-xs text-sm text-ink/60">{SITE.description}</p>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-dark">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="mt-14 bg-black/5" />

        <div className="flex flex-col items-center justify-between gap-4 pt-6 sm:flex-row">
          <p className="text-xs text-ink/55">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href={APP_STORE_URL} target="_blank" rel="noreferrer" className="text-xs text-ink/55 hover:text-brand-dark">App Store</a>
            <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer" className="text-xs text-ink/55 hover:text-brand-dark">Play Store</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
