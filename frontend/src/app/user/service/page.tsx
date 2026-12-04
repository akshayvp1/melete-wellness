import { JsonLd } from "@/components/shared/json-ld";
import type { Metadata } from "next";
import { VisionMission } from "@/components/user/about/vision-mission";
import { ServicesHero } from "@/components/user/service/services-hero";
import { Specialties } from "@/components/user/service/specialties";
import { WhatWeOffer } from "@/components/user/service/what-we-offer";
import { ROUTES, SITE } from "@/config/site";

const PAGE_URL = `${SITE.url}${ROUTES.services}`;
const TITLE = "Mental Health Services & Therapy Programs | Melete Wellness";
const DESCRIPTION =
  "Comprehensive mental health services including individual therapy, group counselling, wellness programs, stress management, and specialized care for all ages and life stages.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    "mental health services",
    "therapy programs",
    "counselling services",
    "wellness programs",
    "stress management",
    "individual therapy",
    "group therapy",
    "mental health treatment",
    "psychological services",
  ],
  authors: [{ name: SITE.name }],
  creator: SITE.name,
  alternates: { canonical: PAGE_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: PAGE_URL,
    siteName: SITE.name,
    type: "website",
    images: [
      {
        url: `${SITE.url}/images/logo.png`,
        width: 1200,
        height: 630,
        alt: "Comprehensive Mental Health Services and Therapy Programs",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mental Health Services & Therapy | Melete",
    description:
      "Comprehensive mental health services, therapy programs, and wellness solutions for all ages.",
  },
  category: "Mental Health Services",
};

const SERVICE_NAMES = [
  "Individual Therapy",
  "Group Counseling",
  "Stress Management Programs",
  "Wellness and Mindfulness Programs",
  "Specialized Age-Specific Care",
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  name: "Mental Health Services & Therapy Programs",
  description:
    "Comprehensive mental health services and therapy programs for individuals of all ages",
  url: PAGE_URL,
  mainEntity: {
    "@type": "MedicalOrganization",
    name: SITE.name,
    url: SITE.url,
    medicalSpecialty: "Psychiatric",
    knowsAbout: ["Mental Health Services", "Psychotherapy", "Counseling Services", "Wellness Programs"],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Mental Health Service Catalog",
      itemListElement: SERVICE_NAMES.map((name) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name,
          serviceType: "Mental Health Treatment",
        },
      })),
    },
  },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Services", item: PAGE_URL },
    ],
  },
};

export default function ServicesPage() {
  return (
    <div >
      <JsonLd data={structuredData} />
      <ServicesHero />
      <VisionMission />
      <Specialties />
      <WhatWeOffer />
    </div>
  );
}
