"use client";

/**
 * Melete — India's Leading Psychologist Network
 * Single-file Next.js (TypeScript) landing page, built on shadcn/ui + Tailwind.
 *
 * ── DESIGN SYSTEM ───────────────────────────────────────────────────
 *   ink (deep bg)   #0A2620
 *   primary         #0E6B54   (brand emerald)
 *   primary-deep    #0A4F3F   (hover / pressed)
 *   sage-100        #DCEAE3   (tints, chips)
 *   sage-50         #EFF5F1   (section washes)
 *   warm            #FBF9F5   (paper white — not pure #fff)
 *   sand (accent)   #E7A96B   (used once: the "human warmth" signal —
 *                    the AI-support card and the signature glow only)
 *   ink-text        #12241F
 *   muted-text      #4B5B56
 *
 * Type: Fraunces (display serif, headings only, restrained) paired with
 * Inter (body + UI). Add both via next/font in your root layout:
 *
 *   import { Fraunces, Inter } from "next/font/google";
 *   const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display" });
 *   const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
 *   // <body className={`${fraunces.variable} ${inter.variable}`}>
 *
 * ── BACKGROUND ──────────────────────────────────────────────────────
 * One gradient, everywhere: `PAGE_GRADIENT` below, applied to the navbar
 * and every section, with NO hard seams (no borders, no wave dividers)
 * between sections — the page reads as one continuous surface, and the
 * ambient ConnectionField ties every section together visually.
 *
 * ── SIGNATURE ELEMENT ───────────────────────────────────────────────
 * Melete's real subject isn't geography — it's connection. A single
 * ambient "ConnectionField" canvas sits fixed behind the entire page:
 * quiet, drifting nodes that link to their nearest neighbours, never
 * a map, never labelled.
 *
 * Dependencies expected in the host project:
 *   framer-motion, lucide-react, next/image, next/font
 *   shadcn/ui: button, card, badge, separator, aspect-ratio
 *     npx shadcn@latest add button card badge separator aspect-ratio
 *   (The clients/professionals switcher is a small self-built toggle, not
 *   shadcn's Tabs — see AudienceToggle — so shadcn's tabs isn't required.)
 */

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useTransform, type Variants } from "framer-motion";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn } from "@/lib/utils";

/**
 * NOTE ON shadcn <Button>: link-buttons below apply `buttonVariants(...)`
 * directly to an <a>, instead of `<Button asChild><a>...</a></Button>`.
 * asChild requires Button to wrap Radix's <Slot>, which the stock
 * `npx shadcn add button` output doesn't always include. This works with
 * the default component as-is. If your Button supports asChild, feel
 * free to swap back to that pattern.
 */
import {
  Menu,
  X,
  Download,
  Video,
  Shield,
  ShieldCheck,
  Clock,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Users,
  Stethoscope,
  HeartHandshake,
  Building2,
  MessageCircle,
  CalendarClock,
  Languages,
  FileText,
  Expand,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  The one background the whole page shares                          */
/* ------------------------------------------------------------------ */

const PAGE_GRADIENT = "bg-gradient-to-br from-[#4ab88f] via-[#F7F8F2] to-[#EEF6F1]";

/* ------------------------------------------------------------------ */
/*  Motion primitives                                                  */
/* ------------------------------------------------------------------ */

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

/* ------------------------------------------------------------------ */
/*  Content                                                             */
/* ------------------------------------------------------------------ */

const NAV_LINKS = [
  { label: "Service", href: "/user/service" },
  { label: "About", href: "/user/about" },
  { label: "Experts", href: "/user/experts" },
];

const STEPS = [
  { n: "01", title: "Download the Melete app", desc: "Available free on iOS and Android", icon: Download },
  { n: "02", title: "Choose your psychologist", desc: "Browse verified professionals by specialty", icon: Users },
  { n: "03", title: "Book a consultation", desc: "Video or audio — flexible scheduling", icon: Video },
];

const AI_FEATURES = [
  { icon: Clock, title: "24/7 Availability", desc: "Immediate emotional support anytime, day or night — no appointments, no waiting." },
  { icon: Shield, title: "Private & Confidential", desc: "All conversations are encrypted end-to-end. Share freely in a safe space." },
  { icon: Sparkles, title: "Instant Responses", desc: "Empathetic guidance the moment you reach out, with care and compassion." },
  { icon: HeartHandshake, title: "Completely Free", desc: "AI-powered mental health support at absolutely no cost to you." },
];

const PROFESSIONAL_POINTS = [
  "Seamless onboarding through the Melete Expert Application",
  "Flexible working hours tailored to your availability",
  "Access clients and expand your practice across India",
  "Fully remote, secure, and confidential work environment",
  "Connect with a nationwide psychologist community",
];

/** App feature set, split by audience — powers the AudienceToggle + AppFeatures below. */
const APP_FEATURES = {
  clients: [
    { icon: Video, title: "Video & Audio Sessions", desc: "Meet your psychologist face-to-face or by voice, from wherever you feel most comfortable." },
    { icon: ShieldCheck, title: "Verified Professionals", desc: "Every psychologist on Melete is licensed and background-checked before they see a client." },
    { icon: CalendarClock, title: "Flexible Scheduling", desc: "Book, reschedule, or cancel sessions in a few taps — around your day, not the other way round." },
    { icon: MessageCircle, title: "Secure Messaging", desc: "Message your psychologist between sessions through an encrypted, private thread." },
    { icon: Sparkles, title: "24/7 AI Support", desc: "Get immediate, empathetic support from our AI companion any time you need to talk." },
    { icon: Languages, title: "Multilingual Care", desc: "Consult in the language you think in — English, Hindi, Malayalam, and more." },
  ],
  professionals: [
    { icon: FileText, title: "Digital Session Notes", desc: "Keep structured, secure notes for every client, accessible only to you." },
    { icon: CalendarClock, title: "Availability Controls", desc: "Set your own hours and let clients book directly into the slots that work for you." },
    { icon: Users, title: "Growing Client Base", desc: "Reach clients across India without spending on marketing or admin overhead." },
    { icon: ShieldCheck, title: "Secure Payments", desc: "Get paid reliably for every completed session, tracked in one simple dashboard." },
    { icon: MessageCircle, title: "In-App Messaging", desc: "Stay reachable between sessions through the same encrypted messaging clients use." },
    { icon: Expand, title: "Practice Insights", desc: "See session history, client trends, and ratings to grow your practice with confidence." },
  ],
};

/** Per-audience hero copy for the AppFeatures toggle — makes the switch feel
 *  like it's addressing a different person, not just swapping a list. */
const AUDIENCE_COPY = {
  clients: {
    eyebrow: "For Clients",
    heading: "Care that fits your life",
    body: "Book a session in minutes, message your psychologist between visits, and lean on 24/7 AI support whenever you need to talk.",
    stat: { value: "100+", label: "sessions held" },
  },
  professionals: {
    eyebrow: "For Professionals",
    heading: "A practice that runs itself",
    body: "Set your own hours, keep secure session notes, and get paid reliably — while Melete brings clients to you across India.",
    stat: { value: "100+", label: "psychologists onboard" },
  },
};

/** Two curated rows for the "Moments from our programs" marquee. Each row
 *  should have at least 4 items so the looped strip never shows a seam.
 *  These are DUMMY preview images (picsum.photos, seeded so they stay
 *  consistent on every load) — swap `src` for your real program photos
 *  whenever you have them; nothing else needs to change. */
const GALLERY_ROW_1 = [
  { src: "https://picsum.photos/seed/melete-schools/900/700", caption: "Campus mental-health awareness drive", tag: "Schools" },
  { src: "https://picsum.photos/seed/melete-community/900/700", caption: "Group therapy & peer-support circle", tag: "Community" },
  { src: "https://picsum.photos/seed/melete-workplace/900/700", caption: "Corporate wellness workshop", tag: "Workplace" },
  { src: "https://picsum.photos/seed/melete-family/900/700", caption: "Parenting & family counselling session", tag: "Family" },
  { src: "https://picsum.photos/seed/melete-teens/900/700", caption: "Teen peer-mentorship orientation", tag: "Youth" },
  { src: "https://picsum.photos/seed/melete-clinic/900/700", caption: "Free walk-in screening camp", tag: "Community" },
];

const GALLERY_ROW_2 = [
  { src: "https://picsum.photos/seed/melete-elders/900/700", caption: "Community outreach for senior citizens", tag: "Elder care" },
  { src: "https://picsum.photos/seed/melete-youth/900/700", caption: "Expert-led panel on adolescent wellbeing", tag: "Youth" },
  { src: "https://picsum.photos/seed/melete-resilience/900/700", caption: "Family resilience & coping workshop", tag: "Family" },
  { src: "https://picsum.photos/seed/melete-stress/900/700", caption: "Workplace stress management seminar", tag: "Workplace" },
  { src: "https://picsum.photos/seed/melete-newmoms/900/700", caption: "Postpartum support circle for new mothers", tag: "Pregnancy" },
  { src: "https://picsum.photos/seed/melete-training/900/700", caption: "Psychologist onboarding & training day", tag: "Professionals" },
];

const GALLERY_ROW_3 = [
  { src: "https://picsum.photos/seed/melete-college/900/700", caption: "College counselling cell launch", tag: "Schools" },
  { src: "https://picsum.photos/seed/melete-hrteam/900/700", caption: "HR + Melete wellbeing partnership day", tag: "Workplace" },
  { src: "https://picsum.photos/seed/melete-fieldvisit/900/700", caption: "Rural outreach field visit", tag: "Community" },
  { src: "https://picsum.photos/seed/melete-caregivers/900/700", caption: "Caregiver support & self-care workshop", tag: "Family" },
  { src: "https://picsum.photos/seed/melete-helpline/900/700", caption: "24/7 helpline volunteer briefing", tag: "Community" },
  { src: "https://picsum.photos/seed/melete-graduation/900/700", caption: "Certified-expert graduation ceremony", tag: "Professionals" },
];

/** Quick-glance impact numbers shown above the gallery, count up into view. */
const GALLERY_STATS = [
  { value: 120, suffix: "+", label: "programs run" },
  { value: 40, suffix: "+", label: "cities reached" },
  { value: 5000, suffix: "+", label: "lives touched" },
];


const COLLABORATORS = [
  "Sunrise Public School",
  "Trivandrum Medical College",
  "CareWell Hospitals",
  "IIT Alumni Wellness Cell",
  "Kerala Startup Mission",
  "MindBridge NGO",
];

const FOOTER_COLUMNS: { title: string; links: { label: string; href: string }[] }[] = [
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
      { label: "Child Support", href: "http://localhost:3000/user/child-support" },
      { label: "Adult Support", href: "http://localhost:3000/user/adult-support" },
      { label: "Parent Support", href: "http://localhost:3000/user/parent-support" },
      { label: "Pregnancy Support", href: "http://localhost:3000/user/pregnancy-support" },
      { label: "Old Age Support", href: "http://localhost:3000/user/oldage-support" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "http://localhost:3000/privacy" },
      { label: "Terms of Service", href: "http://localhost:3000/terms-and-condition" },
    ],
  },
];

const APP_STORE_URL = "https://apps.apple.com/in/app/melete-find-your-psychologist/id6747531288";
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.melete";
const EXPERT_PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.melete.expert";

/* ------------------------------------------------------------------ */
/*  ConnectionField — the ambient, page-wide signature                */
/*  A fixed canvas of quiet drifting nodes, linked to near neighbours. */
/*  This is what ties every section together into one continuous      */
/*  surface instead of stacked, separate blocks.                      */
/* ------------------------------------------------------------------ */

function ConnectionField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    type Node = { x: number; y: number; vx: number; vy: number };
    let nodes: Node[] = [];

    const resize = () => {
      width = window.innerWidth;
      height = document.documentElement.scrollHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.round((width * height) / 42000);
      nodes = Array.from({ length: Math.min(count, 130) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
      }));
    };

    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    const linkDist = 150;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        if (!reduceMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i];
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < linkDist) {
            ctx.strokeStyle = `rgba(10, 79, 63, ${0.14 * (1 - dist / linkDist)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const n of nodes) {
        ctx.fillStyle = "rgba(10, 79, 63, 0.3)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 opacity-60"
    />
  );
}

/* ------------------------------------------------------------------ */
/*  AuroraFlow — soft, drifting gradient blobs                         */
/*  Large blurred color fields slowly drift and breathe in place,      */
/*  the same "aurora"-style movement as the reference clip, but in     */
/*  Melete's own palette (emerald / sand / sage) instead of a generic  */
/*  blue-purple mesh. This is the deepest layer — curves and the node  */
/*  network sit on top of it — so the whole background feels alive.    */
/* ------------------------------------------------------------------ */

function AuroraFlow() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-30 overflow-hidden">
      <style>{`
        @keyframes melete-aurora-1 {
          0%, 100% { transform: translate(-8%, -6%) scale(1) rotate(0deg); }
          50% { transform: translate(14%, 20%) scale(1.25) rotate(8deg); }
        }
        @keyframes melete-aurora-2 {
          0%, 100% { transform: translate(8%, 6%) scale(1) rotate(0deg); }
          50% { transform: translate(-20%, -16%) scale(1.3) rotate(-10deg); }
        }
        @keyframes melete-aurora-3 {
          0%, 100% { transform: translate(0%, 0%) scale(1); }
          50% { transform: translate(-14%, 18%) scale(1.16); }
        }
        @keyframes melete-aurora-4 {
          0%, 100% { transform: translate(0%, 0%) rotate(-8deg) scale(1); opacity: 0.5; }
          50% { transform: translate(-6%, 10%) rotate(4deg) scale(1.1); opacity: 0.75; }
        }
        .melete-aurora-1 { animation: melete-aurora-1 22s ease-in-out infinite; }
        .melete-aurora-2 { animation: melete-aurora-2 28s ease-in-out infinite; }
        .melete-aurora-3 { animation: melete-aurora-3 26s ease-in-out infinite; }
        .melete-aurora-4 { animation: melete-aurora-4 34s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .melete-aurora-1, .melete-aurora-2, .melete-aurora-3, .melete-aurora-4 { animation: none; }
        }
      `}</style>
      <div className="melete-aurora-1 absolute -left-52 -top-40 h-[560px] w-[560px] rounded-full bg-[#0E6B54]/25 blur-[110px]" />
      <div className="melete-aurora-2 absolute -right-40 top-1/3 h-[520px] w-[520px] rounded-full bg-[#E7A96B]/25 blur-[110px]" />
      <div className="melete-aurora-3 absolute -bottom-48 left-1/4 h-[620px] w-[620px] rounded-full bg-[#DCEAE3]/70 blur-[120px]" />
      {/* diagonal-cut accent field — a large soft rotated slab drifting behind
          the hero, echoing the reference clip's angled corner shape without
          literally copying it (kept abstract + on-brand, sits far back) */}
      <div className="melete-aurora-4 absolute -right-1/4 -top-1/4 h-[900px] w-[900px] bg-gradient-to-br from-[#0E6B54]/18 via-transparent to-[#E7A96B]/14 blur-[90px] [clip-path:polygon(30%_0%,100%_0%,100%_70%,0%_100%)]" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  BackgroundCurves — the interconnecting ribbon                     */
/*  Two soft S-curve ribbons run the full height of the page, each     */
/*  drifting slowly at its own pace, plus a thin trace line with a     */
/*  flowing dash animation along it — so the background itself feels   */
/*  alive and in motion, not a static decoration. Nothing here is a    */
/*  boxed section; it's one continuous surface behind everything.      */
/* ------------------------------------------------------------------ */

function BackgroundCurves() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
      <style>{`
        @keyframes melete-curve-drift-a {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(30px, -46px) scale(1.02); }
        }
        @keyframes melete-curve-drift-b {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(-36px, 40px) scale(1.015); }
        }
        @keyframes melete-curve-flow {
          to { stroke-dashoffset: -240; }
        }
        .melete-curve-a { animation: melete-curve-drift-a 18s ease-in-out infinite; }
        .melete-curve-b { animation: melete-curve-drift-b 22s ease-in-out infinite; }
        .melete-curve-trace { animation: melete-curve-flow 7s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .melete-curve-a, .melete-curve-b, .melete-curve-trace { animation: none; }
        }
      `}</style>
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 5200"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* back layer — soft pale ribbon; opacity raised so it actually
            reads against the gradient instead of disappearing into it */}
        <g className="melete-curve-a">
          <path
            d="M0,120 C 340,340 220,620 520,760 C 900,930 1180,760 1440,980
               L1440,1900 C 1180,1720 940,1980 620,1860 C 300,1740 260,2020 0,1900
               L0,2900 C 300,2760 420,3040 700,2920 C 1020,2780 1180,3060 1440,2940
               L1440,3900 C 1140,3760 980,4020 660,3900 C 360,3790 260,4060 0,3940
               L0,5200 L1440,5200 L1440,120 Z"
            fill="rgba(255,255,255,0.55)"
          />
        </g>

        {/* second layer — emerald-tinted ribbon offset the other way,
            drifting on its own independent rhythm for depth */}
        <g className="melete-curve-b">
          <path
            d="M1440,300 C 1100,480 1220,780 900,900 C 560,1030 320,860 0,1080
               L0,2100 C 320,1940 540,2200 860,2080 C 1180,1960 1220,2220 1440,2100
               L1440,3200 C 1120,3060 1000,3320 680,3200 C 380,3090 300,3360 0,3240
               L0,4300 C 320,4160 460,4420 780,4300 C 1080,4180 1220,4440 1440,4320 Z"
            fill="rgba(14,107,84,0.10)"
          />
        </g>

        {/* thin traced lines with a flowing dash animation — a clearly
            visible current running the length of the ribbon */}
        <g
          className="melete-curve-trace"
          fill="none"
          stroke="rgba(10,38,32,0.30)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="10 16"
        >
          <path d="M0,120 C 340,340 220,620 520,760 C 900,930 1180,760 1440,980" />
          <path d="M1440,1900 C 1180,1720 940,1980 620,1860 C 300,1740 260,2020 0,1900" />
          <path d="M0,2900 C 300,2760 420,3040 700,2920 C 1020,2780 1180,3060 1440,2940" />
          <path d="M1440,3900 C 1140,3760 980,4020 660,3900 C 360,3790 260,4060 0,3940" />
        </g>

        {/* a second, sand-accent trace along the emerald ribbon — gives the
            background two distinct curve motifs instead of a single line */}
        <g
          className="melete-curve-trace"
          fill="none"
          stroke="rgba(231,169,107,0.32)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="6 18"
        >
          <path d="M1440,300 C 1100,480 1220,780 900,900 C 560,1030 320,860 0,1080" />
          <path d="M0,2100 C 320,1940 540,2200 860,2080 C 1180,1960 1220,2220 1440,2100" />
          <path d="M1440,3200 C 1120,3060 1000,3320 680,3200 C 380,3090 300,3360 0,3240" />
        </g>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Shared building blocks                                             */
/* ------------------------------------------------------------------ */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <Badge
      variant="secondary"
      className="rounded-full border-none bg-white/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A4F3F]"
    >
      {children}
    </Badge>
  );
}

function StoreButtons({ variant = "primary" }: { variant?: "primary" | "ghost" }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noreferrer"
        className={cn(
          buttonVariants({ size: "lg" }),
          "rounded-full",
          variant === "primary"
            ? "bg-[#0E6B54] text-white hover:bg-[#0A4F3F]"
            : "bg-white text-[#0A4F3F] hover:bg-white/80"
        )}
      >
        <Download className="mr-1.5 h-4 w-4" />
        App Store
      </a>
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noreferrer"
        className={cn(
          buttonVariants({ size: "lg", variant: "outline" }),
          "rounded-full border-[#0E6B54]/25 text-[#0A4F3F] hover:bg-white/60"
        )}
      >
        <Download className="mr-1.5 h-4 w-4" />
        Play Store
      </a>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Navbar — same gradient as the page, so it never reads as separate  */
/* ------------------------------------------------------------------ */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled || open ? "bg-[#FBF9F5]/85 backdrop-blur-md" : "bg-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:h-24">
        <a href="/" className="flex shrink-0 items-center">
          <Image
            src="/assets/Melete-logo-2.svg"
            alt="Melete"
            width={220}
            height={64}
            priority
            className="h-12 w-auto sm:h-14 lg:h-16"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-[#0A4F3F]/80 transition-colors hover:text-[#0A4F3F]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="/user/login"
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "rounded-full text-[#0A4F3F] hover:bg-white/50 hover:text-[#0A4F3F]"
            )}
          >
            Login
          </a>
          <a
            href="/user/experts"
            className={cn(buttonVariants(), "rounded-full bg-[#0E6B54] hover:bg-[#0A4F3F]")}
          >
            Find an Expert
          </a>
        </div>

        <button
          className="grid h-9 w-9 place-items-center rounded-full text-[#0A4F3F] md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden bg-[#FBF9F5]/95 backdrop-blur-md md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className="text-base font-medium text-[#0A4F3F]"
                >
                  {link.label}
                </a>
              ))}
              <Separator className="bg-white/50" />
              <a
                href="/user/login"
                onClick={closeMenu}
                className={cn(buttonVariants({ variant: "outline" }), "rounded-full border-[#0E6B54]/25 text-[#0A4F3F]")}
              >
                Login
              </a>
              <a
                href="/user/experts"
                onClick={closeMenu}
                className={cn(buttonVariants(), "rounded-full bg-[#0E6B54] hover:bg-[#0A4F3F]")}
              >
                Find an Expert
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // as you scroll past the hero, the image slides, tilts, and scales —
  // a clearly visible motion tied to scroll position, not a subtle drift
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const imageX = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const imageRotate = useTransform(scrollYProgress, [0, 1], [0, 6]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.3]);

  return (
    <section ref={sectionRef} className="pb-14 pt-28 sm:pb-24 sm:pt-40">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:gap-14 lg:grid-cols-2">
        <motion.div initial="hidden" animate="show" variants={stagger}>
          <motion.div variants={fadeUp}>
            <Eyebrow>India&rsquo;s Leading Psychologist Network</Eyebrow>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            custom={1}
            className="mt-6 font-[var(--font-display,serif)] text-4xl font-bold leading-[1.1] tracking-tight text-[#12241F] sm:text-5xl"
          >
            Take Control of Your{" "}
            <span className="text-[#0A4F3F]">Mental Well-Being</span>
          </motion.h1>

          <motion.ul variants={fadeUp} custom={2} className="mt-6 space-y-3">
            {[
              "Caring, licensed professionals",
              "For children, parents, adults & seniors",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-[#12241F]/75">
                <CheckCircle2 size={18} className="shrink-0 text-[#0E6B54]" />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>

          <motion.div variants={fadeUp} custom={3} className="mt-9">
            <StoreButtons />
          </motion.div>

          <motion.div variants={fadeUp} custom={4} className="mt-10">
            <Separator className="bg-white/50" />
            <div className="mt-8 flex gap-10">
              {[
                { value: "100+", label: "Sessions" },
                { value: "100+", label: "Psychologists" },
              ].map((s) => (
                <div key={s.label}>
                  <div className="font-[var(--font-display,serif)] text-3xl font-bold text-[#0A4F3F]">
                    {s.value}
                  </div>
                  <div className="text-sm text-[#12241F]/70">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex w-full justify-center"
        >
          {/* scroll-tied layer: slides, tilts, and scales as the page scrolls */}
          <motion.div style={{ y: imageY, x: imageX, rotate: imageRotate, scale: imageScale, opacity: imageOpacity }}>
            {/* idle layer: a slow, continuous float so the image is always
                gently alive, even before you scroll */}
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image
                src="/assets/wellness-care.png"
                alt="Wellness Care"
                width={700}
                height={700}
                className="h-auto w-full max-w-xl object-contain"
                priority
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Consultation steps                                                 */
/* ------------------------------------------------------------------ */

function ConsultationSteps() {
  return (
    <section className="py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={stagger}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div variants={fadeUp}><Eyebrow>Getting started</Eyebrow></motion.div>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="mt-5 font-[var(--font-display,serif)] text-3xl font-bold tracking-tight text-[#12241F] sm:text-4xl"
          >
            Looking for a Consultation?
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="mt-4 text-[#12241F]/70">
            Melete connects you with India&rsquo;s top-rated psychologists for trusted, professional mental health support.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={stagger}
          className="relative mt-14 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          <div className="pointer-events-none absolute left-0 right-0 top-14 hidden h-px bg-gradient-to-r from-transparent via-[#0E6B54]/25 to-transparent md:block" />

          {STEPS.map((step, i) => (
            <motion.div key={step.n} variants={fadeUp} custom={i}>
              <Card className="h-full rounded-2xl border-white/50 bg-white/70 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#0E6B54] text-white">
                      <step.icon size={19} />
                    </span>
                    <span className="font-[var(--font-display,serif)] text-2xl font-bold text-white/70">{step.n}</span>
                  </div>
                  <CardTitle className="mt-4 text-lg">{step.title}</CardTitle>
                  <CardDescription>{step.desc}</CardDescription>
                </CardHeader>
                {step.n === "01" && (
                  <CardContent>
                    <StoreButtons />
                  </CardContent>
                )}
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  On-demand + AI                                                     */
/* ------------------------------------------------------------------ */

function OnDemandAndAI() {
  return (
    <section className="py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="grid grid-cols-1 gap-10 sm:gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center"
        >
          <motion.div variants={fadeUp}>
            <Eyebrow>On-Demand Consultation</Eyebrow>
            <h2 className="mt-5 font-[var(--font-display,serif)] text-3xl font-bold tracking-tight text-[#12241F] sm:text-4xl">
              Get immediate support when you need it most
            </h2>
            <p className="mt-4 max-w-md text-[#12241F]/70">
              Flexible scheduling and trusted professionals, ready whenever you are.
            </p>

            <Card className="mt-8 rounded-2xl border-[#E7A96B]/30 bg-white/70">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#E7A96B]/20 text-[#E7A96B]">
                    <Sparkles size={18} />
                  </span>
                  <Badge className="rounded-full border-none bg-transparent p-0 text-xs font-semibold uppercase tracking-wide text-[#E7A96B]">
                    AI-Powered
                  </Badge>
                </div>
                <CardTitle className="mt-3 text-xl text-[#12241F]">
                  Get Instant Calm with Free Quick AI Support
                </CardTitle>
                <CardDescription className="text-[#12241F]/70">
                  Experience immediate emotional support through our advanced AI companion, available 24/7.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="rounded-full bg-[#0E6B54] text-white hover:bg-[#0A4F3F]">
                  Talk to AI now
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={stagger} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {AI_FEATURES.map((f, i) => (
              <motion.div key={f.title} variants={fadeUp} custom={i}>
                <Card className="h-full rounded-2xl border-white/50 bg-white/60 transition-colors duration-300 hover:bg-white/80">
                  <CardHeader>
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0E6B54]/10 text-[#0E6B54]">
                      <f.icon size={18} />
                    </span>
                    <CardTitle className="mt-3 text-base text-[#12241F]">{f.title}</CardTitle>
                    <CardDescription className="text-[#12241F]/65">{f.desc}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  For professionals                                                  */
/* ------------------------------------------------------------------ */

function ForProfessionals() {
  return (
    <section className="py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2"
        >
          <motion.div variants={fadeUp} className="order-2 lg:order-1">
            <Card className="overflow-hidden rounded-3xl border-white/50 p-0 shadow-sm">
              <div className="relative h-96 w-full">
                {/* Plain <img>, not next/image — remote Unsplash URLs render
                    immediately without needing images.remotePatterns set in
                    next.config.js. Swap back to <Image fill .../> once your
                    config allows images.unsplash.com if you want next/image's
                    optimization. */}
                <img
                  src="https://picsum.photos/seed/melete-professional/1000/900"
                  alt="A psychologist reviewing session notes remotely"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </Card>
          </motion.div>

          <motion.div variants={fadeUp} custom={1} className="order-1 lg:order-2">
            <Eyebrow>For Professionals</Eyebrow>
            <h2 className="mt-5 font-[var(--font-display,serif)] text-3xl font-bold tracking-tight text-[#12241F] sm:text-4xl">
              Join India&rsquo;s Leading Psychologist Network
            </h2>
            <p className="mt-4 text-[#12241F]/70">
              Melete empowers licensed psychologists to provide high-quality mental health care across India, completely on their own terms.
            </p>

            <ul className="mt-7 space-y-3.5">
              {PROFESSIONAL_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#0E6B54]" />
                  <span className="text-sm text-[#12241F]/70">{point}</span>
                </li>
              ))}
            </ul>

            <a
              href={EXPERT_PLAY_STORE_URL}
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-8 rounded-full bg-[#0E6B54] hover:bg-[#0A4F3F]"
              )}
            >
              Join Network
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Gallery — "Moments from our programs"                              */
/*  Three rows of shadcn Cards, each auto-scrolling at its own speed    */
/*  and direction on an infinite CSS loop, for a fuller, more alive     */
/*  strip. Cards tilt and glow on hover. Pauses on hover/focus and      */
/*  respects prefers-reduced-motion. Clicking any card opens a full     */
/*  preview in a lightbox with prev/next navigation across all photos.  */
/* ------------------------------------------------------------------ */

type GalleryItem = { src: string; caption: string; tag: string };

const ALL_GALLERY_ITEMS: GalleryItem[] = [...GALLERY_ROW_1, ...GALLERY_ROW_2, ...GALLERY_ROW_3];

/** Drop-in replacement for a plain <img> inside the gallery: shows a soft
 *  shimmer while the dummy photo loads, fades it in once it's ready, and
 *  falls back to an on-brand icon tile if the image ever fails to load —
 *  so a photo placeholder is never a blank box. */
function GalleryImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  if (status === "error") {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0E6B54]/18 via-[#DCEAE3]/40 to-[#E7A96B]/18">
        <HeartHandshake className="text-[#0A4F3F]/45" size={30} />
        <span className="px-4 text-center text-[11px] font-medium text-[#0A4F3F]/50">{alt}</span>
      </div>
    );
  }

  return (
    <>
      {status === "loading" && (
        <div className="melete-shimmer absolute inset-0 bg-[#DCEAE3]/60" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={cn(
          className,
          "transition-opacity duration-700 ease-out",
          status === "loaded" ? "opacity-100" : "opacity-0"
        )}
      />
    </>
  );
}

/** Counts up from 0 to `value` once it scrolls into view — used for the
 *  quick-glance impact numbers above the gallery. */
function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          if (reduceMotion) {
            setDisplay(value);
            return;
          }
          const duration = 1400;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(eased * value));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [started, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

function GalleryRow({
  items,
  reverse = false,
  duration = 42,
  onSelect,
}: {
  items: GalleryItem[];
  reverse?: boolean;
  duration?: number;
  onSelect: (item: GalleryItem) => void;
}) {
  // Duplicated once so the strip can loop seamlessly at -50%.
  const track = [...items, ...items];

  return (
    <div
      className="marquee-mask relative overflow-hidden"
      style={{
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        maskImage:
          "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
      }}
    >
      <div
        className="flex w-max gap-5 will-change-transform hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]"
        style={{
          animation: `${reverse ? "melete-marquee-reverse" : "melete-marquee"} ${duration}s linear infinite`,
        }}
      >
        {track.map((item, i) => (
          <Card
            key={`${item.caption}-${i}`}
            tabIndex={0}
            role="button"
            aria-label={`Preview: ${item.caption}`}
            onClick={() => onSelect(item)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(item);
              }
            }}
            className="melete-gallery-card group relative w-[250px] shrink-0 cursor-pointer overflow-hidden rounded-3xl border-white/60 bg-white/70 p-0 shadow-md ring-1 ring-black/[0.03] transition-all duration-500 ease-out hover:-translate-y-2 hover:rotate-[-0.6deg] hover:shadow-2xl hover:shadow-[#0A4F3F]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6B54] sm:w-[300px]"
          >
            {/* animated gradient ring that sweeps in on hover */}
            <span className="melete-gallery-glow pointer-events-none absolute -inset-px z-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <AspectRatio ratio={4 / 3} className="relative z-[1]">
              {/* GalleryImage handles loading shimmer + graceful fallback,
                  so dummy photos always render something on-brand even if
                  the placeholder host is unreachable. */}
              <GalleryImage
                src={item.src}
                alt={item.caption}
                className="absolute inset-0 h-full w-full scale-[1.02] object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.13]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2620]/90 via-[#0A2620]/15 to-transparent transition-opacity duration-500 group-hover:from-[#0A2620]/95" />
              <Badge className="absolute left-3.5 top-3.5 rounded-full border-none bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#0A4F3F] backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-0.5">
                {item.tag}
              </Badge>
              <span className="absolute right-3.5 top-3.5 grid h-8 w-8 origin-center scale-75 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:scale-100 group-hover:bg-white/25 group-hover:opacity-100">
                <Expand size={15} />
              </span>
              <p className="absolute bottom-4 left-4 right-4 translate-y-1 text-sm font-medium text-white transition-transform duration-500 group-hover:translate-y-0">
                {item.caption}
              </p>
            </AspectRatio>
          </Card>
        ))}
      </div>
    </div>
  );
}

/** Full-size lightbox preview for a selected gallery moment, with
 *  prev/next navigation across every photo in the gallery. Closes on
 *  backdrop click, the close button, or Escape; arrow keys navigate. */
function GalleryLightbox({
  index,
  onClose,
  onStep,
}: {
  index: number | null;
  onClose: () => void;
  onStep: (delta: number) => void;
}) {
  const item = index !== null ? ALL_GALLERY_ITEMS[index] : null;

  useEffect(() => {
    if (item === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [item, onClose, onStep]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0A2620]/85 p-4 backdrop-blur-md sm:p-8"
          onClick={onClose}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStep(-1);
            }}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:grid"
          >
            <ArrowRight size={18} className="rotate-180" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStep(1);
            }}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:grid"
          >
            <ArrowRight size={18} />
          </button>

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-[#FBF9F5] shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-[#0A2620]/60 text-white backdrop-blur-sm transition-colors hover:bg-[#0A2620]/80"
            >
              <X size={18} />
            </button>
            <AspectRatio ratio={4 / 3}>
              <GalleryImage
                src={item.src.replace(/\/900\/700$/, "/1400/1050")}
                alt={item.caption}
                className="h-full w-full object-cover"
              />
            </AspectRatio>
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div>
                <p className="text-base font-medium text-[#12241F]">{item.caption}</p>
                <p className="mt-0.5 text-xs text-[#12241F]/50">
                  {(index ?? 0) + 1} of {ALL_GALLERY_ITEMS.length}
                </p>
              </div>
              <Badge className="rounded-full border-none bg-[#0E6B54]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#0A4F3F]">
                {item.tag}
              </Badge>
            </div>
            {/* mobile-only nav, since the floating arrows are hidden below sm */}
            <div className="flex items-center justify-between gap-3 border-t border-black/5 px-5 py-3 sm:hidden">
              <button
                onClick={() => onStep(-1)}
                className="text-sm font-medium text-[#0A4F3F]"
                aria-label="Previous photo"
              >
                ← Previous
              </button>
              <button
                onClick={() => onStep(1)}
                className="text-sm font-medium text-[#0A4F3F]"
                aria-label="Next photo"
              >
                Next →
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** A curated bento grid of five stand-out photos shown above the marquee
 *  rows — a large hero tile plus four supporting tiles, each scaling and
 *  fading in on its own delay, with a slow idle float so the section feels
 *  alive even before anyone scrolls or hovers. Clicking any tile opens the
 *  same lightbox, at the correct position in the full gallery. */
function FeaturedMoments({ onSelect }: { onSelect: (item: GalleryItem) => void }) {
  const featured = [
    ALL_GALLERY_ITEMS[0],
    ALL_GALLERY_ITEMS[7],
    ALL_GALLERY_ITEMS[13],
    ALL_GALLERY_ITEMS[3],
    ALL_GALLERY_ITEMS[16],
  ];
  const spans = [
    "col-span-2 row-span-2",
    "col-span-1 row-span-1",
    "col-span-1 row-span-1",
    "col-span-1 row-span-1",
    "col-span-1 row-span-1",
  ];

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={stagger}
      className="mx-auto grid max-w-6xl grid-cols-2 grid-rows-2 gap-4 px-4 sm:grid-cols-4 sm:gap-5"
    >
      {featured.map((item, i) => (
        <motion.div
          key={item.caption}
          variants={{
            hidden: { opacity: 0, scale: 0.9, y: 20 },
            show: {
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className={cn("melete-bento-float", spans[i])}
          style={{ animationDelay: `${i * 0.6}s` }}
        >
          <Card
            role="button"
            tabIndex={0}
            aria-label={`Preview: ${item.caption}`}
            onClick={() => onSelect(item)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(item);
              }
            }}
            className="group h-full w-full cursor-pointer overflow-hidden rounded-3xl border-white/60 bg-white/70 p-0 shadow-md ring-1 ring-black/[0.03] transition-all duration-500 hover:shadow-2xl hover:shadow-[#0A4F3F]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6B54]"
          >
            <div className="relative h-full min-h-[130px] w-full sm:min-h-[150px]">
              <GalleryImage
                src={item.src}
                alt={item.caption}
                className="absolute inset-0 h-full w-full scale-[1.02] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.1]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2620]/85 via-[#0A2620]/10 to-transparent" />
              <Badge className="absolute left-3 top-3 rounded-full border-none bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#0A4F3F] backdrop-blur-sm">
                {item.tag}
              </Badge>
              <p className={cn(
                "absolute bottom-3 left-3 right-3 font-medium text-white",
                i === 0 ? "text-base sm:text-lg" : "text-xs sm:text-sm"
              )}>
                {item.caption}
              </p>
              <span className="absolute right-3 top-3 grid h-7 w-7 scale-75 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                <Expand size={13} />
              </span>
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}

function Gallery() {
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: marqueeScroll } = useScroll({
    target: marqueeRef,
    offset: ["start end", "end start"],
  });
  // rows drift up/down at different rates as you scroll through the
  // section, layering on top of each row's own horizontal marquee motion
  const rowY1 = useTransform(marqueeScroll, [0, 1], [26, -26]);
  const rowY2 = useTransform(marqueeScroll, [0, 1], [-18, 18]);
  const rowY3 = useTransform(marqueeScroll, [0, 1], [34, -34]);

  const selectItem = (item: GalleryItem) => {
    const idx = ALL_GALLERY_ITEMS.indexOf(item);
    setPreviewIndex(idx === -1 ? 0 : idx);
  };

  const step = (delta: number) => {
    setPreviewIndex((curr) => {
      if (curr === null) return curr;
      const total = ALL_GALLERY_ITEMS.length;
      return (curr + delta + total) % total;
    });
  };

  return (
    <section className="py-14 sm:py-24">
      {/* Keyframes for the marquee and card glow — scoped here since this
          is the only section that uses them. */}
      <style>{`
        @keyframes melete-marquee {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        @keyframes melete-marquee-reverse {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes melete-gallery-glow-spin {
          to { --melete-angle: 360deg; }
        }
        @property --melete-angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        .melete-gallery-glow {
          background: conic-gradient(from var(--melete-angle), #0E6B54, #E7A96B, #DCEAE3, #0E6B54);
          animation: melete-gallery-glow-spin 3.5s linear infinite;
          filter: blur(10px);
        }
        .melete-gallery-card { transform-style: preserve-3d; }
        @keyframes melete-shimmer-sweep {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .melete-shimmer {
          background-image: linear-gradient(100deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0) 70%);
          background-size: 200% 100%;
          animation: melete-shimmer-sweep 1.4s ease-in-out infinite;
        }
        @keyframes melete-bento-float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(1deg); }
        }
        .melete-bento-float { animation: melete-bento-float 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .marquee-mask [style*="animation"] {
            animation-play-state: paused !important;
          }
          .melete-gallery-glow, .melete-shimmer, .melete-bento-float { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={stagger}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div variants={fadeUp}><Eyebrow>Out in the field</Eyebrow></motion.div>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="mt-5 font-[var(--font-display,serif)] text-3xl font-bold tracking-tight text-[#12241F] sm:text-4xl"
          >
            Moments from our programs
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="mt-4 text-[#12241F]/70">
            Workshops, screenings, and outreach sessions Melete has run with schools, hospitals, and communities.
            Tap any photo for a closer look.
          </motion.p>

          {/* quick-glance impact numbers, count up once in view */}
          <motion.div
            variants={fadeUp}
            custom={3}
            className="mx-auto mt-8 flex max-w-md items-stretch justify-center divide-x divide-[#0A4F3F]/10 rounded-2xl border border-white/50 bg-white/50 backdrop-blur-sm"
          >
            {GALLERY_STATS.map((stat) => (
              <div key={stat.label} className="flex-1 px-4 py-4">
                <div className="font-[var(--font-display,serif)] text-2xl font-bold text-[#0A4F3F] sm:text-3xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-0.5 text-[11px] text-[#12241F]/60 sm:text-xs">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Curated bento preview — five real dummy photos, large and clearly
          visible, before the continuous marquee rows below. */}
      <div className="mt-14">
        <FeaturedMoments onSelect={selectItem} />
      </div>

      {/* Full-bleed so the marquee can run edge-to-edge under the masked fade.
          Each row also gets a gentle scroll-linked vertical drift via
          rowY1/2/3, layered on top of its own horizontal marquee loop. */}
      <motion.div
        ref={marqueeRef}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="mt-14 space-y-5"
      >
        <motion.div variants={fadeUp} style={{ y: rowY1 }}>
          <GalleryRow items={GALLERY_ROW_1} duration={40} onSelect={selectItem} />
        </motion.div>
        <motion.div variants={fadeUp} custom={1} style={{ y: rowY2 }}>
          <GalleryRow items={GALLERY_ROW_2} reverse duration={48} onSelect={selectItem} />
        </motion.div>
        <motion.div variants={fadeUp} custom={2} style={{ y: rowY3 }}>
          <GalleryRow items={GALLERY_ROW_3} duration={56} onSelect={selectItem} />
        </motion.div>
      </motion.div>

      <GalleryLightbox index={previewIndex} onClose={() => setPreviewIndex(null)} onStep={step} />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Collaborators                                                       */
/* ------------------------------------------------------------------ */

function Collaborators() {
  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#12241F]/70"
        >
          Trusted & collaborating with
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          {COLLABORATORS.map((name) => (
            <motion.div key={name} variants={fadeUp}>
              <Badge
                variant="outline"
                className="flex items-center gap-2 rounded-full border-white/50 bg-white/50 px-4 py-2 text-sm font-medium text-[#12241F]/75 grayscale transition-all duration-300 hover:grayscale-0 hover:border-[#0E6B54]/40"
              >
                <Building2 size={14} className="text-[#0E6B54]" />
                {name}
              </Badge>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  App Features — tabbed feature showcase for clients vs. professionals */
/*  Compact index-style rows (icon + title + description) inside one   */
/*  light shell, instead of a grid of large individual card boxes.     */
/* ------------------------------------------------------------------ */

function splitInHalf<T>(items: T[]): [T[], T[]] {
  const mid = Math.ceil(items.length / 2);
  return [items.slice(0, mid), items.slice(mid)];
}

function FeatureList({ items }: { items: typeof APP_FEATURES.clients }) {
  const [left, right] = splitInHalf(items);
  const column = (list: typeof items) => (
    <div className="space-y-6">
      {list.map((f) => (
        <div key={f.title} className="flex items-start gap-3.5">
          <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#0E6B54]/10 text-[#0E6B54]">
            <f.icon size={15} />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-[#12241F]">{f.title}</h3>
            <p className="mt-0.5 text-sm leading-relaxed text-[#12241F]/65">{f.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
  // No outer card, border, or background box here on purpose — the list
  // sits directly on the page's flowing gradient/curves, so it never reads
  // as a separate boxed panel.
  return (
    <div className="grid grid-cols-1 gap-x-12 gap-y-8 sm:grid-cols-2">
      {column(left)}
      {column(right)}
    </div>
  );
}

/** A compact, fixed-size segmented toggle for "For Clients" / "For
 *  Professionals". Deliberately NOT built on the shadcn Tabs primitive:
 *  every dimension here (width, height, pill size) is an explicit pixel
 *  value, so this can never inflate into an oversized box or circle the
 *  way an auto-sized pill can. The active side is a sliding highlight
 *  animated with framer-motion. */
function AudienceToggle({
  value,
  onChange,
}: {
  value: "clients" | "professionals";
  onChange: (v: "clients" | "professionals") => void;
}) {
  const options: { key: "clients" | "professionals"; label: string; icon: typeof Users }[] = [
    { key: "clients", label: "For Clients", icon: HeartHandshake },
    { key: "professionals", label: "For Professionals", icon: Stethoscope },
  ];

  return (
    <div className="relative mx-auto grid h-14 w-[320px] grid-cols-2 rounded-full bg-white/60 p-1.5 shadow-inner shadow-black/[0.03] backdrop-blur-sm sm:w-[380px]">
      <motion.div
        className="absolute inset-y-1.5 left-1.5 h-11 w-[calc(50%-6px)] rounded-full bg-[#0E6B54] shadow-md shadow-[#0A4F3F]/20"
        animate={{ x: value === "clients" ? 0 : "100%" }}
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
      />
      {options.map((opt) => (
        <button
          key={opt.key}
          type="button"
          onClick={() => onChange(opt.key)}
          aria-pressed={value === opt.key}
          className={cn(
            "relative z-10 flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors duration-200",
            value === opt.key ? "text-white" : "text-[#0A4F3F]/70 hover:text-[#0A4F3F]"
          )}
        >
          <opt.icon size={16} className={cn(value === opt.key ? "opacity-100" : "opacity-60")} />
          {opt.label}
        </button>
      ))}
    </div>
  );
}

function AppFeatures() {
  const [audience, setAudience] = useState<"clients" | "professionals">("clients");
  const copy = AUDIENCE_COPY[audience];

  return (
    <section className="py-14 sm:py-24">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div variants={fadeUp}><Eyebrow>Everything in one app</Eyebrow></motion.div>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="mt-5 font-[var(--font-display,serif)] text-3xl font-bold tracking-tight text-[#12241F] sm:text-4xl"
          >
            Built for clients. Built for practices.
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="mt-4 text-[#12241F]/70">
            The same secure platform, tuned to what each side of a session actually needs.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          custom={3}
          className="mt-10"
        >
          <AudienceToggle value={audience} onChange={setAudience} />

          {/* Context card — swaps headline, copy, and a live stat with the
              toggle, so switching audiences visibly changes more than just
              the list beneath it. */}
          <div className="relative mx-auto mt-8 max-w-2xl overflow-hidden rounded-3xl border border-white/50 bg-white/50 px-6 py-6 text-center backdrop-blur-sm sm:px-10 sm:py-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={audience}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:justify-between sm:text-left"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0E6B54]">
                    {copy.eyebrow}
                  </span>
                  <h3 className="mt-1 font-[var(--font-display,serif)] text-xl font-bold text-[#12241F]">
                    {copy.heading}
                  </h3>
                  <p className="mt-1.5 max-w-md text-sm text-[#12241F]/65">{copy.body}</p>
                </div>
                <div className="shrink-0 rounded-2xl bg-[#0E6B54]/8 px-5 py-3 text-center">
                  <div className="font-[var(--font-display,serif)] text-2xl font-bold text-[#0A4F3F]">
                    {copy.stat.value}
                  </div>
                  <div className="text-xs text-[#12241F]/60">{copy.stat.label}</div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={audience}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <FeatureList items={APP_FEATURES[audience]} />
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Closing CTA                                                         */
/* ------------------------------------------------------------------ */

function ClosingCTA() {
  return (
    <section className="py-14 sm:py-24">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={stagger}>
          <motion.h2
            variants={fadeUp}
            className="font-[var(--font-display,serif)] text-3xl font-bold tracking-tight text-[#12241F] sm:text-4xl"
          >
            Get the Melete App
          </motion.h2>
          <motion.p variants={fadeUp} custom={1} className="mt-4 text-[#12241F]/70">
            iOS &amp; Android — free download
          </motion.p>
          <motion.div variants={fadeUp} custom={2} className="mt-8 flex justify-center">
            <StoreButtons />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                              */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="pt-10 pb-6 sm:pt-16 sm:pb-8 text-[#12241F]/70">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <span className="font-[var(--font-display,serif)] text-xl font-bold text-[#0A4F3F]">melete</span>
            <p className="mt-3 max-w-xs text-sm text-[#12241F]/60">
              India&rsquo;s leading network of licensed psychologists — caring, confidential, and always within reach.
            </p>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-[#0A4F3F]">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm text-[#12241F]/60 transition-colors hover:text-[#0A4F3F]">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <Separator className="mt-14 bg-white/40" />

        <div className="flex flex-col items-center justify-between gap-4 pt-6 sm:flex-row">
          <p className="text-xs text-[#12241F]/55">© 2026 Melete Wellness. All rights reserved.</p>
          <div className="flex gap-4">
            <a href={APP_STORE_URL} target="_blank" rel="noreferrer" className="text-xs text-[#12241F]/55 hover:text-[#0A4F3F]">
              App Store
            </a>
            <a href={PLAY_STORE_URL} target="_blank" rel="noreferrer" className="text-xs text-[#12241F]/55 hover:text-[#0A4F3F]">
              Play Store
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                                */
/*  One shared gradient on the outer <main>, no per-section borders    */
/*  or dividers — every section flows into the next as a single        */
/*  continuous surface, tied together by the ConnectionField behind it.*/
/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <main className={cn(PAGE_GRADIENT, "relative text-[#12241F]")}>
      <AuroraFlow />
      <BackgroundCurves />
      <ConnectionField />
      <Navbar />
      <Hero />
      <ConsultationSteps />
      <OnDemandAndAI />
      <ForProfessionals />
      <Gallery />
      <Collaborators />
      <AppFeatures />
      <ClosingCTA />
      <Footer />
    </main>
  );
}