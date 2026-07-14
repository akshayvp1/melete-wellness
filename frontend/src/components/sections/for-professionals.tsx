"use client";

/**
 * ForProfessionals — "Join India's Leading Psychologist Network" section.
 */

import { motion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/components/shared/eyebrow";
import { fadeUp, stagger } from "@/lib/motion-variants";
import { EXPERT_PLAY_STORE_URL, PROFESSIONAL_POINTS } from "@/lib/constants";

export function ForProfessionals() {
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
          <motion.div variants={fadeUp}><Eyebrow>For Professionals</Eyebrow></motion.div>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="mt-5 font-[var(--font-display,serif)] text-3xl font-bold tracking-tight text-[#12241F] sm:text-4xl"
          >
            Join India&rsquo;s Leading Psychologist Network
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="mx-auto mt-4 text-[#12241F]/70">
            Melete empowers licensed psychologists to provide high-quality mental health care across India, completely on their own terms.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mt-10 grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-2"
        >
          <motion.div variants={fadeUp} className="order-2 lg:order-1">
            {/* Plain <img>, no Card wrapper — no white background, border,
                or shadow behind it, just the photo itself with rounded
                corners. Not next/image — remote Unsplash URLs render
                immediately without needing images.remotePatterns set in
                next.config.js. Swap to <Image fill .../> once your config
                allows images.unsplash.com if you want next/image's
                optimization. */}
            <div className="relative h-72 w-full overflow-hidden rounded-3xl sm:h-96">
              <img
                src="assets/community.png"
                alt="A psychologist reviewing session notes remotely"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div variants={fadeUp} custom={1} className="order-1 lg:order-2">
            <ul className="space-y-3.5">
              {PROFESSIONAL_POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#0E6B54]" />
                  <span className="text-sm text-[#12241F]/70">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex justify-center lg:justify-start">
              <a
                href={EXPERT_PLAY_STORE_URL}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "rounded-full bg-[#0E6B54] hover:bg-[#0A4F3F]"
                )}
              >
                Join Network
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}