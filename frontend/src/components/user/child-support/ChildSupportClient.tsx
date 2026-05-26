'use client';
import React from 'react';
import HeroSection from '@/components/user/child-support/HeroSection';
import ServicesSection from '@/components/user/child-support/ServicesSection';
import ApproachSection from '@/components/user/child-support/ApproachSection';
// import Counsellors from '@/components/user/experts/ExpertCounsellors';


const ChildSupportPage: React.FC = () => {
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

export default ChildSupportPage;