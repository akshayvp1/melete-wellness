import { LegalDocument } from "@/components/legal/legal-document";
import { legalMetadata } from "@/components/legal/legal-metadata";
import { EXPERT_TERMS } from "@/content/legal/expert-terms";

export const metadata = legalMetadata(EXPERT_TERMS, "for Experts");

export default function ExpertTermsPage() {
  return <LegalDocument doc={EXPERT_TERMS} />;
}
