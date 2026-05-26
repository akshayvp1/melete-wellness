'use client';

import React from 'react';
import { useCounsellors } from '@/components/hooks/useCounsellors';
import HeroSection from '@/components/user/experts/HeroSection';
import CounsellorContent from '@/components/user/experts/CounsellorContent';

const ExpertCounsellorsPage: React.FC = () => {
  const { consultants, loading, error, totalCount } = useCounsellors();

  return (
    <>
      <div className="min-h-screen bg-gray-50 pt-10">
        <HeroSection totalCount={totalCount} />
        <CounsellorContent 
          consultants={consultants}
          loading={loading}
          error={error}
        />
      </div>
    </>
  );
};

export default ExpertCounsellorsPage;