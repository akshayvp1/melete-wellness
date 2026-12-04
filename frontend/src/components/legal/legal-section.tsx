import type { LegalSection as LegalSectionData } from "@/content/legal/types";
import { LegalBlock } from "./legal-block";

/** One numbered section of a legal document. `scroll-mt` keeps anchors clear of the fixed navbar. */
export function LegalSection({ section }: { section: LegalSectionData }) {
  return (
    <section id={section.id} aria-labelledby={`${section.id}-heading`} className="scroll-mt-28">
      <h2 id={`${section.id}-heading`} className="text-xl font-semibold tracking-tight text-ink">
        {section.heading}
      </h2>
      <div className="mt-4 space-y-4">
        {section.blocks.map((block, i) => (
          <LegalBlock key={i} block={block} />
        ))}
      </div>
    </section>
  );
}
