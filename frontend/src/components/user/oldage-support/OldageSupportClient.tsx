// src/app/user/oldage-support/page.tsx
'use client';
import React from 'react';
import {HeroSection} from '@/components/user/oldage-support/HeroSection';
import {ServicesSection} from '@/components/user/oldage-support/ServiceSection';
import {ApproachSection} from '@/components/user/oldage-support/ApproachSection';
// import Counsellors from '@/components/user/experts/ExpertCounsellors';


const OldAgeSupportPage: React.FC = () => {
  return (
    <>
      
      <div className="min-h-screen pt-7" style={{ backgroundColor: '#D5EDE5' }}>
        <HeroSection />
        <ServicesSection />
        <ApproachSection />
        {/* <Counsellors /> */}
      </div>
    </>
  );
};

export default OldAgeSupportPage;