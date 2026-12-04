/** About page copy: hero, vision & mission, founder note, reasons, team, recognitions. */

import {
  Award,
  Brain,
  Clock,
  Globe,
  Heart,
  Shield,
  UserCheck,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface IconItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const ABOUT_HERO = {
  eyebrow: "Certified Mental Health Platform",
  tagline: "Your Trusted Professional Mental Wellness Platform",
  description:
    "Experience accessible, evidence-based mental health care through our secure digital platform. Connect with licensed therapists and access tailored therapeutic resources for your well-being.",
  primaryCta: "Begin Your Mental Health Journey",
  secondaryCta: "Explore Our Services",
};

export const VISION_MISSION = [
  {
    title: "Our Vision",
    content:
      "We envision a world where professional mental health support is universally accessible, delivered with therapeutic excellence, and recognized as essential to every individual's well-being.",
  },
  {
    title: "Our Mission",
    content:
      "MELETE is dedicated to providing accessible, professional mental health care through a secure digital platform, connecting individuals with licensed therapists and evidence-based resources.",
  },
];

export const CORE_SERVICES: IconItem[] = [
  {
    icon: Brain,
    title: "Expert Consultations",
    description: "Connect with certified mental health professionals 24/7",
  },
  {
    icon: Heart,
    title: "Wellness Programs",
    description: "Guided yoga, meditation, and personalized wellness plans",
  },
  {
    icon: Users,
    title: "Workshops & Training",
    description: "Awareness workshops and skill-building sessions",
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock emotional care and crisis intervention",
  },
];

export const FOUNDER_NOTE = {
  name: "Pranav Narayan",
  title: "Founder and CEO",
  image: "/assets/CEO-Image.png",
  paragraphs: [
    "In today's fast-paced world, very few people truly take the time to listen or understand, and even when they do, genuine listening from the heart has become rare.",
    "Melete was born from this realization—to create a space where every individual feels heard, understood, and supported.",
    "Backed by a team of skilled psychologists who have deeply studied the connection between mind and body and how it shapes human thoughts, behaviors, and emotions, Melete brings professional care and empathy closer than ever before, right from your pocket.",
  ],
};

export const WHY_CHOOSE = {
  description:
    "Discover a secure, professional mental health platform combining innovative technology with licensed therapists for effective, accessible support.",
  reasons: [
    {
      icon: Award,
      title: "Certified Mental Health Platform",
      description:
        "A professionally certified platform ensuring compliance with healthcare standards for quality mental health care.",
    },
    {
      icon: UserCheck,
      title: "Licensed Therapists",
      description:
        "Connect with verified mental health professionals offering specialized expertise and compassionate care.",
    },
    {
      icon: Shield,
      title: "Healthcare-Grade Security",
      description:
        "Your data is protected with advanced encryption, ensuring complete confidentiality and privacy.",
    },
    {
      icon: Globe,
      title: "Comprehensive Mental Health Services",
      description:
        "Support for individuals, schools, healthcare providers, and corporate wellness programs.",
    },
    {
      icon: Brain,
      title: "Evidence-Based Therapy",
      description:
        "Access scientifically validated therapeutic methods for effective mental health support.",
    },
    {
      icon: Heart,
      title: "Compassionate Mental Health Care",
      description:
        "Empathy-driven support tailored to your unique mental health needs and goals.",
    },
  ] satisfies IconItem[],
};

export const HELP = {
  description:
    "Seeking professional mental health support is a courageous step. MELETE is here to guide you.",
  closing:
    "Whether managing stress, anxiety, or seeking personal growth, our expert therapists are here to support your mental health needs.",
  features: [
    {
      icon: Users,
      title: "Mental Health Community",
      description: "Connect with a supportive community to enhance your mental wellness journey.",
    },
    {
      icon: Shield,
      title: "Confidential Therapy",
      description: "Your privacy is safeguarded with healthcare-grade security protocols.",
    },
    {
      icon: Award,
      title: "Expert Mental Health Care",
      description: "Access licensed therapists for professional, compassionate support.",
    },
  ] satisfies IconItem[],
};

export const APP_DOWNLOAD = {
  eyebrow: "Download the MELETE App",
  description:
    "Download the MELETE app to connect with licensed therapists, track your mental health progress, and access evidence-based resources on the go.",
  image: "/assets/meleteapp.jpg",
  imageAlt: "MELETE mobile app interface",
  features: [
    "24/7 access to professional therapists",
    "Secure video, voice, and chat therapy sessions",
    "Track your mental health progress with insights",
    "Access a library of therapeutic resources",
    "Healthcare-grade privacy and security",
  ],
};

export interface Leader {
  name: string;
  role: string;
  description: string;
  image: string;
  socials: { linkedin: string; x: string; instagram: string };
}

export const LEADERS: Leader[] = [
  {
    name: "PRANAV NARAYANAN",
    role: "Founder & CEO",
    description:
      "Drives company vision and strategy, manages operations, ensures financial growth, and represents the company to investors and partners.",
    image:
      "https://res.cloudinary.com/dedrcfbxf/image/upload/v1759225752/pranav-pitch-profile-removebg-preview_eq60oj.png",
    socials: {
      linkedin: "https://www.linkedin.com/in/pranavnaarayan",
      x: "https://x.com/pranavnaraayan",
      instagram: "https://www.instagram.com/pranavnaarayan",
    },
  },
  {
    name: "AKSHAY VP",
    role: "Co-Founder & CTO",
    description:
      "Oversees key business functions, executes strategy within their domain, aligns team goals with company objectives, and supports board-level decisions.",
    image:
      "https://res.cloudinary.com/dedrcfbxf/image/upload/v1759225735/melete-removebg-preview_nxmj61.png",
    socials: {
      linkedin: "https://www.linkedin.com/in/akshay-valiyaparambil-8526a8201",
      x: "https://x.com/AkshayvpTech",
      instagram: "https://www.instagram.com/akshayvaliyaparambil",
    },
  },
];

export const RECOGNITIONS = [
  { src: "/assets/dpiit-logo.png", alt: "DPIIT Startup India Recognition" },
  { src: "/assets/kerala-startup.png", alt: "Kerala Startup Mission Recognition" },
];
