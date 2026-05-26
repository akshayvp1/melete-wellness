// import React from 'react';

// interface BannerProps {
//   bannerImagePath?: string;
//   title?: string;
//   subtitle?: string;
// }

// const Banner: React.FC<BannerProps> = ({
//   bannerImagePath = 'assets/community.png',
//   title = 'Choose the best psychologists,',
//   subtitle = 'not platforms.'
// }) => {
//   return (
//     <div
//       className="relative w-full h-72 lg:h-96 overflow-hidden"
//       style={{ backgroundColor: '#D5EDE5' }}
//     >
//       <div className="relative z-10 h-full flex items-center px-4 lg:px-8 max-w-7xl mx-auto">

//         {/* Image */}
//         <div className="flex-shrink-0 -ml-8 lg:-ml-14">
//           <img
//             src={bannerImagePath}
//             alt="Banner"
//             className="w-[480px] h-[480px] lg:w-[760px] lg:h-[760px] object-contain"
//           />
//         </div>

//         {/* Text */}
//         <div className="flex-1 pl-2 lg:pl-4 text-left">
//   <h2 className="text-[26px] lg:text-[42px] font-bold leading-tight whitespace-nowrap text-gray-800">
//     {title}
//   </h2>
//   <h2 className="text-[26px] lg:text-[42px] font-bold mt-1 text-emerald-600">
//     {subtitle}
//   </h2>
// </div>

//       </div>
//       {/* <div className="absolute bottom-0 left-0 right-0 z-5">
//         <svg
//           viewBox="0 0 1200 20"
//           preserveAspectRatio="none"
//           className="w-full h-4"
//         >
//           <path
//             d="M0,10 Q150,5 300,10 T600,10 T900,10 T1200,10"
//             stroke="#C5E4DA"
//             strokeWidth="1"
//             fill="none"
//           />
//         </svg>
//       </div> */}
//     </div>
//   );
// };

// export default Banner;

// import React from 'react';

// interface BannerProps {
//   bannerImagePath?: string;
//   title?: string;
//   subtitle?: string;
// }

// const Banner: React.FC<BannerProps> = ({
//   bannerImagePath = 'assets/community.png',
//   title = 'Choose the best psychologists,',
//   subtitle = 'not platforms.'
// }) => {
//   return (
//     <div
//       className="relative w-full h-72 lg:h-96 overflow-hidden"
//       style={{ backgroundColor: '#D5EDE5' }}
//     >
//       <div className="relative z-10 h-full flex items-center px-4 lg:px-8 max-w-7xl mx-auto">

//         {/* Image */}
//         <div className="flex-shrink-0 -ml-8 lg:-ml-14">
//           <img
//             src={bannerImagePath}
//             alt="Banner"
//             className="w-[480px] h-[480px] lg:w-[760px] lg:h-[760px] object-contain"
//           />
//         </div>

//         {/* Text */}
//         <div className="flex-1 pl-2 lg:pl-4 text-left">
//   <h2 className="text-[26px] lg:text-[42px] font-bold leading-tight whitespace-nowrap text-gray-800">
//     {title}
//   </h2>
//   <h2 className="text-[26px] lg:text-[42px] font-bold mt-1 text-emerald-600">
//     {subtitle}
//   </h2>
// </div>

//       </div>
//       {/* <div className="absolute bottom-0 left-0 right-0 z-5">
//         <svg
//           viewBox="0 0 1200 20"
//           preserveAspectRatio="none"
//           className="w-full h-4"
//         >
//           <path
//             d="M0,10 Q150,5 300,10 T600,10 T900,10 T1200,10"
//             stroke="#C5E4DA"
//             strokeWidth="1"
//             fill="none"
//           />
//         </svg>
//       </div> */}
//     </div>
//   );
// };

// export default Banner;




import React from "react";

interface JoinNetworkProps {
  imageUrl?: string;
  joinUrl?: string;
}

const JoinPsychologistNetwork: React.FC<JoinNetworkProps> = ({
  imageUrl = "assets/community.png",
  joinUrl = "https://play.google.com/store/apps/details?id=com.melete.expert",
}) => {
  return (
    <div className="relative py-16 sm:py-20 lg:py-24 overflow-hidden" style={{ backgroundColor: "#ffffff" }}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Heading */}
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light mb-10 lg:mb-14 text-gray-900 text-center leading-tight">
          Join India's Leading{" "}
          <span className="font-semibold text-[#015F4A]">Psychologist Network</span>
        </h2>

        {/* Layout */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          
          {/* Image - Larger */}
          <div className="order-2 lg:order-1">
            <img
              src={imageUrl}
              alt="Melete Psychologist Network"
              className="w-full h-auto transform scale-110 lg:scale-125"
              style={{ mixBlendMode: 'multiply' }}
            />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2 space-y-7">
            
            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
              Melete empowers licensed psychologists to provide high-quality mental health care across India, on their own terms.
            </p>

            <ul className="space-y-4 text-base sm:text-lg text-gray-800">
              <li className="flex items-start gap-3">
                <span className="text-[#015F4A] text-xl mt-0.5 font-bold">•</span>
                <span>Seamless onboarding through the <strong>Melete Expert Application</strong></span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#015F4A] text-xl mt-0.5 font-bold">•</span>
                <span>Flexible working hours tailored to your availability</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#015F4A] text-xl mt-0.5 font-bold">•</span>
                <span>Access clients and expand your practice across India</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#015F4A] text-xl mt-0.5 font-bold">•</span>
                <span>Fully remote, secure, and confidential work environment</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#015F4A] text-xl mt-0.5 font-bold">•</span>
                <span>Connect with and grow within a nationwide psychologist community</span>
              </li>
            </ul>

            <div className="pt-3">
              <a
                href={joinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-7 py-3 bg-[#015F4A] text-white rounded-lg text-base font-medium hover:bg-[#014a3a] transition-colors shadow-sm"
              >
                Join Network
              </a>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default JoinPsychologistNetwork;