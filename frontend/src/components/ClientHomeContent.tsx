// // src/app/ClientHomeContent.tsx
// 'use client';

// import React from 'react';
// // import Improve from '@/components/user/melete-provide/SupportGroups';
// // import TherapyImprovementsSection from '@/components/user/improve-with-us/TherapyImprovementsSection';
// // import Experts from '@/components/user/experts/ExpertCounsellors';
// // import WhatWeOffer from '@/components/user/service/what-we-offer';
// // import SessionPlans from '@/components/user/service/session-plans';
// // import SupportSubscription from '@/components/user/support-subscription/MentalHealthCTA';
// import WhatsAppButton from '@/components/WhatsAppButton';
// import Performance from '@/components/user/performance/performance';
// // import  PregnantsOffer  from '@/components/user/pregnants/pregnants-offer';
// import HomeScreen from '@/components/user/home/main-screen';
// import Homecard from '@/components/user/home/downloadp-card';
// import Banner from '@/components/user/home/community';
// import Mobile from '@/components/user/home/mobile';
// import MeleteConsultation from '@/components/user/home/melete-consultation';
// import AiSupport from '@/components/user/home/ai-support';
// export default function ClientHomeContent() {
//   return (
//     <div className="min-h-screen bg-gradient-to-b from-[#F9F9F9] to-white font-sans overflow-x-hidden text-gray-900">
//       <main className="pt-0" role="main">
//         <HomeScreen />
//            <MeleteConsultation />
//         {/* <Mobile /> */}
//         <Banner />
     
//         <AiSupport/>
        
//         {/* <TherapyImprovementsSection /> */}
//         {/* <Performance /> */}
       
//         {/* <Experts /> */}
//         {/* <PregnantsOffer/> */}
//         {/* <WhatWeOffer /> */}
//         {/* <SessionPlans /> */}
        
//         {/* <SupportSubscription /> */}
//       </main>
//       <Homecard />
//       <WhatsAppButton />
//     </div>
//   );
// }






// src/app/ClientHomeContent.tsx
'use client';

import React from 'react';
// import Improve from '@/components/user/melete-provide/SupportGroups';
// import TherapyImprovementsSection from '@/components/user/improve-with-us/TherapyImprovementsSection';
// import Experts from '@/components/user/experts/ExpertCounsellors';
// import WhatWeOffer from '@/components/user/service/what-we-offer';
// import SessionPlans from '@/components/user/service/session-plans';
// import SupportSubscription from '@/components/user/support-subscription/MentalHealthCTA';
import WhatsAppButton from '@/components/WhatsAppButton';
import Performance from '@/components/user/performance/performance';
// import  PregnantsOffer  from '@/components/user/pregnants/pregnants-offer';
import HomeScreen from '@/components/user/home/main-screen';
import Homecard from '@/components/user/home/downloadp-card';
import Banner from '@/components/user/home/community';
import Mobile from '@/components/user/home/mobile';
import MeleteConsultation from '@/components/user/home/melete-consultation';
import AiSupport from '@/components/user/home/ai-support';
export default function ClientHomeContent() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F9F9F9] to-white font-sans overflow-x-hidden text-gray-900">
      <main className="pt-0 lg:pt-0 pt-20" role="main">
        <HomeScreen />
           <MeleteConsultation />
        {/* <Mobile /> */}
        <Banner />
     
        <AiSupport/>
        
        {/* <TherapyImprovementsSection /> */}
        {/* <Performance /> */}
       
        {/* <Experts /> */}
        {/* <PregnantsOffer/> */}
        {/* <WhatWeOffer /> */}
        {/* <SessionPlans /> */}
        
        {/* <SupportSubscription /> */}
      </main>
      <Homecard />
      <WhatsAppButton />
    </div>
  );
}