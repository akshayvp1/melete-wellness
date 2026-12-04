import { ROUTES } from "@/config/site";
import type { Metadata } from "next";
import { InternshipProgramme } from "@/components/internship/internship-programme";

export const metadata: Metadata = {
  title: "Online Psychology Internship Programme",
  description:
    "A 3-month, supervisor-led online clinical psychology internship covering MSE, case history, DSM-5-TR and ICD-11, counselling skills and supervised practice, with a certificate on completion.",
  alternates: { canonical: ROUTES.internship },
  openGraph: {
    title: "Online Psychology Internship Programme | Melete Wellness",
    description: "A comprehensive, supervisor-led training programme conducted over 3 months.",
    url: ROUTES.internship,
  },
};

export default function InternshipPage() {
  return <InternshipProgramme />;
}
