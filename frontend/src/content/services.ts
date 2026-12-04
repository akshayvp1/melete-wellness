/** Services page copy: hero, specialties and audiences. */

import {
  Activity,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckSquare,
  Clock,
  GraduationCap,
  Headphones,
  Leaf,
  Lightbulb,
  Target,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";

export const SERVICES_HERO = {
  title: "Our Mental Health Services",
  description:
    "A recognized mental health platform revolutionizing access to emotional support through a secure, user-friendly app connecting you to 24/7 professional mental health care.",
  image: "/assets/service.jpg",
  imageAlt: "Mental Health Support",
  badges: [
    { icon: Award, text: "Certified Platform" },
    { icon: Clock, text: "24/7 Available" },
    { icon: Users, text: "Expert Professionals" },
  ],
};

export interface Specialty {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const SPECIALTIES_INTRO = {
  description:
    "Explore our expert services tailored to diverse mental health needs, delivered with professional excellence.",
  excellenceTitle: "Professional Mental Health Excellence",
  excellenceText:
    "MELETE combines innovative technology with licensed therapists to deliver comprehensive, evidence-based mental health care, accessible anytime, anywhere.",
};

export const SPECIALTIES: Specialty[] = [
  {
    icon: Clock,
    title: "24/7 Mental Health Support",
    description: "Access professional mental health support anytime with our round-the-clock services.",
    image: "/assets/day.webp",
    alt: "24/7 mental health support illustration",
  },
  {
    icon: GraduationCap,
    title: "Student Mental Health Support",
    description: "Tailored resources to support students' academic success and emotional well-being.",
    image: "/assets/student.webp",
    alt: "Student mental health support image",
  },
  {
    icon: Leaf,
    title: "Relaxation Techniques",
    description: "Guided relaxation methods to reduce stress and enhance mental wellness.",
    image: "/assets/relaxation-tech.webp",
    alt: "Relaxation techniques illustration",
  },
  {
    icon: CheckSquare,
    title: "Mental Health To-Do List",
    description: "Organize tasks to improve mental clarity and manage daily responsibilities.",
    image: "/assets/todo.webp",
    alt: "Mental health to-do list image",
  },
  {
    icon: BookOpen,
    title: "Therapeutic Diary",
    description: "A private journaling space to reflect and process emotions for mental health.",
    image: "/assets/diary.webp",
    alt: "Therapeutic diary illustration",
  },
  {
    icon: Headphones,
    title: "Relaxation Music Therapy",
    description: "Curated playlists to promote relaxation and support mental well-being.",
    image: "/assets/music.webp",
    alt: "Relaxation music therapy image",
  },
  {
    icon: Activity,
    title: "Breathing Exercises",
    description: "Controlled breathing techniques to reduce anxiety and improve focus.",
    image: "/assets/breathing.webp",
    alt: "Breathing exercises illustration",
  },
  {
    icon: Calendar,
    title: "Instant Therapy Booking",
    description: "Schedule therapy sessions instantly with real-time availability.",
    image: "/assets/booking.webp",
    alt: "Instant therapy booking image",
  },
  {
    icon: TrendingUp,
    title: "Mood Tracker",
    description: "Monitor mood patterns to gain insights into your mental health journey.",
    image: "/assets/mood-tracker.webp",
    alt: "Mood tracker illustration",
  },
  {
    icon: Activity,
    title: "Mental Health Activities",
    description: "Engaging activities to boost mood and foster a positive mindset.",
    image: "/assets/activities.webp",
    alt: "Mental health activities image",
  },
  {
    icon: Target,
    title: "Mental Health Goal Setting",
    description: "Set and track personal goals to support your mental wellness journey.",
    image: "/assets/goal.webp",
    alt: "Mental health goal setting illustration",
  },
  {
    icon: Lightbulb,
    title: "Healthy Habit Building",
    description: "Develop sustainable habits to promote long-term mental health.",
    image: "/assets/habit.webp",
    alt: "Healthy habit building image",
  },
];

export interface Audience {
  icon: LucideIcon;
  title: string;
  description: string;
  image: string;
  /** CSS object-position, e.g. "center 30%". */
  imagePosition?: string;
}

export const WHAT_WE_OFFER = {
  title: "What We Offer",
  description:
    "MELETE provides holistic mental health support, including expert consultations for anxiety, depression, stress, and other emotional challenges. Our platform also offers soothing relaxation music and personalized wellness plans tailored to your needs.",
  cta: "Discover All Services",
  audiences: [
    {
      icon: GraduationCap,
      title: "For Students",
      description:
        "Tailored mental health support to manage academic stress, foster peer connections, and provide affordable care designed for student life.",
      image: "/assets/collegeplan.png",
      imagePosition: "center 30%",
    },
    {
      icon: Briefcase,
      title: "For Professionals",
      description:
        "Comprehensive solutions to address workplace stress, achieve work-life balance, and offer career-focused mental health guidance.",
      image: "/assets/coperates.png",
    },
    {
      icon: Building2,
      title: "For Institutions",
      description:
        "Customized mental health programs for schools, corporations, and organizations to promote wellness and community well-being.",
      image: "/assets/Instituteplan.jpg",
    },
  ] satisfies Audience[],
};
