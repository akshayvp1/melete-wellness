/** Clinical Psychology internship: month-by-month curriculum. */

export interface CurriculumTopic {
  title: string;
  points: string[];
}

export interface CurriculumMonth {
  id: string;
  number: string;
  label: string;
  theme: string;
  topics: CurriculumTopic[];
}

export const CURRICULUM_HEADING = {
  title: "Month-by-Month Curriculum",
  description: "Theory each Saturday, practical work and supervision every Sunday.",
} as const;

export const CURRICULUM: CurriculumMonth[] = [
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
