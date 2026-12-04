/** Home page copy: hero, consultation steps, AI features, professionals, training. */

import {
  Award,
  Briefcase,
  Clock,
  Download,
  HeartHandshake,
  Megaphone,
  Shield,
  Sparkles,
  Users,
  Video,
} from "lucide-react";

/** Hero */

export const HERO_POINTS = [
  "Caring, licensed professionals",
  "For children, parents, adults & seniors",
];

export const HERO_STATS = [
  { value: "100+", label: "Sessions" },
  { value: "100+", label: "Psychologists" },
];

/** Consultation steps */

export const STEPS = [
  {
    n: "01",
    title: "Download the Melete app",
    desc: "Available free on iOS and Android",
    icon: Download,
  },
  {
    n: "02",
    title: "Choose your psychologist",
    desc: "Browse verified professionals by specialty",
    icon: Users,
  },
  {
    n: "03",
    title: "Book a consultation",
    desc: "Video or Audio",
    icon: Video,
  },
];

/** AI support features */

export const AI_FEATURES = [
  {
    icon: Clock,
    title: "24/7 Availability",
    desc: "Immediate emotional support anytime, day or night — no appointments, no waiting.",
  },
  {
    icon: Shield,
    title: "Private & Confidential",
    desc: "All conversations are encrypted end-to-end. Share freely in a safe space.",
  },
  {
    icon: Sparkles,
    title: "Instant Responses",
    desc: "Empathetic guidance the moment you reach out, with care and compassion.",
  },
  {
    icon: HeartHandshake,
    title: "Completely Free",
    desc: "AI-powered mental health support at absolutely no cost to you.",
  },
];

/** For professionals */

export const PROFESSIONAL_POINTS = [
  "Seamless onboarding through the Melete Expert Application",
  "Flexible working hours tailored to your availability",
  "Access clients and expand your practice across India",
  "Fully remote, secure, and confidential work environment",
  "Connect with a nationwide psychologist community",
];

/** Train & Empower: student training, internships, placement and awareness programs */

export const TRAIN_AND_EMPOWER_INTRO = {
  heading: "Train & Empower",
  body: "We train psychology students through structured programs and internships to build practical skills and confidence.",
};

export const TRAIN_AND_EMPOWER_FEATURES = [
  {
    icon: Briefcase,
    title: "Internship Opportunities",
    desc: "Hands-on internship experience with real-world exposure under expert supervision.",
  },
  {
    icon: Award,
    title: "Placement Assistance",
    desc: "We provide placement assistance and assurance based on students' performance, connecting talent with the right opportunities.",
  },
  {
    icon: Megaphone,
    title: "Awareness & Stigma Breaking",
    desc: "We conduct awareness programs, workshops, and campaigns to promote mental well-being and break the stigma around mental health.",
  },
];
