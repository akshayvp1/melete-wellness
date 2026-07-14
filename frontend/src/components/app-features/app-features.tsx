"use client";

/**
 * AppFeatures — "Built for clients. Built for practices." section.
 * Ties together the AudienceToggle, a swapping context/stat card, and
 * the FeatureList for whichever audience is selected.
 */

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eyebrow } from "@/components/shared/eyebrow";
import { fadeUp, stagger } from "@/lib/motion-variants";
import { APP_FEATURES, AUDIENCE_COPY } from "@/lib/constants";
import { AudienceToggle } from "@/components/app-features/audience-toggle";
import { FeatureList } from "@/components/app-features/feature-list";

export function AppFeatures() {
  const [audience, setAudience] = useState<"clients" | "professionals">("clients");
  const copy = AUDIENCE_COPY[audience];

  return (
    <section className="py-10 sm:py-24">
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