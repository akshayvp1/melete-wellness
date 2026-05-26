// "use client";
// import React from 'react';
// import { motion } from 'framer-motion';
// import { FaInstagram, FaLinkedin } from 'react-icons/fa';
// import Image from 'next/image';
// import Link from 'next/link';
// import MeleteLogo from '@/../../public/assets/logoWhite.png';
// import MeleteLogo1 from '@/../../public/assets/Melete-logo-2.svg';

// const Footer: React.FC = () => {
//   return (
//     <motion.footer
//       className="py-12 text-center"
//       style={{ backgroundColor: '#F9F9F9', color: '#333333' }}
//       initial={{ opacity: 0, y: 50 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.7, ease: 'easeOut' }}
//       viewport={{ once: true }}
//     >
//       <div className="container mx-auto px-4">
//         <Image
//           src={MeleteLogo1}
//           alt="Melete Logo"
//           className="h-12 w-auto mx-auto mb-6"
//           width={120}
//           height={48}
//           onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
//             e.currentTarget.src = MeleteLogo.src;
//           }}
//         />
//         <p className="text-sm mb-4">
//           © {new Date().getFullYear()} Melete Wellness. All rights reserved.
//         </p>
//         <div className="flex justify-center space-x-6 mb-6">
//           <a
//             href="https://www.instagram.com/meletewellness"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-gray-600 hover:text-[#015F4A] transition-colors duration-300"
//             aria-label="Instagram"
//           >
//             <FaInstagram size={24} />
//           </a>
//           <a
//             href="https://www.linkedin.com/company/meleteapp"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-gray-600 hover:text-[#015F4A] transition-colors duration-300"
//             aria-label="LinkedIn"
//           >
//             <FaLinkedin size={24} />
//           </a>
//         </div>
//         <div className="flex justify-center space-x-6">
//           <Link
//             href="/privacy"
//             className="text-gray-600 hover:text-[#015F4A] transition-colors duration-300"
//           >
//             Privacy Policy
//           </Link>
//           <Link
//             href="/terms-and-condition"
//             className="text-gray-600 hover:text-[#015F4A] transition-colors duration-300"
//           >
//             Terms of Service
//           </Link>
//           <Link
//             href="/user/contact"
//             className="text-gray-600 hover:text-[#015F4A] transition-colors duration-300"
//           >
//             Contact Us
//           </Link>
//         </div>
//       </div>
//     </motion.footer>
//   );
// };

// export default Footer;



"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { FaInstagram, FaLinkedin } from 'react-icons/fa';
import Image from 'next/image';
import Link from 'next/link';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: 'Service', href: '/user/service' },
      // { label: 'About', href: '/user/about' },
      { label: 'Contact Us', href: '/user/contact' },
    ],
    specializedCare: [
      { label: 'Child Support', href: '/user/child-support' },
      { label: 'Adult Support', href: '/user/adult-support' },
      { label: 'Parent Support', href: '/user/parent-support' },
      { label: 'Pregnancy Support', href: '/user/pregnancy-support' },
      { label: 'Old Age Support', href: '/user/oldage-support' },
    ],
    legal: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms-and-condition' },
    ],
  };

  const socialLinks = [
    {
      name: 'Instagram',
      href: 'https://www.instagram.com/meletewellness',
      icon: FaInstagram,
      ariaLabel: 'Visit Melete Wellness on Instagram',
    },
    {
      name: 'LinkedIn',
      href: 'https://www.linkedin.com/company/meleteapp',
      icon: FaLinkedin,
      ariaLabel: 'Visit Melete Wellness on LinkedIn',
    },
  ];

  return (
    <motion.footer
      className="py-16 lg:py-20"
      style={{ backgroundColor: '#ffffff', color: '#333333' }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      viewport={{ once: true }}
      role="contentinfo"
    >
      <div className="container mx-auto px-6 lg:px-8 max-w-7xl">

        {/* Logo Section */}
        <div className="flex justify-center mb-12">
          <Link href="/" aria-label="Melete Wellness - Return to homepage">
            <Image
              src="/assets/Melete-logo-2.svg"
              alt="Melete Wellness Logo"
              width={140}
              height={56}
              className="h-14 w-auto transition-opacity hover:opacity-80"
              priority
            />
          </Link>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-16 mb-12 text-left md:text-center">

          {/* Company */}
          <div>
            <h3 className="font-semibold text-base mb-4 text-[#015F4A] uppercase tracking-wide">
              Company
            </h3>
            <ul className="flex flex-col space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-700 hover:text-[#015F4A] transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialized Care */}
          <div>
            <h3 className="font-semibold text-base mb-4 text-[#015F4A] uppercase tracking-wide">
              Specialized Care
            </h3>
            <ul className="flex flex-col space-y-3">
              {footerLinks.specializedCare.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-700 hover:text-[#015F4A] transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-base mb-4 text-[#015F4A] uppercase tracking-wide">
              Legal
            </h3>
            <ul className="flex flex-col space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-700 hover:text-[#015F4A] transition-colors duration-200 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-400/30 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-5">
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.ariaLabel}
                className="text-gray-600 hover:text-[#015F4A] transition-colors"
              >
                <social.icon size={24} />
              </a>
            ))}
          </div>

          <p className="text-sm text-gray-600">
            © {currentYear} Melete Wellness. All rights reserved.
          </p>
        </div>

      </div>
    </motion.footer>
  );
};

export default Footer;
