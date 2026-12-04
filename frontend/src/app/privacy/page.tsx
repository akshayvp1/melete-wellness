import { LegalDocument } from "@/components/legal/legal-document";
import { legalMetadata } from "@/components/legal/legal-metadata";
import { PRIVACY_POLICY } from "@/content/legal/privacy";

export const metadata = legalMetadata(PRIVACY_POLICY);

export default function PrivacyPage() {
  return <LegalDocument doc={PRIVACY_POLICY} />;
}
