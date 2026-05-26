import React from 'react';

interface ImageDisplayProps {
  imagePath?: string;
  altText?: string;
  heading?: string;
}

const ImageDisplay: React.FC<ImageDisplayProps> = ({
  imagePath = 'assets/melete-offers.png',
  altText = 'Display Image',
  heading = 'What We Offer',
}) => {
  return (
    <div
      className="relative w-full h-96 lg:h-[500px] overflow-hidden"
      style={{ backgroundColor: '#ffffff' }}
    >
      {/* Image */}
      <img
        src={imagePath}
        alt={altText}
        className="w-full h-full object-contain"
      />

      {/* Content */}
      <div className="absolute top-4 left-0 right-0 z-10 px-6">
        {/* What We Offer Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6 text-center">
          {heading}
        </h2>

        {/* Description */}
        <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed text-center">
          We provide a wide range of free, accessible tools to support your daily
          mental well-being, including relaxation music, guided meditation,
          guided imagery, a personal diary, to-do lists, habit formation, goal
          setting, and a mood tracker, along with Meli AI.
        </p>
      </div>
    </div>
  );
};

export default ImageDisplay;
