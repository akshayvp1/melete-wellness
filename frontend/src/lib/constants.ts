import {
  Download,
  Video,
  Shield,
  ShieldCheck,
  Clock,
  Sparkles,
  Users,
  Stethoscope,
  HeartHandshake,
  MessageCircle,
  CalendarClock,
  Languages,
  FileText,
  Expand,
  GraduationCap,
  Briefcase,
  Award,
  Megaphone,
  BookOpen,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  The one background the whole page shares                          */
/* ------------------------------------------------------------------ */

export const PAGE_GRADIENT =
  "bg-gradient-to-t from-[#0A6C55] via-[#4AB88F] to-white";

/* ------------------------------------------------------------------ */
/*  External links                                                     */
/* ------------------------------------------------------------------ */

export const APP_STORE_URL =
  "https://apps.apple.com/in/app/melete-find-your-psychologist/id6747531288";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.melete";
export const EXPERT_PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.melete.expert";

/* ------------------------------------------------------------------ */
/*  Navigation                                                          */
/* ------------------------------------------------------------------ */

export const NAV_LINKS = [
  { label: "Service", href: "/user/service" },
  { label: "About", href: "/user/about" },
  { label: "Experts", href: "/user/experts" },
];

/* ------------------------------------------------------------------ */
/*  Consultation steps                                                  */
/* ------------------------------------------------------------------ */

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
    desc: "Video or audio — flexible scheduling",
    icon: Video,
  },
];

/* ------------------------------------------------------------------ */
/*  AI support features                                                 */
/* ------------------------------------------------------------------ */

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

/* ------------------------------------------------------------------ */
/*  For professionals                                                   */
/* ------------------------------------------------------------------ */

export const PROFESSIONAL_POINTS = [
  "Seamless onboarding through the Melete Expert Application",
  "Flexible working hours tailored to your availability",
  "Access clients and expand your practice across India",
  "Fully remote, secure, and confidential work environment",
  "Connect with a nationwide psychologist community",
];

/* ------------------------------------------------------------------ */
/*  Train & Empower — student training, internships, placement, and    */
/*  awareness programs                                                  */
/* ------------------------------------------------------------------ */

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

/* ------------------------------------------------------------------ */
/*  App feature set, split by audience                                  */
/* ------------------------------------------------------------------ */

export const APP_FEATURES = {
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

/** Per-audience hero copy for the AppFeatures toggle — makes the switch feel
 *  like it's addressing a different person, not just swapping a list. */
export const AUDIENCE_COPY = {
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

export const AUDIENCE_TOGGLE_OPTIONS: {
  key: "clients" | "professionals";
  label: string;
  icon: typeof Users;
}[] = [
  { key: "clients", label: "For Clients", icon: HeartHandshake },
  { key: "professionals", label: "For Professionals", icon: Stethoscope },
];

/* ------------------------------------------------------------------ */
/*  Gallery — "Moments from our programs"                              */
/*  Real photos, served from the Next.js `public` folder. Place the      */
/*  files below at:                                                     */
/*    public/images/bincy.jpg                                           */
/*    public/images/group.jpg                                           */
/*    public/images/pranav.jpg                                          */
/*    public/images/prize.jpg                                           */
/*    public/images/program.jpg                                         */
/*  (adjust the extension here if any of yours are .png/.jpeg/.webp).   */
/*  Each row reuses the same 5 photos in a different order so every     */
/*  marquee strip still has enough items to loop without a seam —       */
/*  add more entries to any row once you have more real photos.         */
/* ------------------------------------------------------------------ */

export type GalleryItem = { src: string; caption: string; tag: string };

const OUTREACH: GalleryItem = {
  src: "/images/program.jpeg",
  caption: "Melete outreach program in action",
  tag: "Outreach",
};

const GROUP: GalleryItem = {
  src: "/images/group.jpeg",
  caption: "Interactive mental wellness group session",
  tag: "Community",
};

const BINCY: GalleryItem = {
  src: "/images/bincy.jpeg",
  caption: "One-on-one psychological support session",
  tag: "Professional Care",
};

const PRANAV: GalleryItem = {
  src: "/images/pranav.jpeg",
  caption: "Expert-led mental health awareness session",
  tag: "Professional Care",
};

const PRIZE: GalleryItem = {
  src: "/images/prize.jpeg",
  caption: "Recognizing participants at a wellness event",
  tag: "Community",
};

export const GALLERY_ITEMS: GalleryItem[] = [
  OUTREACH,
  GROUP,
  BINCY,
  PRIZE,
  PRANAV,
];

export const ALL_GALLERY_ITEMS: GalleryItem[] = GALLERY_ITEMS;

/** Quick-glance impact numbers shown above the gallery, count up into view. */
export const GALLERY_STATS = [
  { value: 10, suffix: "+", label: "programs run" },
  { value: 10, suffix: "+", label: "cities reached" },
  { value: 500, suffix: "+", label: "lives touched" },
];

/* ------------------------------------------------------------------ */
/*  Collaborators                                                       */
/* ------------------------------------------------------------------ */

export const COLLABORATORS = [
  "Sunrise Public School",
  "Trivandrum Medical College",
  "CareWell Hospitals",
  "IIT Alumni Wellness Cell",
  "Kerala Startup Mission",
  "MindBridge NGO",
];

/* ------------------------------------------------------------------ */
/*  Footer                                                              */
/* ------------------------------------------------------------------ */

export const FOOTER_COLUMNS: {
  title: string;
  links: { label: string; href: string }[];
}[] = [
  {
    title: "Company",
    links: [
      { label: "Service", href: "http://localhost:3000/user/service" },
      { label: "Contact Us", href: "http://localhost:3000/user/contact" },
    ],
  },
  {
    title: "Specialized Care",
    links: [
      {
        label: "Child Support",
        href: "http://localhost:3000/user/child-support",
      },
      {
        label: "Adult Support",
        href: "http://localhost:3000/user/adult-support",
      },
      {
        label: "Parent Support",
        href: "http://localhost:3000/user/parent-support",
      },
      {
        label: "Pregnancy Support",
        href: "http://localhost:3000/user/pregnancy-support",
      },
      {
        label: "Old Age Support",
        href: "http://localhost:3000/user/oldage-support",
      },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "http://localhost:3000/privacy" },
      {
        label: "Terms of Service",
        href: "http://localhost:3000/terms-and-condition",
      },
    ],
  },
];
