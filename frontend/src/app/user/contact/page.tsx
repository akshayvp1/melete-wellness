import type { Metadata } from "next";
import { ROUTES, SITE } from "@/config/site";
import { ContactForm } from "@/features/contact/components/contact-form";
import { ContactIntro } from "@/features/contact/components/contact-intro";

const PAGE_URL = `${SITE.url}${ROUTES.contact}`;

export const metadata: Metadata = {
  title: { absolute: "Contact Us | Melete Mental Health Services" },
  description:
    "Get in touch with Melete Wellness. Send your question or support request through WhatsApp or email.",
  keywords: [
    "contact Melete Wellness",
    "mental health support contact",
    "Melete customer care",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Contact Us | Melete Wellness",
    description:
      "Send us a message through WhatsApp or email and we will get back to you.",
    url: PAGE_URL,
    siteName: SITE.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Melete Wellness",
    description:
      "Send us a message through WhatsApp or email and we will get back to you.",
  },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
        <ContactIntro />
        <ContactForm />
      </section>
    </div>
  );
}
