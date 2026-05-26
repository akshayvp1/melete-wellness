




// 'use client';

// import GoogleProviderWrapper from '@/components/GoogleProviderWrapper';
// import CustomToaster from '@/components/CustomToaster';
// import Navbar from '@/components/navbar/Navbar';
// import Footer from '@/components/footer/footer';

// export default function MainLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <GoogleProviderWrapper>
//       <div className="min-h-screen flex flex-col">
//         {/* <Navbar /> */}
//         <main className="flex-grow">{children}</main>
//         <Footer />
//       </div>
//       <CustomToaster />
//     </GoogleProviderWrapper>
//   );
// }


'use client';

import GoogleProviderWrapper from '@/components/GoogleProviderWrapper';
import CustomToaster from '@/components/CustomToaster';
import Navbar from '@/components/navbar/Navbar';
import Footer from '@/components/footer/footer';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <GoogleProviderWrapper>
      <div className="min-h-screen flex flex-col">
        <div className="lg:hidden">
          <Navbar />
        </div>
        <main className="flex-grow">{children}</main>
        <Footer />
      </div>
      <CustomToaster />
    </GoogleProviderWrapper>
  );
}