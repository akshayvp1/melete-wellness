












// 'use client';

// import React, { useState, useRef, useEffect } from 'react';
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';
// import { ChevronDown, LogIn, User, LogOut, Mail, Phone, MapPin, Calendar, Camera } from 'lucide-react';
// import MeleteLogo from '../../../public/assets/logoWhite.png';
// import MeleteLogo1 from '../../../public/assets/Melete-logo-2.svg';
// import { NavItem } from '../../types/types';
// import { useSelector, useDispatch } from 'react-redux';
// import { RootState } from '@/store/app/store';
// import { signIn } from '@/store/features/authSlice';
// import { setTempUser } from '@/store/features/tempSlice';
// import AuthService from '@/services/user/AuthService';
// import toast from 'react-hot-toast';

// const navItems: NavItem[] = [
//   // { name: 'Home', href: '/' },
//   // { name: 'Service', href: '/user/service' },
//   // { name: 'About', href: '/user/about' },
//   // {
//   //   name: 'Specialized Care',
//   //   items: [
//   //     'Child-Support',
//   //     'Adult-Support',
//   //     'Parent-Support',
//   //     'Pregnancy-Support',
//   //     'Oldage-Support'
//   //   ]
//   // },
//   // { name: 'Our Experts', href: '/user/experts' },
//   // { name: 'Improve With Us', href: '/user/improve' }
// ];

// const Navbar: React.FC = () => {
//   const auth = useSelector((state: RootState) => state.auth);
//   const dispatch = useDispatch();
//   const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
//   const [openDropdown, setOpenDropdown] = useState<number | null>(null);
//   const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
//   const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null);
//   const [imageError, setImageError] = useState<boolean>(false);
//   const userDropdownRef = useRef<HTMLDivElement>(null);
//   const pathname = usePathname();

//   // Reset image error when auth.image changes
//   useEffect(() => {
//     setImageError(false);
//   }, [auth.image]);

//   // Close user dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event: MouseEvent) => {
//       if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
//         setIsUserDropdownOpen(false);
//       }
//     };

//     document.addEventListener('mousedown', handleClickOutside);
//     return () => {
//       document.removeEventListener('mousedown', handleClickOutside);
//     };
//   }, []);

//   const handleDropdownToggle = (index: number) => {
//     setOpenDropdown(openDropdown === index ? null : index);
//   };

//   const handleMouseEnter = (index: number) => {
//     if (hoverTimeout) clearTimeout(hoverTimeout);
//     setOpenDropdown(index);
//   };

//   const handleMouseLeave = () => {
//     const timeout = setTimeout(() => setOpenDropdown(null), 300);
//     setHoverTimeout(timeout);
//   };

//   const handleDropdownMouseEnter = (): void => {
//     if (hoverTimeout) clearTimeout(hoverTimeout);
//   };

//   const handleMobileMenuClose = () => {
//     setIsMobileMenuOpen(false);
//     setOpenDropdown(null);
//     setIsUserDropdownOpen(false);
//   };

//   const handleLogoError = (e: React.SyntheticEvent<HTMLImageElement>) => {
//     const target = e.currentTarget;
//     target.src = typeof MeleteLogo === 'string' ? MeleteLogo : MeleteLogo.src;
//   };

//   const handleImageError = () => {
//     setImageError(true);
//   };

//   const isActive = (href: string): boolean => pathname === href;

//   // Function to get fallback avatar with initials
//   const getInitials = (name: string): string => {
//     if (!name) return 'U';
//     return name
//       .split(' ')
//       .map(word => word.charAt(0))
//       .join('')
//       .substring(0, 2)
//       .toUpperCase();
//   };

//   const handleLogout = () => {
//     // Show confirmation toast
//     toast((t) => (
//       <div className="flex flex-col items-center space-y-3 p-2">
//         <div className="flex items-center space-x-2">
//           <LogOut className="w-5 h-5 text-red-500" />
//           <span className="font-medium text-gray-800">Are you sure you want to logout?</span>
//         </div>
//         <div className="flex space-x-2">
//           <button
//             onClick={() => {
//               toast.dismiss(t.id);
//             }}
//             className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
//           >
//             Cancel
//           </button>
//           <button
//             onClick={async () => {
//               toast.dismiss(t.id);
//               try {
//                 // Call logout service
//                 await AuthService.logout();
                
//                 // Close dropdown and mobile menu
//                 setIsUserDropdownOpen(false);
//                 setIsMobileMenuOpen(false);
                
//                 // Show success toast
//                 toast.success('Logout successful!', {
//                   duration: 3000,
//                   icon: '✅',
//                 });
                
               
//               } catch (error) {
//                 console.error('Logout failed:', error);
//                 toast.error('Logout failed. Please try again.', {
//                   duration: 1000,
//                   icon: '❌',
//                 });
//               }
//             }}
//             className="px-4 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
//           >
//             Logout
//           </button>
//         </div>
//       </div>
//     ), {
//       duration: 2000,
//       position: 'top-center',
//     });
//   };

//   const toggleUserDropdown = () => {
//     setIsUserDropdownOpen(!isUserDropdownOpen);
//   };

//   // Profile Image Component with proper error handling
//   const ProfileImage = ({ size, className = "" }: { size: string, className?: string }) => {
//     const sizeMap: { [key: string]: string } = {
//       small: "w-9 h-9",
//       medium: "w-12 h-12", 
//       large: "w-16 h-16"
//     };

//     // Check if we have a valid image URL and no error
//     const hasValidImage = auth.image && !imageError;

//     if (!hasValidImage) {
//       // Fallback to initials avatar with professional styling
//       return (
//         <div className={`${sizeMap[size]} rounded-full bg-gradient-to-br from-[#015F4A] to-[#014A3B] flex items-center justify-center text-white font-semibold shadow-sm ${className}`}>
//           <span className={size === 'large' ? 'text-lg' : size === 'medium' ? 'text-sm' : 'text-xs'}>
//             {getInitials(auth.name || '')}
//           </span>
//         </div>
//       );
//     }

//     return (
//       <img
//         src={auth.image || ''}
//         alt="Profile"
//         className={`${sizeMap[size]} rounded-full object-cover shadow-sm ${className}`}
//         onError={handleImageError}
//         crossOrigin="anonymous"
//         referrerPolicy="no-referrer"
//       />
//     );
//   };

//   return (
//     <>
//       <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50">
//         <div className="container mx-auto px-4 py-4 flex justify-between items-center">
//           <div className="flex items-center">
//             <Link href="/" onClick={handleMobileMenuClose}>
//               <img
//                 src={typeof MeleteLogo1 === 'string' ? MeleteLogo1 : MeleteLogo1.src}
//                 alt="Melete Mental Health Services Logo"
//                 className="h-12 w-auto transition-transform duration-300"
//                 onError={handleLogoError}
//               />
//             </Link>
//           </div>

//           {/* Mobile Menu Toggle */}
//           <div className="md:hidden">
//             <button
//               className="focus:outline-none text-gray-800"
//               onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
//               aria-label="Toggle mobile menu"
//               aria-expanded={isMobileMenuOpen}
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   strokeWidth="2"
//                   d={isMobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16m-7 6h7'}
//                 />
//               </svg>
//             </button>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden md:flex items-center space-x-6">
//             {navItems.map((menu, idx) => (
//               <div
//                 key={idx}
//                 className="group relative"
//                 onMouseEnter={() => menu.items && handleMouseEnter(idx)}
//                 onMouseLeave={() => menu.items && handleMouseLeave()}
//               >
//                 {menu.items ? (
//                   <>
//                     <button
//                       className="flex items-center text-gray-800 font-semibold text-base hover:text-[#015F4A] transition-colors duration-300 group"
//                       onClick={() => handleDropdownToggle(idx)}
//                       aria-expanded={openDropdown === idx}
//                       aria-haspopup="true"
//                     >
//                       {menu.name}
//                       <ChevronDown
//                         className={`ml-1 w-4 h-4 transition-transform duration-300 ${
//                           openDropdown === idx ? 'rotate-180' : 'group-hover:rotate-180'
//                         }`}
//                       />
//                     </button>
//                     <div
//                       className={`absolute left-0 top-full bg-white shadow-2xl border border-gray-100 rounded-xl mt-2 min-w-[280px] max-w-[320px] z-50 overflow-hidden transition-all duration-200 ${
//                         openDropdown === idx ? 'opacity-100 visible' : 'opacity-0 invisible'
//                       }`}
//                       onMouseEnter={handleDropdownMouseEnter}
//                       onMouseLeave={handleMouseLeave}
//                     >
//                       <div className="py-3">
//                         {menu.items.map((item) => (
//                           <Link
//                             key={item}
//                             href={`/user/${item.toLowerCase().replace(/\s+/g, '-')}`}
//                             className="group/item flex items-center px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 border-l-3 border-transparent hover:border-[#015F4A]"
//                             onClick={() => setOpenDropdown(null)}
//                           >
//                             <div className="flex items-center space-x-3 w-full">
//                               <div className="w-2 h-2 rounded-full bg-[#015F4A] opacity-0 group-hover/item:opacity-100 transition-opacity duration-200" />
//                               <span className="flex-1 text-left leading-relaxed">{item}</span>
//                             </div>
//                           </Link>
//                         ))}
//                       </div>
//                     </div>
//                   </>
//                 ) : (
//                   <Link
//                     href={menu.href || '#'}
//                     className={`text-base font-semibold transition-colors duration-300 hover:text-[#015F4A] ${
//                       isActive(menu.href || '#')
//                         ? 'text-[#015F4A] border-b-2 border-[#015F4A]'
//                         : 'text-gray-800'
//                     }`}
//                   >
//                     {menu.name}
//                   </Link>
//                 )}
//               </div>
//             ))}

//             {/* Desktop Login/User Section - IMPROVED */}
            
//           </div>
//         </div>
//       </nav>

//       {/* Mobile Menu */}
//       {isMobileMenuOpen && (
//         <>
//           <div
//             className="fixed inset-0 bg-black/50 z-30 md:hidden"
//             onClick={handleMobileMenuClose}
//           />
//           <div className="md:hidden fixed left-0 right-0 top-16 backdrop-blur-md z-40 flex flex-col min-h-[calc(100vh-4rem)] bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50">
//             <div className="flex-1 overflow-y-auto p-6 space-y-3">
//               {navItems.map((menu, idx) => (
//                 <div key={idx} className="mb-2">
//                   {menu.items ? (
//                     <>
//                       <button
//                         className="w-full flex justify-between items-center text-gray-800 font-semibold text-lg hover:text-[#015F4A] transition-colors duration-300 py-3 px-2 rounded-lg hover:bg-gray-50"
//                         onClick={() => handleDropdownToggle(idx)}
//                         aria-expanded={openDropdown === idx}
//                         aria-haspopup="true"
//                       >
//                         {menu.name}
//                         <ChevronDown
//                           className={`w-5 h-5 transition-transform duration-300 ${
//                             openDropdown === idx ? 'rotate-180' : ''
//                           }`}
//                         />
//                       </button>
//                       {openDropdown === idx && (
//                         <div className="bg-white rounded-xl mt-3 shadow-lg border border-gray-100 overflow-hidden">
//                           <div className="py-2">
//                             {menu.items.map((item) => (
//                               <Link
//                                 key={item}
//                                 href={`/user/${item.toLowerCase().replace(/\s+/g, '-')}`}
//                                 className="group/mobile-item flex items-center px-6 py-4 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 border-l-4 border-transparent hover:border-[#015F4A]"
//                                 onClick={handleMobileMenuClose}
//                               >
//                                 <div className="flex items-center space-x-3 w-full">
//                                   <div className="w-2 h-2 rounded-full bg-[#015F4A] opacity-0 group-hover/mobile-item:opacity-100 transition-opacity duration-200" />
//                                   <span className="flex-1 text-left leading-relaxed">{item}</span>
//                                 </div>
//                               </Link>
//                             ))}
//                           </div>
//                         </div>
//                       )}
//                     </>
//                   ) : (
//                     <Link
//                       href={menu.href || '#'}
//                       className={`block text-lg font-semibold transition-colors duration-300 py-3 px-2 rounded-lg hover:bg-gray-50 ${
//                         isActive(menu.href || '#')
//                           ? 'text-[#015F4A] bg-[#015F4A]/10 border-l-4 border-[#015F4A]'
//                           : 'text-gray-800 hover:text-[#015F4A]'
//                       }`}
//                       onClick={handleMobileMenuClose}
//                     >
//                       {menu.name}
//                     </Link>
//                   )}
//                 </div>
//               ))}

//               {/* Mobile Profile Section - IMPROVED */}
              
//             </div>
//           </div>
//         </>
//       )}
//     </>
//   );
// };

// export default Navbar;





'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, LogIn, User, LogOut, Mail, Phone, MapPin, Calendar, Camera } from 'lucide-react';
import MeleteLogo from '../../../public/assets/logoWhite.png';
import MeleteLogo1 from '../../../public/assets/Melete-logo-2.svg';
import { NavItem } from '../../types/types';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store/app/store';
import { signIn } from '@/store/features/authSlice';
import { setTempUser } from '@/store/features/tempSlice';
import AuthService from '@/services/user/AuthService';
import toast from 'react-hot-toast';

const navItems: NavItem[] = [
  { name: 'Home', href: '/' },
  { name: 'Service', href: '/user/service' },
  { name: 'About', href: '/user/about' },
  {
    name: 'Specialized Care',
    items: [
      'Child-Support',
      'Adult-Support',
      'Parent-Support',
      'Pregnancy-Support',
      'Oldage-Support'
    ]
  },
  
];

const Navbar: React.FC = () => {
  const auth = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState<NodeJS.Timeout | null>(null);
  const [imageError, setImageError] = useState<boolean>(false);
  const userDropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Reset image error when auth.image changes
  useEffect(() => {
    setImageError(false);
  }, [auth.image]);

  // Close user dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target as Node)) {
        setIsUserDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleDropdownToggle = (index: number) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  const handleMouseEnter = (index: number) => {
    if (hoverTimeout) clearTimeout(hoverTimeout);
    setOpenDropdown(index);
  };

  const handleMouseLeave = () => {
    const timeout = setTimeout(() => setOpenDropdown(null), 300);
    setHoverTimeout(timeout);
  };

  const handleDropdownMouseEnter = (): void => {
    if (hoverTimeout) clearTimeout(hoverTimeout);
  };

  const handleMobileMenuClose = () => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
    setIsUserDropdownOpen(false);
  };

  const handleLogoError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const target = e.currentTarget;
    target.src = typeof MeleteLogo === 'string' ? MeleteLogo : MeleteLogo.src;
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const isActive = (href: string): boolean => pathname === href;

  // Function to get fallback avatar with initials
  const getInitials = (name: string): string => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .substring(0, 2)
      .toUpperCase();
  };

  const handleLogout = () => {
    // Show confirmation toast
    toast((t) => (
      <div className="flex flex-col items-center space-y-3 p-2">
        <div className="flex items-center space-x-2">
          <LogOut className="w-5 h-5 text-red-500" />
          <span className="font-medium text-gray-800">Are you sure you want to logout?</span>
        </div>
        <div className="flex space-x-2">
          <button
            onClick={() => {
              toast.dismiss(t.id);
            }}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={async () => {
              toast.dismiss(t.id);
              try {
                // Call logout service
                await AuthService.logout();
                
                // Close dropdown and mobile menu
                setIsUserDropdownOpen(false);
                setIsMobileMenuOpen(false);
                
                // Show success toast
                toast.success('Logout successful!', {
                  duration: 3000,
                  icon: '✅',
                });
                
               
              } catch (error) {
                console.error('Logout failed:', error);
                toast.error('Logout failed. Please try again.', {
                  duration: 1000,
                  icon: '❌',
                });
              }
            }}
            className="px-4 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    ), {
      duration: 2000,
      position: 'top-center',
    });
  };

  const toggleUserDropdown = () => {
    setIsUserDropdownOpen(!isUserDropdownOpen);
  };

  // Profile Image Component with proper error handling
  const ProfileImage = ({ size, className = "" }: { size: string, className?: string }) => {
    const sizeMap: { [key: string]: string } = {
      small: "w-9 h-9",
      medium: "w-12 h-12", 
      large: "w-16 h-16"
    };

    // Check if we have a valid image URL and no error
    const hasValidImage = auth.image && !imageError;

    if (!hasValidImage) {
      // Fallback to initials avatar with professional styling
      return (
        <div className={`${sizeMap[size]} rounded-full bg-gradient-to-br from-[#015F4A] to-[#014A3B] flex items-center justify-center text-white font-semibold shadow-sm ${className}`}>
          <span className={size === 'large' ? 'text-lg' : size === 'medium' ? 'text-sm' : 'text-xs'}>
            {getInitials(auth.name || '')}
          </span>
        </div>
      );
    }

    return (
      <img
        src={auth.image || ''}
        alt="Profile"
        className={`${sizeMap[size]} rounded-full object-cover shadow-sm ${className}`}
        onError={handleImageError}
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
      />
    );
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50" style={{ backgroundColor: '#ffffff' }}>
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <Link href="/" onClick={handleMobileMenuClose}>
              <img
                src={typeof MeleteLogo1 === 'string' ? MeleteLogo1 : MeleteLogo1.src}
                alt="Melete Mental Health Services Logo"
                className="h-12 w-auto transition-transform duration-300"
                onError={handleLogoError}
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((menu, idx) => (
              <div
                key={idx}
                className="group relative"
                onMouseEnter={() => menu.items && handleMouseEnter(idx)}
                onMouseLeave={() => menu.items && handleMouseLeave()}
              >
                {menu.items ? (
                  <>
                    <button
                      className="flex items-center text-gray-800 font-semibold text-base hover:text-[#015F4A] transition-colors duration-300 group"
                      onClick={() => handleDropdownToggle(idx)}
                      aria-expanded={openDropdown === idx}
                      aria-haspopup="true"
                    >
                      {menu.name}
                      <ChevronDown
                        className={`ml-1 w-4 h-4 transition-transform duration-300 ${
                          openDropdown === idx ? 'rotate-180' : 'group-hover:rotate-180'
                        }`}
                      />
                    </button>
                    <div
                      className={`absolute left-0 top-full bg-white shadow-2xl border border-gray-100 rounded-xl mt-2 min-w-[280px] max-w-[320px] z-50 overflow-hidden transition-all duration-200 ${
                        openDropdown === idx ? 'opacity-100 visible' : 'opacity-0 invisible'
                      }`}
                      onMouseEnter={handleDropdownMouseEnter}
                      onMouseLeave={handleMouseLeave}
                    >
                      <div className="py-3">
                        {menu.items.map((item) => (
                          <Link
                            key={item}
                            href={`/user/${item.toLowerCase().replace(/\s+/g, '-')}`}
                            className="group/item flex items-center px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-all duration-200 border-l-3 border-transparent hover:border-[#015F4A]"
                            onClick={() => setOpenDropdown(null)}
                          >
                            <div className="flex items-center space-x-3 w-full">
                              <div className="w-2 h-2 rounded-full bg-[#015F4A] opacity-0 group-hover/item:opacity-100 transition-opacity duration-200" />
                              <span className="flex-1 text-left leading-relaxed">{item}</span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    href={menu.href || '#'}
                    className={`text-base font-semibold transition-colors duration-300 hover:text-[#015F4A] ${
                      isActive(menu.href || '#')
                        ? 'text-[#015F4A] border-b-2 border-[#015F4A]'
                        : 'text-gray-800'
                    }`}
                  >
                    {menu.name}
                  </Link>
                )}
              </div>
            ))}

            {/* Desktop Login/User Section - IMPROVED */}
            
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;