import { LegalDocument } from "@/components/legal/legal-document";
import { legalMetadata } from "@/components/legal/legal-metadata";
import { EXPERT_PRIVACY_POLICY } from "@/content/legal/expert-privacy";

export const metadata = legalMetadata(EXPERT_PRIVACY_POLICY, "for Experts");

export default function ExpertPrivacyPage() {
  return <LegalDocument doc={EXPERT_PRIVACY_POLICY} />;
}
