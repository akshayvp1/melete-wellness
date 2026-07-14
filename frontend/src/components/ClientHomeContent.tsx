"use client";

import { cn } from "@/lib/utils";
import { PAGE_GRADIENT } from "@/lib/constants";
import { AuroraFlow } from "@/components/background/aurora-flow";
import { BackgroundCurves } from "@/components/background/background-curves";
import { ConnectionField } from "@/components/background/connection-field";
import { Navbar } from "@/components/layouts/navbar";
import { Footer } from "@/components/layouts/footer";
import { Hero } from "@/components/sections/hero";
import { ConsultationSteps } from "@/components/sections/consultation-steps";
import { OnDemandAndAI } from "@/components/sections/on-demand-and-ai";
import { ForProfessionals } from "@/components/sections/for-professionals";
import { TrainAndEmpower } from "@/components/sections/train-and-empower";
import { Gallery } from "@/components/gallery/gallery";
// import { Collaborators } from "@/components/sections/collaborators";
import { AppFeatures } from "@/components/app-features/app-features";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <main className={cn(PAGE_GRADIENT, "relative text-[#12241F]")}>
      <AuroraFlow />
      <BackgroundCurves />
      <ConnectionField />
      <Navbar />
      <Hero />
      <ConsultationSteps />
      <OnDemandAndAI />
      <ForProfessionals />
      <TrainAndEmpower />
      <Gallery />
      {/* <Collaborators /> */}
      <AppFeatures />
      <Footer />

      {/* Floating WhatsApp contact button, shown on every section of the page */}
      <WhatsAppButton />
    </main>
  );
}