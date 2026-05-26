// src/app/about/AboutClient.tsx
'use client';

import React from 'react';
import HeroSection from '@/components/user/about/HeroSection';
import MissionVisionSection from '@/components/user/main-service/AboutSection';
import WhyChooseSection from '@/components/user/about/WhyChooseSection';
// import SpecialtiesSection from '@/components/user/about/SpecialtiesSection';
import HelpSection from '@/components/user/about/HelpSection';
import AppDownloadSection from '@/components/user/about/AppDownloadSection';
import StartupLogosSection from '@/components/user/certificate/startup';
import OurTeam from '@/components/user/about/OurTeam';
import FoundersNote from '@/components/company/founder-note';

export default function AboutClient() {
  return (
    <main className="min-h-screen pt-7" style={{ backgroundColor: '#ffffff' }}>
      <HeroSection />
      <MissionVisionSection />
      <FoundersNote/>
      <WhyChooseSection />
      {/* <SpecialtiesSection /> */}
      <HelpSection />
      <AppDownloadSection />
      
      <OurTeam/>
      <StartupLogosSection />
    </main>
  );
}