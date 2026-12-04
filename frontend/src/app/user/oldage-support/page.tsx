import type { Metadata } from "next";
import { SupportPage } from "@/components/user/support/support-page";
import { SITE } from "@/config/site";
import { OLD_AGE_SUPPORT } from "@/content/support";

const PAGE_URL = `${SITE.url}/user/oldage-support`;

export const metadata: Metadata = {
  title: "Old Age Support",
  description: "Mental health support for older adults from Melete's licensed psychologists.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Old Age Support | Melete Wellness",
    description: "Mental health support for older adults from Melete's licensed psychologists.",
    url: PAGE_URL,
    siteName: SITE.name,
    type: "website",
  },
};

export default function OldAgeSupportPage() {
  return <SupportPage content={OLD_AGE_SUPPORT} />;
}
