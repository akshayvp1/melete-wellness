import type { Metadata } from "next";
import { SITE } from "@/config/site";
import type { LegalDocumentContent } from "@/content/legal/types";

/** Page metadata (title, description, canonical, Open Graph) for a legal document. */
export function legalMetadata(doc: LegalDocumentContent, titleSuffix?: string): Metadata {
  const title = titleSuffix ? `${doc.title} ${titleSuffix}` : doc.title;
  const url = `${SITE.url}${doc.path}`;
  return {
    title,
    description: doc.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} | ${SITE.name}`,
      description: doc.description,
      url,
      siteName: SITE.name,
      type: "website",
    },
  };
}
