'use client';
import HeroSection from '@/components/user/adult-support/HeroSection';
import ServicesSection from '@/components/user/adult-support/ServicesSection';
import ApproachSection from '@/components/user/adult-support/ApproachSection';
// import Counsellors from '@/components/user/experts/ExpertCounsellors';




export default function AdultSupportMain() {
  return (
    <div className="min-h-screen pt-7" style={{ backgroundColor: '#D5EDE5' }}>
      <HeroSection />
      <ServicesSection />
      <ApproachSection />
      {/* <Counsellors /> */}
    </div>
  );
}