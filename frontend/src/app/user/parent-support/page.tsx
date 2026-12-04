import type { Metadata } from "next";
import { SupportPage } from "@/components/user/support/support-page";
import { SITE } from "@/config/site";
import { PARENT_SUPPORT } from "@/content/support";

const PAGE_URL = `${SITE.url}/user/parent-support`;

export const metadata: Metadata = {
  title: "Parent Support",
  description: "Mental health support for parents from Melete's licensed psychologists.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Parent Support | Melete Wellness",
    description: "Mental health support for parents from Melete's licensed psychologists.",
    url: PAGE_URL,
    siteName: SITE.name,
    type: "website",
  },
};

export default function ParentSupportPage() {
  return <SupportPage content={PARENT_SUPPORT} />;
}
