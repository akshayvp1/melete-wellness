'use client';

import CustomToaster from '@/components/CustomToaster';
import { Navbar } from '@/components/layouts/navbar';
import { Footer } from '@/components/layouts/footer';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1 bg-transparent">
          {children}
        </main>

        <Footer />
      </div>

      <CustomToaster />
    </>
  );
}