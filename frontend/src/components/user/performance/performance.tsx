

// "use client";
// import React, { useState, useEffect } from 'react';

// const ProfessionalReviewsCard = () => {
//   const [offset, setOffset] = useState(0);

//   const reviews = [
//     {
//       rating: 5,
//       date: "2 weeks ago",
//       text: "Excellent session. He spend almost 2 hrs . Patiently listened my problems. Analysed my history and Pedigree. I couldn't continue treatment due to several reasons but still single session gave me solutions to most of the problems. Therapy was very cheap compared to other centres costs only 499."
//     },
//     {
//       rating: 5,
//       date: "1 month ago",
//       text: "I have had a very wonderful sessions. The consultant will fully listen to our problems and always try to help us. They will help us how to handle the issues and are very friendly and professional. I get a positive feeling or a positive outcome from the sessions. Thank you melete wellness.."
//     },
//     {
//       rating: 5,
//       date: "3 weeks ago",
//       text: "Unexpectedly went, returned with a positive energy ❤️,Peaceful atmosphere,Keen listening and understanding,Proper analysis and guidance,Satisfied 😊"
//     },
//     {
//       rating: 5,
//       date: "1 week ago",
//       text: "I have taken a online consultation... It was very very excellent session, counsellor was very friendly. I'm so satisfied with their service."
//     },
//     {
//       rating: 5,
//       date: "2 months ago",
//       text: "It was great to consult with melete psychologist.. therapies were friendly and so nice.. thank you"
//     }
//   ];

//   // Triple the array for seamless infinite scroll
//   const infiniteReviews = [...reviews, ...reviews, ...reviews];

//   useEffect(() => {
//     const cardWidth = 368; // 340px width + 28px gap (wider cards)
//     const totalWidth = reviews.length * cardWidth;

//     const scrollInterval = setInterval(() => {
//       setOffset((prevOffset) => {
//         const newOffset = prevOffset + 1;
        
//         if (newOffset >= totalWidth) {
//           return 0;
//         }
//         return newOffset;
//       });
//     }, 20);

//     return () => clearInterval(scrollInterval);
//   }, [reviews.length]);

//   const StarRating = ({ rating }: { rating: number }) => (
//     <div className="flex gap-1">
//       {[...Array(rating)].map((_, i) => (
//         <svg
//           key={i}
//           className="w-4 h-4 md:w-5 md:h-5 text-yellow-400"
//           fill="currentColor"
//           viewBox="0 0 20 20"
//         >
//           <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//         </svg>
//       ))}
//     </div>
//   );

//   return (
//     <div className="w-full">
//       <div className="w-full">
//         <div className="bg-white shadow-xl overflow-hidden py-4 px-3 md:px-6">
//           <div className="text-center mb-4 md:mb-6">
//             <h2 className="text-xl md:text-3xl font-bold text-[#015F4A] mb-3 md:mb-6">
//               Voice of Trust
//             </h2>
            
//             {/* Stats */}
//             <div className="flex flex-row items-center justify-center gap-4 md:gap-12 mb-2">
//               <div className="flex flex-col items-center">
//                 <div className="flex items-center gap-1 md:gap-2 mb-1">
//                   <svg className="w-4 h-4 md:w-7 md:h-7 text-[#015F4A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
//                   </svg>
//                   <span className="font-bold text-[#015F4A] text-base md:text-3xl">250+</span>
//                 </div>
//                 <span className="text-[10px] md:text-base text-gray-600 font-medium leading-tight">Professional Counselors</span>
//               </div>
              
//               <div className="w-px h-10 md:h-16 bg-gray-300"></div>
              
//               <div className="flex flex-col items-center">
//                 <div className="flex items-center gap-1 md:gap-2 mb-1">
//                   <svg className="w-4 h-4 md:w-7 md:h-7 text-[#015F4A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
//                   </svg>
//                   <span className="font-bold text-[#015F4A] text-base md:text-3xl">50,000+</span>
//                 </div>
//                 <span className="text-[10px] md:text-base text-gray-600 font-medium leading-tight">Hours of Consultation</span>
//               </div>
//             </div>
//           </div>

//           {/* Scrolling Reviews Container */}
//           <div className="relative overflow-hidden rounded-xl bg-gray-50 p-2 md:p-3">
//             <div 
//               className="flex gap-3 md:gap-4"
//               style={{
//                 transform: `translateX(-${offset}px)`,
//                 transition: 'none',
//               }}
//             >
//               {infiniteReviews.map((review, index) => (
//                 <div
//                   key={index}
//                   className="flex-shrink-0 w-[340px] md:w-[420px] bg-white rounded-lg shadow-md p-4 border-2 border-[#015F4A]/10 hover:border-[#015F4A] transition-all duration-300"
//                 >
//                   {/* Review Header */}
//                   <div className="flex items-start gap-3 mb-3">
//                     <div className="w-10 h-10 rounded-full bg-[#015F4A] flex items-center justify-center text-white flex-shrink-0">
//                       <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
//                         <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
//                       </svg>
//                     </div>
//                     <div className="flex-1 min-w-0">
//                       <p className="text-xs text-gray-500">{review.date}</p>
//                     </div>
//                   </div>

//                   {/* Star Rating */}
//                   <div className="mb-3">
//                     <StarRating rating={review.rating} />
//                   </div>

//                   {/* Review Text */}
//                   <p className="text-sm text-gray-700 leading-relaxed">
//                     {review.text}
//                   </p>

//                   {/* Google Badge */}
//                   <div className="mt-3 pt-3 border-t border-gray-100">
//                     <div className="flex items-center gap-1 text-xs text-gray-500">
//                       <span className="font-medium text-[#015F4A]">Posted on Google</span>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Trust Badge */}
//           <div className="mt-3 text-center">
//             <div className="inline-flex items-center gap-2 bg-gray-50 rounded-full px-4 md:px-5 py-1.5 md:py-2 border border-[#015F4A]/20">
//               <svg className="w-3 h-3 md:w-4 md:h-4 text-[#015F4A]" fill="currentColor" viewBox="0 0 20 20">
//                 <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
//               </svg>
//               <span className="text-[#015F4A] font-medium text-xs md:text-sm">
//                 Verified Google Reviews
//               </span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfessionalReviewsCard;





"use client";
import React, { useState, useEffect } from 'react';

const ProfessionalReviewsCard = () => {
  const [offset, setOffset] = useState(0);

  const reviews = [
    {
      rating: 5,
      date: "2 weeks ago",
      text: "Excellent session. He spend almost 2 hrs . Patiently listened my problems. Analysed my history and Pedigree. I couldn't continue treatment due to several reasons but still single session gave me solutions to most of the problems. Therapy was very cheap compared to other centres costs only 499."
    },
    {
      rating: 5,
      date: "1 month ago",
      text: "I have had a very wonderful sessions. The consultant will fully listen to our problems and always try to help us. They will help us how to handle the issues and are very friendly and professional. I get a positive feeling or a positive outcome from the sessions. Thank you melete wellness.."
    },
    {
      rating: 5,
      date: "3 weeks ago",
      text: "Unexpectedly went, returned with a positive energy ❤️,Peaceful atmosphere,Keen listening and understanding,Proper analysis and guidance,Satisfied 😊"
    },
    {
      rating: 5,
      date: "1 week ago",
      text: "I have taken a online consultation... It was very very excellent session, counsellor was very friendly. I'm so satisfied with their service."
    },
    {
      rating: 5,
      date: "2 months ago",
      text: "It was great to consult with melete psychologist.. therapies were friendly and so nice.. thank you"
    }
  ];

  // Triple the array for seamless infinite scroll
  const infiniteReviews = [...reviews, ...reviews, ...reviews];

  useEffect(() => {
    const cardWidth = 368; // 340px width + 28px gap (wider cards)
    const totalWidth = reviews.length * cardWidth;

    const scrollInterval = setInterval(() => {
      setOffset((prevOffset) => {
        const newOffset = prevOffset + 1;
        
        if (newOffset >= totalWidth) {
          return 0;
        }
        return newOffset;
      });
    }, 20);

    return () => clearInterval(scrollInterval);
  }, [reviews.length]);

  const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex gap-1">
      {[...Array(rating)].map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 md:w-5 md:h-5 text-yellow-400"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );

  return (
    <div className="w-full">
      <div className="w-full">
        <div className="bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50 shadow-xl overflow-hidden py-4 px-3 md:px-6">
          <div className="text-center mb-4 md:mb-6">
            <h2 className="text-xl md:text-3xl font-bold text-[#015F4A] mb-3 md:mb-6">
              Voice of Trust
            </h2>
            
            {/* Stats */}
            <div className="flex flex-row items-center justify-center gap-4 md:gap-12 mb-2">
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 md:gap-2 mb-1">
                  <svg className="w-4 h-4 md:w-7 md:h-7 text-[#015F4A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="font-bold text-[#015F4A] text-base md:text-3xl">250+</span>
                </div>
                <span className="text-[10px] md:text-base text-gray-600 font-medium leading-tight">Professional Counselors</span>
              </div>
              
              <div className="w-px h-10 md:h-16 bg-gray-300"></div>
              
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 md:gap-2 mb-1">
                  <svg className="w-4 h-4 md:w-7 md:h-7 text-[#015F4A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span className="font-bold text-[#015F4A] text-base md:text-3xl">50,000+</span>
                </div>
                <span className="text-[10px] md:text-base text-gray-600 font-medium leading-tight">Hours of Consultation</span>
              </div>
            </div>
          </div>

          {/* Scrolling Reviews Container */}
          <div className="relative overflow-hidden rounded-xl bg-gray-50 p-2 md:p-3">
            <div 
              className="flex gap-3 md:gap-4"
              style={{
                transform: `translateX(-${offset}px)`,
                transition: 'none',
              }}
            >
              {infiniteReviews.map((review, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 w-[340px] md:w-[420px] bg-white rounded-lg shadow-md p-4 border-2 border-[#015F4A]/10 hover:border-[#015F4A] transition-all duration-300"
                >
                  {/* Review Header */}
                  <div className="flex items-start gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-[#015F4A] flex items-center justify-center text-white flex-shrink-0">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-gray-500">{review.date}</p>
                    </div>
                  </div>

                  {/* Star Rating */}
                  <div className="mb-3">
                    <StarRating rating={review.rating} />
                  </div>

                  {/* Review Text */}
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {review.text}
                  </p>

                  {/* Google Badge */}
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <span className="font-medium text-[#015F4A]">Posted on Google</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trust Badge */}
          <div className="mt-3 text-center">
            <div className="inline-flex items-center gap-2 bg-gray-50 rounded-full px-4 md:px-5 py-1.5 md:py-2 border border-[#015F4A]/20">
              <svg className="w-3 h-3 md:w-4 md:h-4 text-[#015F4A]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span className="text-[#015F4A] font-medium text-xs md:text-sm">
                Verified Google Reviews
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalReviewsCard;