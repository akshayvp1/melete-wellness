import type { Metadata } from "next";
import { PAGE_GRADIENT } from "@/lib/constants";
import { cn } from "@/lib/utils";
import ContactForm from "@/components/user/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Melete Mental Health Services",
  description:
    "Get in touch with Melete Wellness. Send your question or support request through WhatsApp or email.",
  keywords: [
    "contact Melete Wellness",
    "mental health support contact",
    "Melete customer care",
  ],
  alternates: {
    canonical: "https://www.meletewellness.com/user/contact",
  },
  openGraph: {
    title: "Contact Us | Melete Wellness",
    description:
      "Send us a message through WhatsApp or email and we will get back to you.",
    url: "https://www.meletewellness.com/user/contact",
    siteName: "Melete Wellness",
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
    <main className={cn(PAGE_GRADIENT, "min-h-screen text-[#12241F]")}>
      <ContactForm />
    </main>
  );
}
