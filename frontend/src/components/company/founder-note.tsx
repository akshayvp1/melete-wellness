import React from 'react';
import Image, { StaticImageData } from 'next/image';

interface FounderNoteProps {
  founderName?: string;
  founderTitle?: string;
  founderImage?: string | StaticImageData;
  companyName?: string;
}

const FoundersNote: React.FC<FounderNoteProps> = ({
  founderName = "Pranav Narayan",
  founderTitle = "Founder and CEO",
  founderImage = "/assets/CEO-Image.png",
  companyName = "Melete"
}) => {
  return (
    <div className="min-h-screen p-8 md:p-16 lg:p-20" style={{ backgroundColor: '#D5EDE5' }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Content Section */}
          <div className="space-y-8">
            {/* Title */}
            <h1 className="text-5xl md:text-6xl font-light mb-2">
              Founder's <span className="font-normal" style={{ color: '#015F4A' }}>Note</span>
            </h1>
            
            {/* Quote Mark */}
            <div className="text-8xl font-serif text-[#015F4A] leading-none">
              "
            </div>
            
            {/* Content Paragraphs */}
            <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
              <p>
                In today's fast-paced world, very few people truly take the time to listen or understand, and even when they do, genuine listening from the heart has become rare.
              </p>
              
              <p>
                {companyName} was born from this realization—to create a space where every individual feels heard, understood, and supported.
              </p>
              
              <p>
                Backed by a team of skilled psychologists who have deeply studied the connection between mind and body and how it shapes human thoughts, behaviors, and emotions, {companyName} brings professional care and empathy closer than ever before, right from your pocket.
              </p>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="flex flex-col items-center justify-center lg:justify-start">
            {/* Organic Blob Image Container */}
            <div className="relative w-full max-w-md aspect-square">
              {/* Organic Blob Background using CSS */}
              <div 
                className="absolute inset-0 bg-[#015F4A]"
                style={{
                  borderRadius: '63% 37% 54% 46% / 55% 48% 52% 45%',
                }}
              ></div>
              
              {/* Image with matching blob shape */}
              <div 
                className="relative w-full h-full overflow-hidden"
                style={{
                  borderRadius: '63% 37% 54% 46% / 55% 48% 52% 45%',
                }}
              >
                <Image
                  src={founderImage}
                  alt={founderName}
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
            </div>
            
            {/* Founder Details */}
            <div className="mt-8 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-[#015F4A] mb-2">
                {founderName}
              </h2>
              <p className="text-xl text-gray-600 font-medium">
                {founderTitle}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return <FoundersNote />;
}