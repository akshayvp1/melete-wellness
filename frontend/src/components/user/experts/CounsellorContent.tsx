"use client"
import React, { useState } from 'react';
import LoadingState from '@/components/loading/LoadingSpinner';
import ErrorState from '@/components/user/experts/ErrorState';
import EmptyState from '@/components/user/experts/EmptyState';
import CounsellorGrid from '@/components/user/experts/CounsellorGrid';
import { Consultant } from '@/types/types';

interface CounsellorContentProps {
  consultants: Consultant[];
  loading: boolean;
  error: string | null;
}

const CounsellorContent: React.FC<CounsellorContentProps> = ({
  consultants,
  loading,
  error
}) => {
  const itemsPerPage = 9;
  const [visibleCount, setVisibleCount] = useState(itemsPerPage);

  const visibleConsultants = consultants.slice(0, visibleCount);
  const hasMore = visibleCount < consultants.length;

  const handleShowMore = () => {
    setVisibleCount(prev => Math.min(prev + itemsPerPage, consultants.length));
  };

  if (loading) return <LoadingState />;
  if (error) return <ErrorState error={error} />;
  if (consultants.length === 0) return <EmptyState />;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <CounsellorGrid consultants={visibleConsultants} />
      </div>

      {hasMore && (
        <div className="flex justify-center">
          <button
            onClick={handleShowMore}
            className="px-6 py-3 text-white font-medium rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2"
            style={{ backgroundColor: '#015F4A' }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#014539'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#015F4A'}
            onFocus={(e) => e.currentTarget.style.boxShadow = '0 0 0 2px rgba(1, 95, 74, 0.5)'}
            onBlur={(e) => e.currentTarget.style.boxShadow = 'none'}
          >
            VIEW MORE EXPERTS
          </button>
        </div>
      )}
    </div>
  );
};

export default CounsellorContent;