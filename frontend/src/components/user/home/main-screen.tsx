// import React from "react";
// import { Check } from "lucide-react";

// interface FeatureItem {
//   text: string;
// }

// interface MentalHealthHeroProps {
//   videoPath?: string;
//   appStoreUrl?: string;
//   playStoreUrl?: string;
// }

// const MentalHealthHero: React.FC<MentalHealthHeroProps> = ({
//   videoPath = "assets/video1.mp4",
//   appStoreUrl = "https://apps.apple.com/in/app/melete-find-your-psychologist/id6747531288",
//   playStoreUrl = "https://play.google.com/store/apps/details?id=com.melete",
// }) => {
//   const features: FeatureItem[] = [
//     { text: "Take Control of Your Mental Well-Being" },
//     { text: "Caring, licensed professionals" },
//     { text: "For children, parents, adults and seniors" },
//   ];

//   return (
//     <section
//       className="relative w-full overflow-visible"
//       style={{ isolation: "isolate" }}
//     >
//       {/* Background */}
//       <div
//         className="absolute inset-0 z-0"
//         style={{ backgroundColor: "#D5EDE5" }}
//       />

//       {/* HERO CONTENT */}
//       <div className="relative z-20 max-w-7xl mx-auto px-6 pt-32 pb-32 min-h-screen">
//         <div className="grid lg:grid-cols-2 gap-16 items-start">
//           {/* Left */}
//           <div className="space-y-8">
//             <h1 className="text-4xl lg:text-5xl font-bold text-black leading-tight">
//               India's Leading{" "}
//               <span className="text-[#015F4A]">Psychologist Network</span>
//             </h1>

//             <div className="space-y-3">
//               {features.map((feature, index) => (
//                 <div key={index} className="flex items-center gap-3">
//                   <div className="w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center">
//                     <Check className="w-4 h-4 text-white" />
//                   </div>
//                   <span className="text-black text-lg font-medium">
//                     {feature.text}
//                   </span>
//                 </div>
//               ))}
//             </div>

//             <div className="flex flex-col sm:flex-row gap-4 pt-4">
//               <a
//                 href={appStoreUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="px-6 py-3 bg-white text-black rounded-lg font-semibold hover:bg-gray-100 transition"
//               >
//                 Download Our App
//               </a>
//               <a
//                 href={playStoreUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="px-6 py-3 bg-emerald-500 text-white rounded-lg font-semibold hover:bg-emerald-600 transition"
//               >
//                 GET IT ON Google Play
//               </a>
//             </div>
//           </div>

//           {/* RIGHT VIDEO */}
//           <div className="relative z-30 flex justify-center lg:justify-end">
//             <video
//               autoPlay
//               loop
//               muted
//               playsInline
//               controls={false}
//               disablePictureInPicture
//               controlsList="nodownload nofullscreen noremoteplayback"
//               className="w-full max-w-[700px] scale-[1.62] translate-y-16"
//               style={{
//                 background: "transparent",
//                 border: "none",
//                 outline: "none",
//                 boxShadow: "none",
//                 mixBlendMode: "multiply",
//               }}
//             >
//               <source src={videoPath} type="video/mp4" />
//             </video>
//           </div>
//         </div>
//       </div>

//       {/* Divider */}
//       <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
//         <svg
//           viewBox="0 0 1200 24"
//           preserveAspectRatio="none"
//           className="w-full h-6"
//         >
//           <path
//             d="M0,12 Q150,6 300,12 T600,12 T900,12 T1200,12"
//             stroke="#C5E4DA"
//             strokeWidth="1"
//             fill="none"
//           />
//         </svg>
//       </div>
//     </section>
//   );
// };

// export default MentalHealthHero;





// import React from "react";
// import { Check } from "lucide-react";

// interface FeatureItem {
//   text: string;
// }

// interface MentalHealthHeroProps {
//   videoPath?: string;
//   appStoreUrl?: string;
//   playStoreUrl?: string;
// }

// const MentalHealthHero: React.FC<MentalHealthHeroProps> = ({
//   videoPath = "assets/video1.mp4",
//   appStoreUrl = "https://apps.apple.com/in/app/melete-find-your-psychologist/id6747531288",
//   playStoreUrl = "https://play.google.com/store/apps/details?id=com.melete",
// }) => {
//   const features: FeatureItem[] = [
//     { text: "Take Control of Your Mental Well-Being" },
//     { text: "Caring, licensed professionals" },
//     { text: "For children, parents, adults and seniors" },
//   ];

//   return (
//     <section className="relative w-full overflow-hidden" style={{ isolation: "isolate" }}>
//       {/* Background */}
//       <div className="absolute inset-0 z-0" style={{ backgroundColor: "#D5EDE5" }} />

//       {/* HERO CONTENT */}
//       <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 lg:pt-32 pb-24 sm:pb-28 lg:pb-32 min-h-screen">
//         <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center lg:items-start">

//           {/* Left Content */}
//           <div className="relative z-40 space-y-5 sm:space-y-8 order-2 lg:order-1">
//             <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-black leading-tight">
//               India&apos;s Leading{" "}
//               <span className="text-[#015F4A]">Psychologist Network</span>
//             </h1>

//             {/* Features */}
//             <div className="space-y-2 sm:space-y-3">
//               {features.map((feature, index) => (
//                 <div
//                   key={index}
//                   className="flex items-start sm:items-center gap-2 sm:gap-3"
//                 >
//                   <div className="w-4 h-4 sm:w-6 sm:h-6 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-0">
//                     <Check className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-white" />
//                   </div>
//                   <span className="text-black text-xs sm:text-base lg:text-lg font-medium leading-snug">
//                     {feature.text}
//                   </span>
//                 </div>
//               ))}
//             </div>

//             {/* Inline Small Store Buttons */}
//             <div className="flex items-center gap-2 pt-2 sm:pt-3">
//               <a
//                 href={appStoreUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-flex items-center justify-center
//                            px-3 py-1.5 sm:px-4 sm:py-2
//                            bg-white text-black rounded-md
//                            text-[11px] sm:text-sm font-semibold
//                            hover:bg-gray-100 transition shadow-sm"
//               >
//                 App Store
//               </a>

//               <a
//                 href={playStoreUrl}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="inline-flex items-center justify-center
//                            px-3 py-1.5 sm:px-4 sm:py-2
//                            bg-emerald-500 text-white rounded-md
//                            text-[11px] sm:text-sm font-semibold
//                            hover:bg-emerald-600 transition shadow-sm"
//               >
//                 Play Store
//               </a>
//             </div>
//           </div>

//           {/* Right Video */}
//           <div className="relative order-1 lg:order-2">
//             {/* Mobile Background Video */}
//             <div className="lg:hidden absolute inset-0 -top-32 -bottom-32 z-10 flex items-center justify-center overflow-hidden">
//               <video
//                 autoPlay
//                 loop
//                 muted
//                 playsInline
//                 className="w-full min-h-full object-cover scale-110 opacity-40"
//                 style={{ mixBlendMode: "multiply" }}
//               >
//                 <source src={videoPath} type="video/mp4" />
//               </video>
//             </div>

//             {/* Desktop Video */}
//             <div className="hidden lg:flex relative z-30 justify-center lg:justify-end">
//               <video
//                 autoPlay
//                 loop
//                 muted
//                 playsInline
//                 className="w-full max-w-[700px] scale-[1.62] translate-y-16"
//                 style={{ mixBlendMode: "multiply" }}
//               >
//                 <source src={videoPath} type="video/mp4" />
//               </video>
//             </div>
//           </div>

//         </div>
//       </div>

//       {/* Bottom Divider */}
//       <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
//         <svg viewBox="0 0 1200 24" preserveAspectRatio="none" className="w-full h-4 sm:h-6">
//           <path
//             d="M0,12 Q150,6 300,12 T600,12 T900,12 T1200,12"
//             stroke="#C5E4DA"
//             strokeWidth="1"
//             fill="none"
//           />
//         </svg>
//       </div>
//     </section>
//   );
// };

// export default MentalHealthHero;





import React from "react";
import { Check } from "lucide-react";

interface FeatureItem {
  text: string;
}

interface MentalHealthHeroProps {
  videoPath?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
}

const MentalHealthHero: React.FC<MentalHealthHeroProps> = ({
  videoPath = "https://res.cloudinary.com/dedrcfbxf/video/upload/v1770748774/video1_btvjkc.mp4",
  appStoreUrl = "https://apps.apple.com/in/app/melete-find-your-psychologist/id6747531288",
  playStoreUrl = "https://play.google.com/store/apps/details?id=com.melete",
}) => {
  const features: FeatureItem[] = [
    { text: "Take Control of Your Mental Well-Being" },
    { text: "Caring, licensed professionals" },
    { text: "For children, parents, adults and seniors" },
  ];

  return (
    <section className="relative w-full overflow-hidden" style={{ isolation: "isolate" }}>
      {/* Background */}
      <div className="absolute inset-0 z-0" style={{ backgroundColor: "#ffffff" }} />

      {/* HERO CONTENT */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 lg:pt-32 pb-12 sm:pb-16 lg:pb-32">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center lg:items-start">

          {/* Left Content - Shows First on Mobile */}
          <div className="relative z-40 space-y-5 sm:space-y-6 lg:space-y-8 order-1 lg:order-1">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-black leading-tight">
              India&apos;s Leading{" "}
              <span className="text-[#015F4A]">Psychologist Network</span>
            </h1>

            {/* Features */}
            <div className="space-y-3 sm:space-y-3">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start sm:items-center gap-2 sm:gap-3"
                >
                  <div className="w-5 h-5 sm:w-6 sm:h-6 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 sm:mt-0">
                    <Check className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                  </div>
                  <span className="text-black text-sm sm:text-base lg:text-lg font-medium leading-snug">
                    {feature.text}
                  </span>
                </div>
              ))}
            </div>

            {/* Store Buttons */}
            <div className="flex items-center gap-3 pt-2 sm:pt-3">
              <a
                href={appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center
                           px-4 py-2 sm:px-4 sm:py-2
                           bg-white text-black rounded-lg
                           text-xs sm:text-sm font-semibold
                           hover:bg-gray-100 transition-colors shadow-sm
                           border border-gray-200"
              >
                App Store
              </a>

              <a
                href={playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center
                           px-4 py-2 sm:px-4 sm:py-2
                           bg-emerald-500 text-white rounded-lg
                           text-xs sm:text-sm font-semibold
                           hover:bg-emerald-600 transition-colors shadow-sm"
              >
                Play Store
              </a>
            </div>
          </div>

          {/* Video Section - Shows Second on Mobile, Right Side on Desktop */}
          <div className="relative order-2 lg:order-2">
            {/* Mobile Video - Below Text */}
            <div className="lg:hidden relative z-30 flex justify-center items-center py-6 overflow-hidden">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full max-w-[350px] sm:max-w-[450px] scale-125"
                style={{ mixBlendMode: "multiply" }}
              >
                <source src={videoPath} type="video/mp4" />
              </video>
            </div>

            {/* Desktop Video - Right Side */}
            {/* <div className="hidden lg:flex relative z-30 justify-center lg:justify-end">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full max-w-[700px] scale-[1.62] translate-y-16"
                style={{ mixBlendMode: "multiply" }}
              >
                <source src={videoPath} type="video/mp4" />
              </video>
            </div> */}
          </div>

        </div>
      </div>

      {/* Bottom Divider */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none">
        <svg viewBox="0 0 1200 24" preserveAspectRatio="none" className="w-full h-4 sm:h-6">
          <path
            d="M0,12 Q150,6 300,12 T600,12 T900,12 T1200,12"
            stroke="#C5E4DA"
            strokeWidth="1"
            fill="none"
          />
        </svg>
      </div>
    </section>
  );
};

export default MentalHealthHero;



