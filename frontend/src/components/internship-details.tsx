"use client";

import { useState } from "react";
import {
  Award,
  Baby,
  Brain,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  Construction,
  FileText,
  GraduationCap,
  School,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { fadeUp } from "@/lib/motion-variants";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Single-page Online Psychology Internship Programme.
 *
 * Replaces the old InternshipOverview + InternshipDetails pair.
 * A category selector (Clinical / Organizational / School / Child
 * Psychology) sits under the shared hero. Clinical Psychology is
 * the default tab and carries the full curriculum (merged from the
 * old overview highlight-cards + the old details page). The other
 * three tracks are being built and show a matching "coming soon"
 * state instead of empty/broken sections.
 */

/* ---------------------------------------------------------------- */
/* Shared palette                                                    */
/* ---------------------------------------------------------------- */

const TONES = [
  { bg: "bg-[#EAF3FF]", tagBg: "bg-white/70", text: "text-[#1D4E89]", solid: "bg-[#1D4E89]" },
  { bg: "bg-[#FFF1E6]", tagBg: "bg-white/70", text: "text-[#9A5B23]", solid: "bg-[#9A5B23]" },
  { bg: "bg-[#F1ECFB]", tagBg: "bg-white/70", text: "text-[#5B3E97]", solid: "bg-[#5B3E97]" },
  { bg: "bg-[#E9F7EF]", tagBg: "bg-white/70", text: "text-[#1E7A46]", solid: "bg-[#1E7A46]" },
] as const;

/* ---------------------------------------------------------------- */
/* Category tabs                                                     */
/* ---------------------------------------------------------------- */

type CategoryId = "clinical" | "organizational" | "school" | "child";

const CATEGORIES: { id: CategoryId; label: string; icon: typeof Brain }[] = [
  { id: "clinical", label: "Clinical Psychology", icon: Brain },
  { id: "organizational", label: "Organizational Psychology", icon: Building2 },
  { id: "school", label: "School Psychology", icon: School },
  { id: "child", label: "Child Psychology", icon: Baby },
];

/* ---------------------------------------------------------------- */
/* Clinical Psychology data (merged from overview + details)         */
/* ---------------------------------------------------------------- */

const HIGHLIGHTS = [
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

const AUDIENCE = [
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

const OBJECTIVES = [
  "Build clinical skills through supervised, repeatable practice",
  "Learn structured assessment — MSE, history-taking, rating scales",
  "Develop an ethical framework for real clinical decision-making",
];

const OUTCOMES = [
  "Conduct a complete Mental Status Examination (MSE)",
  "Take and document a full clinical case history",
  "Formulate a diagnosis and present it in case conference",
];

const CORE_PILLARS = [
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

interface CurriculumTopic {
  title: string;
  points: string[];
}

interface CurriculumMonth {
  id: string;
  number: string;
  label: string;
  theme: string;
  topics: CurriculumTopic[];
}

const CURRICULUM: CurriculumMonth[] = [
  {
    id: "month-1",
    number: "01",
    label: "Month 1",
    theme: "Foundations",
    topics: [
      {
        title: "Ethics, Confidentiality & Rapport",
        points: [
          "Confidentiality and professional boundaries",
          "Building therapeutic rapport",
          "Interviewing techniques",
          "Observation skills",
          "Communication skills",
        ],
      },
      {
        title: "Mental Status Examination (MSE)",
        points: [
          "Appearance",
          "Behaviour",
          "Speech",
          "Mood & Affect",
          "Thought",
          "Perception",
          "Cognition",
          "Insight",
          "Judgement",
        ],
      },
      {
        title: "Case History Taking",
        points: [
          "Identification data",
          "Presenting complaints",
          "History of Present Illness (HOPI)",
          "Family history",
          "Personal history",
          "Psychiatric history",
          "Hypothetical case practice",
        ],
      },
      {
        title: "DSM-5-TR & ICD-11",
        points: [
          "DSM-5-TR classification",
          "ICD-11 classification",
          "Difference between DSM and ICD",
          "Differential diagnosis",
          "Case formulation",
          "Diagnosis",
          "Psychological tests & screening tools",
        ],
      },
    ],
  },
  {
    id: "month-2",
    number: "02",
    label: "Month 2",
    theme: "Common Disorders",
    topics: [
      {
        title: "Common Psychiatric Disorders",
        points: [
          "Schizophrenia and other psychotic disorders",
          "Mood disorders",
          "Anxiety disorders",
          "Obsessive-Compulsive Disorder (OCD)",
          "Trauma and stress-related disorders",
          "Dissociative disorders",
          "Personality disorders",
          "Case discussions",
        ],
      },
      {
        title: "Counselling Skills",
        points: [
          "Active listening",
          "Empathy",
          "Reflection",
          "Paraphrasing",
          "Summarising",
          "Maintaining boundaries",
        ],
      },
      {
        title: "Therapeutic Approaches",
        points: [
          "Cognitive Behaviour Therapy (CBT)",
          "Rational Emotive Behaviour Therapy (REBT)",
          "Behaviour Therapy",
          "Dialectical Behaviour Therapy (DBT)",
          "Acceptance & Commitment Therapy (ACT)",
          "Solution-Focused Therapy",
          "Mindfulness-Based Approaches",
          "Supportive Therapy",
          "Psychoeducation",
        ],
      },
      {
        title: "Suicide Risk & Crisis Intervention",
        points: [
          "Suicide risk assessment",
          "Safety planning",
          "Crisis intervention",
          "Referral pathways",
        ],
      },
      {
        title: "Psychiatric Rating Scales",
        points: [
          "BPRS – Brief Psychiatric Rating Scale",
          "YMRS – Young Mania Rating Scale",
          "BDI – Beck Depression Inventory",
          "BAI – Beck Anxiety Inventory",
          "HDI (HAM-D) – Hamilton Depression Rating Scale",
          "HAI (HAM-A) – Hamilton Anxiety Rating Scale",
          "PANSS – Positive and Negative Syndrome Scale",
        ],
      },
    ],
  },
  {
    id: "month-3",
    number: "03",
    label: "Month 3",
    theme: "Practical Training",
    topics: [
      {
        title: "Practical & Supervised Practice",
        points: [
          "Mock counselling sessions",
          "Live case discussions",
          "Role plays",
          "Case formulation practice",
          "Clinical supervision",
        ],
      },
      {
        title: "Clinical Documentation",
        points: [
          "Progress notes",
          "Clinical reports",
          "Referral letters",
          "Ethics in documentation",
        ],
      },
      {
        title: "Assignments & Evaluation",
        points: [
          "Weekly reflective journals",
          "MSE write-up",
          "Case history write-up",
          "Therapy plan",
          "Final case presentation",
        ],
      },
      {
        title: "Career Guidance",
        points: [
          "Pathways to higher studies",
          "Clinical practice pathways",
          "Research opportunities",
          "Professional ethics in practice",
        ],
      },
    ],
  },
];

const ASSESSMENT_CRITERIA = [
  {
    icon: CalendarCheck,
    title: "Attendance",
    description: "Minimum 80% attendance required.",
  },
  {
    icon: FileText,
    title: "Assignments",
    description: "Weekly written work reviewed by supervisors.",
  },
  {
    icon: ClipboardCheck,
    title: "Viva",
    description: "Oral examination of clinical knowledge.",
  },
  {
    icon: GraduationCap,
    title: "Final Case Presentation",
    description: "Capstone presentation of a supervised case.",
  },
];

function buildWhatsappLink(programmeName: string) {
  return `https://wa.me/918943175522?text=${encodeURIComponent(
    `Hello Melete Team,

I am interested in the ${programmeName}.

Could you please share more details about the programme?`
  )}`;
}

/* ---------------------------------------------------------------- */
/* Clinical Psychology — full content                                */
/* ---------------------------------------------------------------- */

function ClinicalPsychologyContent() {
  const whatsappLink = buildWhatsappLink("3-Months Clinical Psychology Internship Programme");

  return (
    <div className="flex flex-col gap-16">
      {/* Highlight cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {HIGHLIGHTS.map((item, i) => {
          const tone = TONES[i % TONES.length];
          return (
            <div
              key={item.title}
              className={cn("flex flex-col justify-between gap-6 rounded-2xl p-5", tone.bg)}
            >
              <div className="flex flex-col gap-2">
                <h3 className={cn("text-lg font-bold", tone.text)}>{item.title}</h3>
                <p className="text-sm leading-snug text-slate-700/80">{item.description}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className={cn(
                      "rounded-full px-2.5 py-1 text-[11px] font-medium",
                      tone.tagBg,
                      tone.text
                    )}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Who it's for */}
      <div className="flex flex-col gap-5">
        <h2 className="text-2xl font-bold text-slate-900">Who this programme is for</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {AUDIENCE.map((item, i) => {
            const tone = TONES[i % TONES.length];
            return (
              <div
                key={item.title}
                className={cn("flex flex-col justify-between gap-6 rounded-2xl p-5", tone.bg)}
              >
                <div className="flex flex-col gap-2">
                  <h3 className={cn("text-lg font-bold", tone.text)}>{item.title}</h3>
                  <p className="text-sm leading-snug text-slate-700/80">{item.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[11px] font-medium",
                        tone.tagBg,
                        tone.text
                      )}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Objectives & Outcomes */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className={cn("rounded-2xl p-6", TONES[0].bg)}>
          <h3 className={cn("mb-1 text-xl font-bold", TONES[0].text)}>Objectives</h3>
          <p className="mb-4 text-sm text-slate-700/80">What the programme aims to build</p>
          <ul className="space-y-3">
            {OBJECTIVES.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                <span className={cn("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full", TONES[0].solid)} />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className={cn("rounded-2xl p-6", TONES[3].bg)}>
          <h3 className={cn("mb-1 text-xl font-bold", TONES[3].text)}>Outcomes</h3>
          <p className="mb-4 text-sm text-slate-700/80">What interns will be able to do</p>
          <ul className="space-y-3">
            {OUTCOMES.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                <span className={cn("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full", TONES[3].solid)} />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Pillars */}
      <div className="flex flex-col gap-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Programme Pillars</h2>
          <p className="text-sm text-slate-600 md:text-base">
            Six core areas covered across the 12-weekend curriculum.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_PILLARS.map((pillar, i) => {
            const tone = TONES[i % TONES.length];
            return (
              <div
                key={pillar.title}
                className={cn("flex flex-col justify-between gap-6 rounded-2xl p-5", tone.bg)}
              >
                <div className="flex flex-col gap-2">
                  <h3 className={cn("text-lg font-bold", tone.text)}>{pillar.title}</h3>
                  <p className="text-sm leading-snug text-slate-700/80">{pillar.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {pillar.tags.map((tag) => (
                    <span
                      key={tag}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[11px] font-medium",
                        tone.tagBg,
                        tone.text
                      )}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Month-by-month curriculum */}
      <div className="flex flex-col gap-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Month-by-Month Curriculum</h2>
          <p className="text-sm text-slate-600 md:text-base">
            Theory each Saturday, practical work and supervision every Sunday.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {CURRICULUM.map((month, i) => {
            const tone = TONES[i % TONES.length];
            return (
              <div key={month.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
                <div className={cn("flex items-center gap-4 p-5", tone.bg)}>
                  <div
                    className={cn(
                      "flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-base font-bold text-white",
                      tone.solid
                    )}
                  >
                    {month.number}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{month.label}</h3>
                    <p className={cn("text-sm font-medium", tone.text)}>{month.theme}</p>
                  </div>
                </div>

                <div className="p-5">
                  <Accordion type="single" collapsible className="w-full">
                    {month.topics.map((topic, index) => (
                      <AccordionItem key={topic.title} value={`${month.id}-${index}`}>
                        <AccordionTrigger className="text-left text-sm font-medium text-slate-800">
                          {topic.title}
                        </AccordionTrigger>
                        <AccordionContent>
                          <ul className="grid gap-2 sm:grid-cols-2">
                            {topic.points.map((point) => (
                              <li key={point} className="flex items-start gap-2 text-sm text-slate-600">
                                <span className={cn("mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full", tone.solid)} />
                                {point}
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Assessment & Evaluation */}
      <div className="flex flex-col gap-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Assessment &amp; Evaluation</h2>
          <p className="text-sm text-slate-600 md:text-base">
            How progress and clinical readiness are evaluated.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ASSESSMENT_CRITERIA.map(({ icon: Icon, title, description }, i) => {
            const tone = TONES[i % TONES.length];
            return (
              <div key={title} className={cn("flex flex-col gap-3 rounded-2xl p-5", tone.bg)}>
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-full", tone.solid)}>
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-base font-bold text-slate-900">{title}</h3>
                <p className="text-sm text-slate-700/80">{description}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Certification callout */}
      <div className="flex flex-col items-start gap-4 rounded-2xl bg-[#0A6C55] p-8 sm:flex-row sm:items-center">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/15">
          <Award className="h-6 w-6 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">Certificate of Internship</h3>
          <p className="text-sm text-white/75">
            Awarded on completion of all three months, subject to attendance, assignment, and
            viva requirements above.
          </p>
        </div>
      </div>

      {/* CTA */}
      <div className="flex flex-col items-center gap-4 border-t border-slate-200 pt-8 text-center">
        <h3 className="text-2xl font-bold text-[#12241F]">Ready to Join?</h3>
        <p className="max-w-md text-slate-600">
          Have questions or want to enroll? We&apos;re here to help.
        </p>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block rounded-lg bg-[#0A6C55] px-6 py-3 font-semibold text-white transition hover:bg-[#085643]"
        >
          Connect on WhatsApp
        </a>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Coming soon — for tracks not yet built                            */
/* ---------------------------------------------------------------- */

function ComingSoonContent({ label }: { label: string }) {
  const whatsappLink = buildWhatsappLink(`${label} Internship Programme (upcoming)`);

  return (
    <div className="flex flex-col items-center gap-5 rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-20 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF3FF]">
        <Construction className="h-7 w-7 text-[#1D4E89]" />
      </div>
      <Badge className="rounded-full border-[#9A5B23]/20 bg-[#FFF1E6] px-3 py-1 text-xs font-semibold tracking-wide text-[#9A5B23] hover:bg-[#FFF1E6]">
        COMING SOON
      </Badge>
      <h3 className="text-xl font-bold text-[#12241F]">{label} Programme is on the way</h3>
      <p className="max-w-md text-slate-600">
        We&apos;re currently building the curriculum for {label}. Check back soon, or reach out
        and we&apos;ll let you know as soon as it&apos;s ready.
      </p>
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-1 inline-block rounded-lg bg-[#0A6C55] px-6 py-3 font-semibold text-white transition hover:bg-[#085643]"
      >
        Notify Me
      </a>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Page                                                               */
/* ---------------------------------------------------------------- */

export function InternshipProgramme() {
  const [activeCategory, setActiveCategory] = useState<CategoryId>("clinical");
  const activeLabel = CATEGORIES.find((c) => c.id === activeCategory)?.label ?? "";

  return (
    <section className="w-full bg-[#F9FAFB] px-4 py-20 md:py-28">
      <div className="mx-auto flex max-w-5xl flex-col gap-12">
        {/* Header */}
        <div className="flex flex-col items-center justify-center gap-4 text-center">
          <Badge className="rounded-full border-[#0A6C55]/20 bg-[#0A6C55]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#0A6C55] hover:bg-[#0A6C55]/15">
            ONLINE CERTIFICATE PROGRAMME
          </Badge>

          <motion.h2
            variants={fadeUp}
            custom={1}
            className="mt-5 font-[var(--font-display,serif)] text-3xl font-bold tracking-tight text-[#12241F] sm:text-4xl"
          >
            Online Psychology Internship Programme
          </motion.h2>

          <motion.p variants={fadeUp} custom={2} className="mx-auto mt-2 max-w-2xl text-[#12241F]/70">
            A comprehensive, supervisor-led training programme conducted over 3 months.
          </motion.p>
        </div>

        {/* Category selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200 sm:gap-1">
          {CATEGORIES.map(({ id, label, icon: Icon }) => {
            const isActive = activeCategory === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveCategory(id)}
                className={cn(
                  "flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors",
                  isActive
                    ? "bg-[#0A6C55] text-white"
                    : "text-slate-600 hover:bg-slate-100"
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            );
          })}
        </div>

        {/* Category content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            {activeCategory === "clinical" ? (
              <ClinicalPsychologyContent />
            ) : (
              <ComingSoonContent label={activeLabel} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default InternshipProgramme;