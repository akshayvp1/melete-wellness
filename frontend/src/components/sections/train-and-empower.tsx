"use client";

/**
 * TrainAndEmpower — "Train & Empower" section covering psychology
 * student training, internships, placement assistance, and mental
 * health awareness programs. Same centered-header + card-grid pattern
 * used by ConsultationSteps and the other sections on this page.
 */

import { motion } from "framer-motion";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap } from "lucide-react";
import { Eyebrow } from "@/components/shared/eyebrow";
import { fadeUp, stagger } from "@/lib/motion-variants";
import { TRAIN_AND_EMPOWER_FEATURES, TRAIN_AND_EMPOWER_INTRO } from "@/lib/constants";

export function TrainAndEmpower() {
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
          <motion.div variants={fadeUp}>
            <Eyebrow>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap size={13} />
                Student Programs
              </span>
            </Eyebrow>
          </motion.div>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="mt-5 font-[var(--font-display,serif)] text-3xl font-bold tracking-tight text-[#12241F] sm:text-4xl"
          >
            {TRAIN_AND_EMPOWER_INTRO.heading}
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="mx-auto mt-4 text-[#12241F]/70">
            {TRAIN_AND_EMPOWER_INTRO.body}
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          variants={stagger}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {TRAIN_AND_EMPOWER_FEATURES.map((f, i) => (
            <motion.div key={f.title} variants={fadeUp} custom={i}>
              <Card className="h-full rounded-2xl border-white/50 bg-white/70 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <CardHeader>
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#0E6B54] text-white">
                    <f.icon size={19} />
                  </span>
                  <CardTitle className="mt-4 text-lg">{f.title}</CardTitle>
                  <CardDescription>{f.desc}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}