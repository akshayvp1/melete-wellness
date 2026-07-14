"use client";

/**
 * Collaborators — "Trusted & collaborating with" logo/name strip.
 */

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Building2 } from "lucide-react";
import { fadeUp, stagger } from "@/lib/motion-variants";
import { COLLABORATORS } from "@/lib/constants";

export function Collaborators() {
  return (
    <section className="py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4">
        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="text-center text-xs font-semibold uppercase tracking-[0.14em] text-[#12241F]/70"
        >
          Trusted & collaborating with
        </motion.p>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          {COLLABORATORS.map((name) => (
            <motion.div key={name} variants={fadeUp}>
              <Badge
                variant="outline"
                className="flex items-center gap-2 rounded-full border-white/50 bg-white/50 px-4 py-2 text-sm font-medium text-[#12241F]/75 grayscale transition-all duration-300 hover:grayscale-0 hover:border-[#0E6B54]/40"
              >
                <Building2 size={14} className="text-[#0E6B54]" />
                {name}
              </Badge>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}