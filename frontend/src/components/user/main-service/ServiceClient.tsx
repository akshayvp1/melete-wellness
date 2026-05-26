'use client';
import React from 'react';
import HeroSection from '@/components/user/main-service/HeroSection';
import AboutSection from '@/components/user/main-service/AboutSection';
import SpecialtiesSection from '@/components/user/main-service/SpecialtiesSection';
// import OfferingsSection from '@/components/user/service/what-we-offer';
// import  PregnantsOffer  from '@/components/user/pregnants/pregnants-offer';

const MeleteServicesPage: React.FC = () => {
  return (
    <div className="min-h-screen font-sans overflow-x-hidden text-gray-900" style={{ backgroundColor: '#D5EDE5' }}>
      <main className="pt-10 m-0 l-0 pr-0">
        <HeroSection />
        <AboutSection />
        <SpecialtiesSection />
        {/* <PregnantsOffer/> */}
        {/* <OfferingsSection /> */}
      </main>
    </div>
  );
};

export default MeleteServicesPage;