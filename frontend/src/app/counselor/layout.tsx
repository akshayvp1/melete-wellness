'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useSelector } from 'react-redux';
import { RootState } from '@/store/app/store';
import FooterLayout from '@/components/footer/counselorFooter';

export default function CounsellorLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, role } = useSelector((state: RootState) => state.auth);

  const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Only redirect if clearly not authenticated after refresh attempts
//     if (!isAuthenticated || role !== 'counsellor') {
//       router.replace('/counsellor-login');
//     }
//     setLoading(false);
//   }, [isAuthenticated, role, router]);

//   if (loading || !isAuthenticated || role !== 'counsellor') {
//     return <div className="w-full h-screen flex items-center justify-center">Loading...</div>;
//   }

  return <FooterLayout>{children}</FooterLayout>
}