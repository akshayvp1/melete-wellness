import type { LegalSection } from "@/content/legal/types";

/** Sticky "On this page" list of section anchors (large screens only). */
export function LegalToc({ sections }: { sections: LegalSection[] }) {
  return (
    <nav aria-label="On this page" className="sticky top-28 hidden lg:block">
      <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">On this page</p>
      <ol className="mt-4 space-y-2 border-l border-black/10 text-sm">
        {sections.map((s) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              className="-ml-px block border-l border-transparent pl-4 text-ink/60 transition-colors hover:border-brand hover:text-brand"
            >
              {s.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
