import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { JsonLd } from "@/components/shared/json-ld";
import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Melete Wellness | 24/7 Mental Health Support Platform",
    template: "%s | Melete Wellness",
  },
  description:
    "Get professional 24/7 mental health support with Melete Wellness. Connect with licensed psychologists for anxiety, depression, stress and more.",
  applicationName: SITE.name,
  keywords: [
    "mental health support",
    "online counselling",
    "psychologist India",
    "online therapy",
    "Melete Wellness",
  ],
  robots: { index: true, follow: true, "max-image-preview": "large" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: SITE.name,
    images: [{ url: "/images/logo.png", alt: SITE.name }],
  },
  twitter: { card: "summary_large_image", images: ["/images/logo.png"] },
};

export const viewport: Viewport = { themeColor: "#0E6B54" };

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/images/logo.png`,
  description: SITE.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn("font-sans antialiased", geist.variable)}>
      <body suppressHydrationWarning>
        <JsonLd data={organizationJsonLd} />
        {children}
      </body>
    </html>
  );
}
