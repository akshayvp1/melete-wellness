import { JsonLd } from "@/components/shared/json-ld";
import type { Metadata } from "next";
import { FounderNote } from "@/components/company/founder-note";
import { AboutHero } from "@/components/user/about/about-hero";
import { AppDownload } from "@/components/user/about/app-download";
import { HelpSection } from "@/components/user/about/help-section";
import { Leadership } from "@/components/user/about/leadership";
import { Recognitions } from "@/components/user/about/recognitions";
import { VisionMission } from "@/components/user/about/vision-mission";
import { WhyChoose } from "@/components/user/about/why-choose";
import { ROUTES, SITE } from "@/config/site";

const PAGE_URL = `${SITE.url}${ROUTES.about}`;
const OG_IMAGE = `${SITE.url}/images/logo.png`;

export const metadata: Metadata = {
  title: { absolute: "About Melete | Mental Health Support You Can Trust" },
  description:
    "Melete offers 24/7 mental health support worldwide. Learn how we’re transforming wellness care with certified professionals.",
  keywords: [
    "about Melete wellness",
    "mental health mission",
    "online mental health services",
    "digital mental health platform",
    "certified mental health counselors",
    "24/7 mental wellness support",
    "mental health platform story",
    "virtual mental health care",
    "telehealth mental wellness",
    "accessible mental health care",
    "mental health counseling services",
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
    title: "About Melete | Your Trusted Mental Health Support Partner",
    description:
      "Learn about Melete's mission to provide accessible 24/7 mental health support worldwide. Discover our certified professionals and innovative approach.",
    url: PAGE_URL,
    siteName: SITE.name,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "About Melete Mental Health Support - Our Mission and Team",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@MeleteWellness",
    creator: "@MeleteWellness",
    title: "About Melete | Your Trusted Mental Health Support Partner",
    description:
      "Learn about Melete's mission to provide accessible 24/7 mental health support worldwide.",
    images: [{ url: OG_IMAGE, alt: "About Melete Mental Health Support Platform" }],
  },
  category: "Telehealth Services",
  classification: "Mental Health Services",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  url: PAGE_URL,
  mainEntity: {
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    logo: OG_IMAGE,
    description:
      "Melete provides accessible 24/7 mental health support worldwide with certified professionals",
    foundingDate: "2025",
    areaServed: "Worldwide",
    knowsAbout: "Mental Health Services",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Mental Health Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "24/7 Mental Health Support",
            description: "Round-the-clock mental wellness support",
          },
        },
      ],
    },
  },
};

export default function AboutPage() {
  return (
    <div >
      <JsonLd data={structuredData} />
      <AboutHero />
      <VisionMission />
      <FounderNote />
      <WhyChoose />
      <HelpSection />
      <AppDownload />
      <Leadership />
      <Recognitions />
    </div>
  );
}
