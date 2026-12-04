import type { Metadata } from "next";
import { SupportPage } from "@/components/user/support/support-page";
import { SITE } from "@/config/site";
import { CHILD_SUPPORT } from "@/content/support";

const PAGE_URL = `${SITE.url}/user/child-support`;

export const metadata: Metadata = {
  title: "Child Support",
  description: "Mental health support for children from Melete's licensed psychologists.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Child Support | Melete Wellness",
    description: "Mental health support for children from Melete's licensed psychologists.",
    url: PAGE_URL,
    siteName: SITE.name,
    type: "website",
  },
};

export default function ChildSupportPage() {
  return <SupportPage content={CHILD_SUPPORT} />;
}
