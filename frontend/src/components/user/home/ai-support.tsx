// import React from 'react';

// interface AISupportSectionProps {
//   imageUrl?: string;
//   heading?: string;
//   // subheading?: string;
//   description?: string;
// }

// const AISupportSection: React.FC<AISupportSectionProps> = ({
//   imageUrl = 'assets/ai-support.png',
//   heading = 'Get Instant Calm with Free Quick AI Support',
//   // subheading = 'Your mental health, we value.',
//   description = 'Experience immediate emotional support through our advanced AI companion. Available 24/7 to listen, understand, and guide you through challenging moments.'
// }) => {
//   const features = [
//     {
//       title: '24/7 Availability',
//       desc: 'Access immediate emotional support anytime, day or night. No appointments or waiting times required.'
//     },
//     {
//       title: 'Private & Confidential',
//       desc: 'All conversations are encrypted and completely confidential. Share freely in a safe, judgment-free space.'
//     },
//     {
//       title: 'Instant Responses',
//       desc: 'Get empathetic guidance the moment you reach out. Our AI understands and responds with care and compassion.'
//     },
//     {
//       title: 'Completely Free',
//       desc: 'Quality mental health support at no cost. No hidden fees, subscriptions, or premium upgrades.'
//     }
//   ];

//   return (
//     <section style={{ backgroundColor: '#D5EDE5' }} className="py-20 px-6">
//       <div className="max-w-7xl mx-auto">
//         {/* Header Section */}
//         <div className="text-center mb-16">
//           {/* <p style={{ color: '#015F4A' }} className="font-semibold text-sm uppercase tracking-wider mb-3">
//             {subheading}
//           </p> */}
//           <h2 className="text-3xl lg:text-4xl font-light mb-6" style={{ color: '#015F4A' }}>
//             Get Instant Calm with <span className="font-bold">Free Quick AI Support</span>
//           </h2>
//           <p style={{ color: '#015F4A' }} className="text-lg max-w-3xl mx-auto leading-relaxed opacity-80">
//             {description}
//           </p>
//         </div>

//         {/* Main Content Grid */}
//         <div className="grid lg:grid-cols-2 gap-16 items-center">
//           {/* Image Section */}
//           <div className="order-2 lg:order-1">
//             <img
//               src={imageUrl}
//               alt="AI Support"
//               className="w-full h-auto object-cover rounded-xl"
//             />
//           </div>

//           {/* Features List */}
//           <div className="order-1 lg:order-2">
//             <div className="space-y-8">
//               {features.map((feature, index) => (
//                 <div key={index} className="flex gap-4">
//                   <div className="flex-shrink-0 mt-1">
//                     <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#015F4A' }}></div>
//                   </div>
//                   <div className="flex-1">
//                     <h3 style={{ color: '#015F4A' }} className="text-xl font-bold mb-2">
//                       {feature.title}
//                     </h3>
//                     <p className="text-gray-800 text-base leading-relaxed">
//                       {feature.desc}
//                     </p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AISupportSection;





import React from 'react';

interface AISupportSectionProps {
  imageUrl?: string;
  heading?: string;
  description?: string;
}

const AISupportSection: React.FC<AISupportSectionProps> = ({
  imageUrl = 'assets/ai-assistant.png',
  heading = 'Get Instant Calm with Free Quick AI Support',
  description = 'Experience immediate emotional support through our advanced AI companion. Available 24/7 to listen, understand, and guide you through challenging moments.'
}) => {
  const features = [
    {
      title: '24/7 Availability',
      desc: 'Access immediate emotional support anytime, day or night. No appointments or waiting times required.'
    },
    {
      title: 'Private & Confidential',
      desc: 'All conversations are encrypted and completely confidential. Share freely in a safe, judgment-free space.'
    },
    {
      title: 'Instant Responses',
      desc: 'Get empathetic guidance the moment you reach out. Our AI understands and responds with care and compassion.'
    },
    {
      title: 'Completely Free',
      desc: 'AI-powered mental health support, completely free.'
    }
  ];

  return (
    <section
      style={{ backgroundColor: '#ffffff' }}
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto">

        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2
            className="text-2xl sm:text-3xl lg:text-4xl font-light mb-0"
            style={{ color: '#015F4A' }}
          >
            Get Instant Calm with{' '}
            <span className="font-bold">Free Quick AI Support</span>
          </h2>

          <p
            style={{ color: '#015F4A' }}
            className="text-base sm:text-lg max-w-3xl mx-auto leading-relaxed opacity-80"
          >
            {description}
          </p>

          {/* Mobile Image */}
          <div className="lg:hidden mt-6 sm:mt-8 -mx-4 sm:mx-0">
            <img
              src={imageUrl}
              alt="AI Support"
              className="w-full h-auto object-cover rounded-xl sm:rounded-2xl"
            />
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">

          {/* Desktop Image */}
          <div className="hidden lg:block order-2 lg:order-1">
            <img
              src={imageUrl}
              alt="AI Support"
              className="w-full h-auto object-cover rounded-xl"
            />
          </div>

          {/* Features */}
          <div className="order-1 lg:order-2">
            <div className="space-y-6 sm:space-y-8">
              {features.map((feature, index) => (
                <div key={index} className="flex gap-3 sm:gap-4">
                  <div className="flex-shrink-0 mt-1.5">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: '#015F4A' }}
                    />
                  </div>
                  <div className="flex-1">
                    <h3
                      style={{ color: '#015F4A' }}
                      className="text-lg sm:text-xl font-bold mb-1.5 sm:mb-2"
                    >
                      {feature.title}
                    </h3>
                    <p className="text-gray-800 text-sm sm:text-base leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AISupportSection;
