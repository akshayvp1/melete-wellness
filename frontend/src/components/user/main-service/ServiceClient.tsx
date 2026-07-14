'use client';

import React from 'react';
import HeroSection from '@/components/user/main-service/HeroSection';
import AboutSection from '@/components/user/main-service/AboutSection';
import SpecialtiesSection from '@/components/user/main-service/SpecialtiesSection';
import OfferingsSection from '@/components/user/service/what-we-offer';

const MeleteServicesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-t from-[#17705A] via-[#4AB88F] to-white">
      <main className="pt-10">
        <HeroSection />
        <AboutSection />
        <SpecialtiesSection />
        <OfferingsSection />
      </main>
    </div>
  );
};

export default MeleteServicesPage;