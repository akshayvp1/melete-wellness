






// import React from 'react';

// interface ConsultationSectionProps {
//   imagePath?: string;
//   backgroundColor?: string;
// }

// const ConsultationSection: React.FC<ConsultationSectionProps> = ({
//   imagePath = 'assets/melete-consultation.png',
//   backgroundColor = '#D5EDE5',
// }) => {
//   return (
//     <div className="w-full pb-0" style={{ backgroundColor }}>
//       <div className="max-w-8xl mx-auto px-6 lg:px-16">
//         <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
//           {/* Left Side - Image (BIGGER) */}
//           <div className="w-full lg:w-[55%]">
//             <img
//               src={imagePath}
//               alt="Mental health consultation"
//               className="w-full h-auto object-contain rounded-2xl lg:scale-[1.08] xl:scale-[1.12]"
//             />
//           </div>

//           {/* Right Side - Content */}
//           <div className="w-full lg:w-[45%] space-y-8">
//             <h2 className="text-3xl lg:text-4xl font-light mb-6 text-gray-900">
//               Looking for a <span className="font-bold text-[#015F4A]">Consultation?</span>
//             </h2>

//             <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed">
//               Melete connects you with India&apos;s top-rated psychologists for trusted, professional mental health support.
//             </p>

//             <div className="space-y-5">
//               <h3 className="text-2xl font-semibold text-gray-900">How It Works</h3>

//               <div className="space-y-5">
//                 {/* Step 1 */}
//                 <div className="flex items-start gap-4">
//                   <div className="flex-shrink-0 w-9 h-9 bg-teal-600 text-white rounded-full flex items-center justify-center font-semibold text-lg">1</div>
//                   <div>
//                     <p className="text-lg lg:text-xl text-gray-800 mb-3">Download the Melete app</p>
//                     <div className="flex gap-4 flex-wrap">
//                       <a
//                         href="https://apps.apple.com/pk/app/melete-find-your-psychologist/id6747531288"
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="inline-flex items-center gap-2 px-5 py-3 bg-black text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition"
//                       >
//                         App Store
//                       </a>
//                       <a
//                         href="https://play.google.com/store/apps/details?id=com.melete"
//                         target="_blank"
//                         rel="noopener noreferrer"
//                         className="inline-flex items-center gap-2 px-5 py-3 bg-black text-white rounded-xl text-sm font-medium hover:bg-gray-800 transition"
//                       >
//                         Play Store
//                       </a>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Step 2 */}
//                 <div className="flex items-start gap-4">
//                   <div className="flex-shrink-0 w-9 h-9 bg-teal-600 text-white rounded-full flex items-center justify-center font-semibold text-lg">2</div>
//                   <p className="text-lg lg:text-xl text-gray-800 pt-1">Choose your preferred psychologist</p>
//                 </div>

//                 {/* Step 3 */}
//                 <div className="flex items-start gap-4">
//                   <div className="flex-shrink-0 w-9 h-9 bg-teal-600 text-white rounded-full flex items-center justify-center font-semibold text-lg">3</div>
//                   <p className="text-lg lg:text-xl text-gray-800 pt-1">Book a video or audio consultation</p>
//                 </div>
//               </div>
//             </div>

//             {/* Highlight Card */}
//             <div className="bg-white p-7 rounded-xl shadow-sm border-l-4 border-teal-600">
//               <p className="text-lg font-semibold text-gray-900 mb-2">On-Demand Consultation</p>
//               <p className="text-gray-600 text-base leading-relaxed">
//                 Get immediate support when you need it most, with flexible scheduling and trusted professionals.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ConsultationSection;




import React from 'react';

interface ConsultationSectionProps {
  imagePath?: string;
  backgroundColor?: string;
}

const ConsultationSection: React.FC<ConsultationSectionProps> = ({
  imagePath = 'assets/melete-consultation.png',
  backgroundColor = '#ffffff',
}) => {
  return (
    <div className="w-full py-12 sm:py-16 lg:py-20" style={{ backgroundColor }}>
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Image Section */}
          <div className="order-2 lg:order-1">
            <img
              src={imagePath}
              alt="Mental health consultation"
              className="w-full h-auto"
              style={{ mixBlendMode: 'multiply' }}
            />
          </div>

          {/* Content Section */}
          <div className="order-1 lg:order-2 space-y-6">
            
            {/* Header */}
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-light text-gray-900 leading-tight">
                Looking for a{' '}
                <span className="font-semibold text-[#015F4A]">Consultation?</span>
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                Melete connects you with India's top-rated psychologists for trusted, professional mental health support.
              </p>
            </div>

            {/* Steps */}
            <div className="space-y-5 pt-2">
              <h3 className="text-xl font-semibold text-gray-900">How It Works</h3>
              
              <div className="space-y-4">
                {/* Step 1 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#015F4A] text-white flex items-center justify-center text-base font-semibold">
                    1
                  </div>
                  <div className="pt-1 space-y-3">
                    <p className="text-base text-gray-900 font-medium">
                      Download the Melete app
                    </p>
                    <div className="flex gap-3">
                      <a
                        href="https://apps.apple.com/pk/app/melete-find-your-psychologist/id6747531288"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
                      >
                        App Store
                      </a>
                      <a
                        href="https://play.google.com/store/apps/details?id=com.melete"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
                      >
                        Play Store
                      </a>
                    </div>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#015F4A] text-white flex items-center justify-center text-base font-semibold">
                    2
                  </div>
                  <p className="text-base text-gray-900 font-medium pt-2">
                    Choose your preferred psychologist
                  </p>
                </div>

                {/* Step 3 */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#015F4A] text-white flex items-center justify-center text-base font-semibold">
                    3
                  </div>
                  <p className="text-base text-gray-900 font-medium pt-2">
                    Book a video or audio consultation
                  </p>
                </div>
              </div>
            </div>

            {/* Highlight Card */}
            <div className="bg-white rounded-lg p-5 border-l-4 border-[#015F4A]">
              <h4 className="text-base font-semibold text-gray-900 mb-2">
                On-Demand Consultation
              </h4>
              <p className="text-gray-700 text-sm leading-relaxed">
                Get immediate support when you need it most, with flexible scheduling and trusted professionals.
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

export default ConsultationSection;