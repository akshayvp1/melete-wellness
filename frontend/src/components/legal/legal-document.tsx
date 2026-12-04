import { JsonLd } from "@/components/shared/json-ld";
import { SiteShell } from "@/components/layouts/site-shell";
import { Container } from "@/components/shared/container";
import { PageHeader } from "@/components/shared/page-header";
import { SITE } from "@/config/site";
import type { LegalDocumentContent } from "@/content/legal/types";
import { LegalBlock } from "./legal-block";
import { LegalSection } from "./legal-section";
import { LegalToc } from "./legal-toc";

/** Show the table of contents only when a document is long enough to need one. */
const TOC_MIN_SECTIONS = 6;

/**
 * Shared template for every legal page (privacy policies, terms).
 * Renders the site navbar/footer, a page header and the structured document.
 */
export function LegalDocument({ doc }: { doc: LegalDocumentContent }) {
  const showToc = doc.sections.length >= TOC_MIN_SECTIONS;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${doc.title} - ${SITE.name}`,
    description: doc.description,
    url: `${SITE.url}${doc.path}`,
    about: { "@type": "Organization", name: SITE.name, url: SITE.url },
  };

  return (
    <SiteShell>
        <JsonLd data={jsonLd} />
        <PageHeader eyebrow={doc.eyebrow} title={doc.title} description={doc.description}>
          {doc.lastUpdated && (
            <p className="text-center text-sm text-ink/60">Last updated: {doc.lastUpdated}</p>
          )}
        </PageHeader>

        <Container className="pb-20 sm:pb-28">
          <div
            className={
              showToc
                ? "lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-12"
                : "flex justify-center"
            }
          >
            {showToc && (
              <aside>
                <LegalToc sections={doc.sections} />
              </aside>
            )}
            <article className="max-w-3xl space-y-10 text-base leading-relaxed text-ink/80">
              {doc.intro.length > 0 && (
                <div className="space-y-4">
                  {doc.intro.map((block, i) => (
                    <LegalBlock key={i} block={block} />
                  ))}
                </div>
              )}
              {doc.sections.map((section) => (
                <LegalSection key={section.id} section={section} />
              ))}
            </article>
          </div>
        </Container>
    </SiteShell>
  );
}
