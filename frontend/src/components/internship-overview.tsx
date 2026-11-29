import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { fadeUp } from "@/lib/motion-variants";
import { motion } from "framer-motion";

/**
 * Home page section for the Online Psychology Internship Programme.
 *
 * Hero stays to a badge, a headline, and one sentence. Below it,
 * a small grid of highlight cards (styled after the referenced
 * dribbble course-card pattern: pastel surface, bold title, one
 * short line, a couple of tag chips, "Explore" link) gives a
 * one-glance summary of what the programme covers. Keep each card
 * to a single sentence and 2 tags — anything longer belongs on
 * the details page, not here.
 */
export interface InternshipOverviewProps {
  detailsHref?: string;
}

const HIGHLIGHTS = [
  {
    title: "Clinical Skills",
    description: "Hands-on practice through role plays and live case work.",
    tags: ["MSE", "Case History"],
    bg: "bg-[#EAF3FF]",
    tagBg: "bg-white/70",
    text: "text-[#1D4E89]",
  },
  {
    title: "Assessment",
    description: "Structured tools for diagnosis and case formulation.",
    tags: ["DSM-5-TR", "ICD-11"],
    bg: "bg-[#FFF1E6]",
    tagBg: "bg-white/70",
    text: "text-[#9A5B23]",
  },
  {
    title: "Counselling",
    description: "Core micro-skills and evidence-based approaches.",
    tags: ["CBT", "DBT"],
    bg: "bg-[#F1ECFB]",
    tagBg: "bg-white/70",
    text: "text-[#5B3E97]",
  },
  {
    title: "Supervision",
    description: "Weekly, guided feedback from clinical supervisors.",
    tags: ["1:1", "Group"],
    bg: "bg-[#E9F7EF]",
    tagBg: "bg-white/70",
    text: "text-[#1E7A46]",
  },
];

export function InternshipOverview({
  detailsHref = "/user/internship",
}: InternshipOverviewProps) {
  return (
    <section className="w-full bg-[#F9FAFB] px-4 py-20 md:py-28">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-14">
        {/* Hero */}
        <div className="flex max-w-2xl flex-col items-center gap-6 text-center">
          <Badge className="rounded-full border-[#0A6C55]/20 bg-[#0A6C55]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#0A6C55] hover:bg-[#0A6C55]/15">
             INTERNSHIP PROGRAMME
          </Badge>

         <motion.h2
            variants={fadeUp}
            custom={1}
            className="mt-5 font-[var(--font-display,serif)] text-3xl font-bold tracking-tight text-[#12241F] sm:text-4xl"
          >
                        Psychology Practical Training & Internship Program

          </motion.h2>

        <motion.p variants={fadeUp} custom={2} className="mx-auto mt-4 text-[#12241F]/70">
            A comprehensive, supervisor-led training program conducted over 3 months.
          </motion.p>
        </div>

        {/* Highlight cards */}
        <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {HIGHLIGHTS.map(({ title, description, tags, bg, tagBg, text }) => (
            <div
              key={title}
              className={cn(
                "flex flex-col justify-between gap-6 rounded-2xl p-5",
                bg
              )}
            >
              <div className="flex flex-col gap-2">
                <h3 className={cn("text-lg font-bold", text)}>{title}</h3>
                <p className="text-sm leading-snug text-slate-700/80">
                  {description}
                </p>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {tags.map((tag) => (
                    <span
                      key={tag}
                      className={cn(
                        "rounded-full px-2.5 py-1 text-[11px] font-medium",
                        tagBg,
                        text
                      )}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={detailsHref}
                  className={cn(
                    "inline-flex items-center gap-1 text-sm font-semibold",
                    text
                  )}
                >
                  Explore
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <Link
          href={detailsHref}
          className={cn(
            buttonVariants({ variant: "default" }),
            "bg-[#0A6C55] px-6 hover:bg-[#0A6C55]/90"
          )}
        >
          View Full Curriculum
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

export default InternshipOverview;