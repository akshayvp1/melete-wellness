/** Copy for the audience support pages (adult, child, old age, parent, pregnancy). */

import { BookOpen, Brain, Briefcase, Heart, Shield, Target, Users, type LucideIcon } from "lucide-react";

export interface SupportService {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

export interface SupportApproach {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface SupportSectionCopy<T> {
  title: string;
  highlight: string;
  description: string;
  items: T[];
}

export interface SupportPageContent {
  eyebrow?: string;
  title: string;
  highlight?: string;
  description?: string;
  image?: { src: string; alt: string };
  services?: SupportSectionCopy<SupportService>;
  approach?: SupportSectionCopy<SupportApproach>;
}

export const ADULT_SUPPORT: SupportPageContent = {
  eyebrow: "Professional Mental Health Care",
  title: "Adult Mental Health",
  highlight: "Support Services",
  description:
    "Professional mental health services for adults dealing with work stress, relationships, anxiety, depression, and life transitions. Take the first step towards a healthier, more balanced life.",
  image: {
    src: "/assets/adult-ai.webp",
    alt: "Adult receiving professional mental health support",
  },
  services: {
    title: "Comprehensive Adult",
    highlight: "Mental Health Services",
    description:
      "Evidence-based therapeutic approaches designed to help adults navigate life's challenges and achieve lasting mental wellness.",
    items: [
      {
        icon: Brain,
        title: "Individual Therapy",
        description:
          "Personalized one-on-one sessions to address your specific mental health needs, providing a safe space for self-exploration and healing.",
        features: [
          "Cognitive Behavioral Therapy",
          "Psychodynamic Therapy",
          "Mindfulness-Based Therapy",
          "Solution-Focused Therapy",
        ],
      },
      {
        icon: Briefcase,
        title: "Stress Counseling",
        description:
          "Professional support for managing work-related stress, burnout, and achieving better work-life balance through proven techniques.",
        features: [
          "Burnout Recovery",
          "Time Management",
          "Workplace Anxiety",
          "Stress Reduction Techniques",
        ],
      },
      {
        icon: Heart,
        title: "Relationship Support",
        description:
          "Guidance for improving communication, resolving conflicts, and building stronger connections in romantic, family, and social relationships.",
        features: [
          "Couples Counseling",
          "Communication Skills",
          "Conflict Resolution",
          "Attachment Issues",
        ],
      },
      {
        icon: Target,
        title: "Career Guidance",
        description:
          "Professional coaching to help you navigate career transitions, make informed decisions, and achieve your professional goals.",
        features: [
          "Career Transition",
          "Job Stress Management",
          "Professional Development",
          "Goal Setting",
        ],
      },
    ],
  },
  approach: {
    title: "Our Therapeutic",
    highlight: "Approach",
    description:
      "We combine evidence-based practices with compassionate care to create personalized treatment plans that work for your unique situation.",
    items: [
      {
        icon: BookOpen,
        title: "Evidence-Based Practice",
        description:
          "We use scientifically proven therapeutic methods including CBT, DBT, and mindfulness-based interventions tailored to adult needs.",
      },
      {
        icon: Heart,
        title: "Holistic Approach",
        description:
          "We address all aspects of your wellbeing - mental, emotional, physical, and social - for comprehensive healing and growth.",
      },
      {
        icon: Shield,
        title: "Confidential & Safe",
        description:
          "Complete privacy and a judgment-free environment where you can explore your thoughts and feelings without fear.",
      },
      {
        icon: Users,
        title: "Collaborative Care",
        description:
          "We work together as partners in your healing journey, empowering you to take an active role in your mental health.",
      },
    ],
  },
};

export const CHILD_SUPPORT: SupportPageContent = { title: "Child Support" };
export const OLD_AGE_SUPPORT: SupportPageContent = { title: "Old Age Support" };
export const PARENT_SUPPORT: SupportPageContent = { title: "Parent Support" };
export const PREGNANCY_SUPPORT: SupportPageContent = { title: "Pregnancy Support" };
