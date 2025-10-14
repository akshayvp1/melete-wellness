import React, { useState } from 'react';
import { Linkedin, Instagram } from 'lucide-react';

interface SocialLinks {
  linkedin: string;
  x: string;
  instagram: string;
}

interface TeamMember {
  name: string;
  role: string;
//   qualification: string;
  description: string;
  image: string;
  socials: SocialLinks;
}

interface Advisor {
  name: string;
  qualifications: string;
  experience: string;
  image: string;
}

const XIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const TeamSection: React.FC = () => {
  const [hoveredMember, setHoveredMember] = useState<string | null>(null);

  const leaders: TeamMember[] = [
    {
      name: 'PRANAV NARAYANAN K',
      role: 'Co-Founder & CEO',
      description: 'Drives company vision and strategy, manages operations, ensures financial growth, and represents the company to investors and partners.',
      image: 'https://res.cloudinary.com/dedrcfbxf/image/upload/v1759225752/pranav-pitch-profile-removebg-preview_eq60oj.png',
      socials: {
        linkedin: 'https://www.linkedin.com/in/pranavnaarayan?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
        x: 'https://x.com/pranavnaraayan?s=11',
        instagram: 'https://www.instagram.com/pranavnaarayan?igsh=MTBiM2I5YnJ0c2c4bg%3D%3D&utm_source=qr'
      }
    },
    {
      name: 'AKSHAY VP',
      role: 'Co-Founder & CTO',
      description: 'Oversees key business functions, executes strategy within their domain, aligns team goals with company objectives, and supports board-level decisions.',
      image: 'https://res.cloudinary.com/dedrcfbxf/image/upload/v1759225735/melete-removebg-preview_nxmj61.png',
      socials: {
        linkedin: 'https://www.linkedin.com/in/akshay-valiyaparambil-8526a8201',
        x: 'https://x.com/AkshayvpTech?t=THEyQzmQADzKHSe01O-Nhw&s=09',
        instagram: 'https://www.instagram.com/akshayvaliyaparambil?igsh=bXZpaWlycnlwa21i'
      }
    }
  ];

  const advisors: Advisor[] = [
    {
      name: 'Dr. Yuvaraj T',
      qualifications: 'MSc, MPhil, PhD',
      experience: '18+ years Experience',
      image: 'https://res.cloudinary.com/dedrcfbxf/image/upload/v1752668160/melete/counsellor/byvqmjm5qbfjffzvnryb.jpg'
    },
    {
      name: 'S. John Moses Giritharan',
      qualifications: 'MSc, MSW, MPhil',
      experience: '17+ years Experience',
      image: 'https://res.cloudinary.com/dedrcfbxf/image/upload/v1751299518/melete/counsellor/idpefku484ehwullclhz.jpg'
    },
    
    {
      name: 'S SUBARAMAN',
      qualifications: 'MSc Psychology, MSc Yoga',
      experience: '13+ years Experience',
      image: 'https://res.cloudinary.com/dedrcfbxf/image/upload/v1751264103/melete/counsellor/c4eyoidx2l8pssxafiq9.jpg'
    }
  ];

  const getSocialIcon = (type: 'linkedin' | 'x' | 'instagram') => {
    switch (type) {
      case 'linkedin':
        return <Linkedin className="w-5 h-5" />;
      case 'x':
        return <XIcon />;
      case 'instagram':
        return <Instagram className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Leadership Section */}
        <div className="mb-20">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-6xl font-light mb-2">
              Meet The <span className="font-normal" style={{ color: '#015F4A' }}>Leaders</span>
            </h1>
            <div className="w-24 h-1" style={{ backgroundColor: '#015F4A' }}></div>
          </div>

          {/* Leaders Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {leaders.map((leader, index) => (
              <div key={leader.name} className="flex flex-col items-center">
                {/* Description - Left side for first, Right side for second */}
                {index === 0 && (
                  <div className="mb-8 text-center lg:text-left max-w-md">
                    <p className="text-gray-700 leading-relaxed">
                      {leader.description}
                    </p>
                  </div>
                )}

                {/* Profile Image */}
                <div
                  className="relative group mb-6"
                  onMouseEnter={() => setHoveredMember(leader.name)}
                  onMouseLeave={() => setHoveredMember(null)}
                >
                  <div className="relative overflow-hidden rounded-full w-72 h-72 shadow-xl transition-all duration-500 group-hover:shadow-2xl">
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-full h-full object-cover"
                      style={{ backgroundColor: '#015F4A' }}
                    />
                    
                    {/* Social Overlay on hover */}
                    <div
                      className={`absolute inset-0 flex items-center justify-center gap-4 transition-all duration-500 ${
                        hoveredMember === leader.name ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{ backgroundColor: 'rgba(1, 95, 74, 0.95)' }}
                    >
                      <a
                        href={leader.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-110"
                        aria-label="LinkedIn"
                      >
                        <div style={{ color: '#015F4A' }}>
                          {getSocialIcon('linkedin')}
                        </div>
                      </a>
                      <a
                        href={leader.socials.x}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-110"
                        aria-label="X"
                      >
                        <div style={{ color: '#015F4A' }}>
                          {getSocialIcon('x')}
                        </div>
                      </a>
                      <a
                        href={leader.socials.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-white rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-110"
                        aria-label="Instagram"
                      >
                        <div style={{ color: '#015F4A' }}>
                          {getSocialIcon('instagram')}
                        </div>
                      </a>
                    </div>
                  </div>

                  {/* Dotted line connecting to name */}
                  <div className="h-12 w-px border-l-2 border-dashed border-gray-400 mx-auto"></div>
                </div>

                {/* Name and Role */}
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-1">{leader.role}</p>
                  <h3 className="text-2xl font-bold mb-1">
                    {leader.name}
                  </h3>
                  {/* <p className="text-gray-600">{leader.qualification}</p> */}
                </div>

                {/* Description - Right side for second leader */}
                {index === 1 && (
                  <div className="mt-8 text-center lg:text-left max-w-md">
                    <p className="text-gray-700 leading-relaxed">
                      {leader.description}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Clinical Advisors Section */}
        <div className="mt-24">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-light mb-4">
              Meet Our Certified <span className="font-normal" style={{ color: '#015F4A' }}>Clinical Advisors</span>
            </h2>
          </div>

          {/* Advisors Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {advisors.map((advisor) => (
              <div key={advisor.name} className="flex flex-col items-center">
                {/* Profile Image */}
                <div className="relative overflow-hidden rounded-full w-56 h-56 mb-6 shadow-lg">
                  <img
                    src={advisor.image}
                    alt={advisor.name}
                    className="w-full h-full object-cover"
                    style={{ backgroundColor: '#015F4A' }}
                  />
                </div>

                {/* Name and Details */}
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-2">
                    {advisor.name}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">
                    {advisor.qualifications}
                  </p>
                  <p className="text-gray-700 font-medium">
                    {advisor.experience}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamSection;