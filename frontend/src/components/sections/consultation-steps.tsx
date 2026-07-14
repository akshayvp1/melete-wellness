"use client";

/**
 * ConsultationSteps — "Looking for a Consultation?" section.
 * A clean, standard horizontal stepper: circular icon badges connected
 * by a straight line, each labeled "Step 0X" with a title and
 * description underneath. Deliberately no curved/pixel-matched
 * geometry — that broke across viewport widths. This layout is plain
 * CSS flex/grid, so it can't misalign at any breakpoint.
 */

import { motion } from "framer-motion";
import { Eyebrow } from "@/components/shared/eyebrow";
import { StoreButtons } from "@/components/shared/store-buttons";
import { fadeUp, stagger } from "@/lib/motion-variants";
import { STEPS } from "@/lib/constants";

export function ConsultationSteps() {
  return (
    <section className="py-10 sm:py-24">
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
          className="relative mt-16"
        >
          {/* connecting line — a single straight line at a fixed height,
              behind every badge; no curve math, so it can't drift out
              of place at any screen width */}
          <div className="pointer-events-none absolute left-[16.6%] right-[16.6%] top-[58px] hidden h-px bg-gradient-to-r from-[#0E6B54]/15 via-[#0E6B54]/45 to-[#0E6B54]/15 md:block" />
          <div className="pointer-events-none absolute bottom-10 left-8 top-10 w-px bg-gradient-to-b from-[#0E6B54]/15 via-[#0E6B54]/45 to-[#0E6B54]/15 md:hidden" />

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map((step, i) => (
              <motion.div
                key={step.n}
                variants={fadeUp}
                custom={i}
                className="relative z-10 flex items-start gap-5 md:flex-col md:items-center md:gap-0 md:text-center"
              >
                <div className="flex shrink-0 flex-col items-center">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#0E6B54]">
                    Step {step.n}
                  </span>
                  <div className="mt-2.5 grid h-16 w-16 place-items-center rounded-full bg-white shadow-lg ring-4 ring-[#0E6B54]/12">
                    <div className="grid h-12 w-12 place-items-center rounded-full bg-[#0E6B54] text-white">
                      <step.icon size={20} />
                    </div>
                  </div>
                </div>

                <div className="md:mt-4">
                  <h3 className="text-lg font-semibold text-[#12241F]">{step.title}</h3>
                  <p className="mt-1 max-w-[220px] text-sm text-[#12241F]/65 md:mx-auto">{step.desc}</p>
                  {step.n === "01" && (
                    <div className="mt-4 flex md:justify-center">
                      <StoreButtons />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}