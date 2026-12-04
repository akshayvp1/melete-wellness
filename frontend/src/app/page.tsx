import type { Metadata } from "next";
import { Suspense } from "react";
import { AppFeatures } from "@/components/app-features/app-features";
import { BackgroundCurves } from "@/components/background/background-curves";
import { ConnectionField } from "@/components/background/connection-field";
import { Gallery } from "@/components/gallery/gallery";
import { Footer } from "@/components/layouts/footer";
import { Navbar } from "@/components/layouts/navbar";
import { ConsultationSteps } from "@/components/sections/consultation-steps";
import { ForProfessionals } from "@/components/sections/for-professionals";
import { Hero } from "@/components/sections/hero";
import { OnDemandAndAI } from "@/components/sections/on-demand-and-ai";
import { TrainAndEmpower } from "@/components/sections/train-and-empower";
import WhatsAppButton from "@/components/WhatsAppButton";
import {
  FeaturedCounsellors,
  FeaturedCounsellorsSkeleton,
} from "@/features/counsellors/components/featured-counsellors";
import { PAGE_BACKGROUND } from "@/lib/theme";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: { absolute: "Melete Wellness | Your Mental Health Support Partner" },
  description:
    "Talk to licensed psychologists who speak your language. Audio and video consultations, support groups and personalised therapy plans in the Melete app.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <main className={cn(PAGE_BACKGROUND, "relative text-ink")}>
      <BackgroundCurves />
      <ConnectionField />
      <Navbar />
      <Hero />
      <ConsultationSteps />
      <OnDemandAndAI />
      <ForProfessionals />
      <Suspense fallback={<FeaturedCounsellorsSkeleton />}>
        <FeaturedCounsellors />
      </Suspense>
      <TrainAndEmpower />
      <Gallery />
      <AppFeatures />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
