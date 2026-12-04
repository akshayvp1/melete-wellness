import { JsonLd } from "@/components/shared/json-ld";
import type { Metadata } from "next";
import { SupportPage } from "@/components/user/support/support-page";
import { SITE } from "@/config/site";
import { ADULT_SUPPORT } from "@/content/support";

const PAGE_URL = `${SITE.url}/user/adult-support`;
const LOGO = `${SITE.url}/images/logo.png`;
const SHARE_TITLE = "Adult Mental Health Support | Professional Counseling & Therapy | Melete";
const SHARE_DESCRIPTION =
  "Professional adult mental health support with licensed therapists. Get help with anxiety, depression, stress management, and relationship counseling.";

export const metadata: Metadata = {
  title: { absolute: "Adult Mental Health Support | Therapy & Counseling | Melete" },
  description:
    "24/7 adult mental health support with licensed therapists for anxiety, depression, and stress management. Online and confidential.",
  keywords: [
    "adult mental health support",
    "online therapy adults",
    "anxiety treatment",
    "depression counseling",
    "stress management",
    "relationship therapy",
    "mental wellness",
    "licensed therapists",
  ],
  authors: [{ name: "Melete Wellness Team" }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: { canonical: PAGE_URL },
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  openGraph: {
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    url: PAGE_URL,
    siteName: SITE.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: LOGO,
        width: 1200,
        height: 630,
        alt: "Adult Mental Health Support - Professional Therapy and Counseling Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@MeleteWellness",
    creator: "@MeleteWellness",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: [{ url: LOGO, alt: "Adult Mental Health Support Services" }],
  },
  category: "Mental Health Services",
  classification: "Adult Mental Health Care",
};

const OFFERS = [
  ["Adult Anxiety Treatment", "Professional anxiety therapy and services for adults"],
  ["Depression Counseling", "Expert depression therapy and counseling services"],
  ["Stress Management Therapy", "Professional stress management and coping strategies"],
  ["Relationship Counseling", "Expert relationship and couples therapy services"],
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  name: "Adult Mental Health Support Services",
  description: "Professional mental health support and therapy services for adults",
  url: PAGE_URL,
  mainEntity: {
    "@type": "MedicalOrganization",
    name: SITE.name,
    url: SITE.url,
    logo: LOGO,
    medicalSpecialty: "Psychiatric",
    knowsAbout: ["Mental Health", "Psychology", "Counseling"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Adult Mental Health Services",
      itemListElement: OFFERS.map(([name, description]) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
          description,
          serviceType: "Mental Health Treatment",
        },
      })),
    },
    areaServed: "Worldwide",
    availableLanguage: "English",
  },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Adult Mental Health Support", item: PAGE_URL },
    ],
  },
};

export default function AdultSupportPage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <SupportPage content={ADULT_SUPPORT} />
    </>
  );
}
