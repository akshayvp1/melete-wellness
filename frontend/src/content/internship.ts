/** Internship page copy: header, category tabs, highlights, pillars and evaluation. */

import {
  Baby,
  Brain,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  FileText,
  GraduationCap,
  School,
  type LucideIcon,
} from "lucide-react";

export interface TagItem {
  title: string;
  description: string;
  tags: string[];
}

export const INTERNSHIP_HEADER = {
  eyebrow: "Online Certificate Programme",
  title: "Online Psychology Internship Programme",
  description: "A comprehensive, supervisor-led training programme conducted over 3 months.",
} as const;

import { whatsappUrl } from "@/config/site";

/** WhatsApp deep link with a pre-filled enquiry about the given programme. */
export function buildWhatsappLink(programmeName: string) {
  return whatsappUrl(
    `Hello Melete Team,

I am interested in the ${programmeName}.

Could you please share more details about the programme?`
  );
}

/* ------------------------------------------------------------------ */
/*  Category tabs                                                       */
/* ------------------------------------------------------------------ */

export type CategoryId = "clinical" | "organizational" | "school" | "child";

export const CATEGORIES: { id: CategoryId; label: string; icon: LucideIcon }[] = [
  { id: "clinical", label: "Clinical Psychology", icon: Brain },
  { id: "organizational", label: "Organizational Psychology", icon: Building2 },
  { id: "school", label: "School Psychology", icon: School },
  { id: "child", label: "Child Psychology", icon: Baby },
];

export const CLINICAL_PROGRAMME_NAME = "3-Months Clinical Psychology Internship Programme";

/* ------------------------------------------------------------------ */
/*  Clinical Psychology                                                 */
/* ------------------------------------------------------------------ */

export const HIGHLIGHTS: TagItem[] = [
  {
    title: "Clinical Skills",
    description: "Hands-on practice through role plays and live case work.",
    tags: ["MSE", "Case History"],
  },
  {
    title: "Assessment",
    description: "Structured tools for diagnosis and case formulation.",
    tags: ["DSM-5-TR", "ICD-11"],
  },
  {
    title: "Counselling",
    description: "Core micro-skills and evidence-based approaches.",
    tags: ["CBT", "DBT"],
  },
  {
    title: "Supervision",
    description: "Weekly, guided feedback from clinical supervisors.",
    tags: ["1:1", "Group"],
  },
];

export const AUDIENCE_HEADING = "Who this programme is for";

export const AUDIENCE: TagItem[] = [
  {
    title: "Graduates",
    description: "Psychology graduates and postgraduate students preparing for clinical work.",
    tags: ["MA/MSc", "BA/BSc"],
  },
  {
    title: "Aspiring Counsellors",
    description: "Anyone who needs supervised, structured practical exposure.",
    tags: ["Practicum", "Supervised"],
  },
  {
    title: "Early-Career Practitioners",
    description: "Consolidating assessment and case-formulation skills.",
    tags: ["Assessment", "Formulation"],
  },
];

export const GOALS = [
  {
    title: "Objectives",
    subtitle: "What the programme aims to build",
    items: [
      "Build clinical skills through supervised, repeatable practice",
      "Learn structured assessment — MSE, history-taking, rating scales",
      "Develop an ethical framework for real clinical decision-making",
    ],
  },
  {
    title: "Outcomes",
    subtitle: "What interns will be able to do",
    items: [
      "Conduct a complete Mental Status Examination (MSE)",
      "Take and document a full clinical case history",
      "Formulate a diagnosis and present it in case conference",
    ],
  },
];

export const PILLARS_HEADING = {
  title: "Programme Pillars",
  description: "Six core areas covered across the 12-weekend curriculum.",
} as const;

export const CORE_PILLARS: TagItem[] = [
  {
    title: "Clinical Exposure",
    description: "Hands-on practice through structured role plays and live case work.",
    tags: ["Role Play", "Live Cases"],
  },
  {
    title: "Ethics",
    description: "Confidentiality, professional boundaries, and standards of conduct.",
    tags: ["Confidentiality", "Boundaries"],
  },
  {
    title: "Assessment",
    description: "MSE, case history, and standardised psychological tools.",
    tags: ["MSE", "History"],
  },
  {
    title: "Case Formulation",
    description: "Diagnosis and formulation grounded in DSM-5-TR and ICD-11.",
    tags: ["DSM-5-TR", "ICD-11"],
  },
  {
    title: "Counselling",
    description: "Core micro-skills and evidence-based therapeutic approaches.",
    tags: ["CBT", "DBT"],
  },
  {
    title: "Supervision",
    description: "Weekly, guided feedback from clinical supervisors.",
    tags: ["1:1", "Group"],
  },
];

export const ASSESSMENT_HEADING = {
  title: "Assessment & Evaluation",
  description: "How progress and clinical readiness are evaluated.",
} as const;

export const ASSESSMENT_CRITERIA: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: CalendarCheck, title: "Attendance", description: "Minimum 80% attendance required." },
  {
    icon: FileText,
    title: "Assignments",
    description: "Weekly written work reviewed by supervisors.",
  },
  { icon: ClipboardCheck, title: "Viva", description: "Oral examination of clinical knowledge." },
  {
    icon: GraduationCap,
    title: "Final Case Presentation",
    description: "Capstone presentation of a supervised case.",
  },
];

export const CERTIFICATE = {
  title: "Certificate of Internship",
  description:
    "Awarded on completion of all three months, subject to attendance, assignment, and viva requirements above.",
} as const;

export const JOIN_CTA = {
  title: "Ready to Join?",
  description: "Have questions or want to enroll? We're here to help.",
  label: "Connect on WhatsApp",
} as const;
