"use client";

/**
 * ClosingCTA — final "Get the Melete App" call to action.
 */

import { motion } from "framer-motion";
import { StoreButtons } from "@/components/shared/store-buttons";
import { fadeUp, stagger } from "@/lib/motion-variants";

export function ClosingCTA() {
  return (
    <section className="py-14 sm:py-24">
      <div className="mx-auto max-w-2xl px-4 text-center">
        <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.4 }} variants={stagger}>
          <motion.h2
            variants={fadeUp}
            className="font-[var(--font-display,serif)] text-3xl font-bold tracking-tight text-[#12241F] sm:text-4xl"
          >
            Get the Melete App
          </motion.h2>
          <motion.p variants={fadeUp} custom={1} className="mt-4 text-[#12241F]/70">
            iOS &amp; Android — free download
          </motion.p>
          <motion.div variants={fadeUp} custom={2} className="mt-8 flex justify-center">
            <StoreButtons />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}