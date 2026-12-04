/** App feature lists per audience (clients / professionals). */

import {
  BookOpen,
  CalendarClock,
  Expand,
  FileText,
  HeartHandshake,
  Languages,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";

export type Audience = "clients" | "professionals";

export interface AppFeature {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export const APP_FEATURES: Record<Audience, AppFeature[]> = {
  clients: [
    {
      icon: Video,
      title: "Video & Audio Sessions",
      desc: "Meet your psychologist face-to-face or by voice, from wherever you feel most comfortable.",
    },
    {
      icon: ShieldCheck,
      title: "Verified Professionals",
      desc: "Every psychologist on Melete is background-checked before they see a client.",
    },
    {
      icon: CalendarClock,
      title: "Instant Booking",
      desc: "Connect with a qualified psychologist instantly through a simple and seamless booking process.",
    },
    {
      icon: BookOpen,
      title: "Wellness Tools",
      desc: "Stay on track with guided meditation, guided imagery, relaxation music, habit building, goal setting, and a personal diary.",
    },
    {
      icon: Sparkles,
      title: "24/7 AI Support",
      desc: "Get immediate, empathetic support from our AI companion any time you need to talk.",
    },
    {
      icon: Languages,
      title: "Multilingual Care",
      desc: "Consult in the language you think in  English, Hindi, Malayalam, and more.",
    },
  ],
  professionals: [
    {
      icon: FileText,
      title: "Digital Session Notes",
      desc: "Keep structured, secure notes for every client, accessible only to you.",
    },
    {
      icon: CalendarClock,
      title: "On Duty / Off Duty",
      desc: "Go on duty whenever you're available and switch off duty anytime. Receive consultation requests only when you're ready.",
    },
    {
      icon: Users,
      title: "Growing Client Base",
      desc: "Reach clients across India without spending on marketing or admin overhead.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Payments",
      desc: "Get paid reliably for every completed session, tracked in one simple dashboard.",
    },
    {
      icon: Video,
      title: "Video & Audio Consultations",
      desc: "Conduct secure video and audio consultations with clients directly through the platform.",
    },
    {
      icon: Expand,
      title: "Practice Insights",
      desc: "See session history, client trends, and ratings to grow your practice with confidence.",
    },
  ],
};

/** Per-audience headline, copy and stat shown above the feature list. */
export const AUDIENCE_COPY: Record<
  Audience,
  { eyebrow: string; heading: string; body: string; stat: { value: string; label: string } }
> = {
  clients: {
    eyebrow: "For Clients",
    heading: "Care that fits your life",
    body: "Book a session in minutes, access guided wellness tools, and lean on 24/7 AI support whenever you need guidance.",
    stat: { value: "100+", label: "sessions held" },
  },
  professionals: {
    eyebrow: "For Professionals",
    heading: "A practice that runs itself",
    body: "Choose when you want to work with On Duty and Off Duty controls, and receive consultation requests whenever you're available.",
    stat: { value: "100+", label: "psychologists onboard" },
  },
};

export const AUDIENCE_TOGGLE_OPTIONS: { key: Audience; label: string; icon: LucideIcon }[] = [
  { key: "clients", label: "For Clients", icon: HeartHandshake },
  { key: "professionals", label: "For Professionals", icon: Stethoscope },
];
