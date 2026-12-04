import { LegalDocument } from "@/components/legal/legal-document";
import { legalMetadata } from "@/components/legal/legal-metadata";
import { TERMS_AND_CONDITIONS } from "@/content/legal/terms";

export const metadata = legalMetadata(TERMS_AND_CONDITIONS);

export default function TermsPage() {
  return <LegalDocument doc={TERMS_AND_CONDITIONS} />;
}
