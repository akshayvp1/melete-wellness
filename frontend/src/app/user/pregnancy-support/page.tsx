import type { Metadata } from "next";
import { SupportPage } from "@/components/user/support/support-page";
import { SITE } from "@/config/site";
import { PREGNANCY_SUPPORT } from "@/content/support";

const PAGE_URL = `${SITE.url}/user/pregnancy-support`;

export const metadata: Metadata = {
  title: "Pregnancy Support",
  description: "Mental health support during pregnancy from Melete's licensed psychologists.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Pregnancy Support | Melete Wellness",
    description: "Mental health support during pregnancy from Melete's licensed psychologists.",
    url: PAGE_URL,
    siteName: SITE.name,
    type: "website",
  },
};

export default function PregnancySupportPage() {
  return <SupportPage content={PREGNANCY_SUPPORT} />;
}
