"use client";

/**
 * OnDemandAndAI — on-demand consultation copy plus the AI support card
 * and feature grid.
 */

import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import { Eyebrow } from "@/components/shared/eyebrow";
import { fadeUp, stagger } from "@/lib/motion-variants";
import { AI_FEATURES } from "@/lib/constants";

export function OnDemandAndAI() {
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
          <motion.div variants={fadeUp}><Eyebrow>On-Demand Consultation</Eyebrow></motion.div>
          <motion.h2
            variants={fadeUp}
            custom={1}
            className="mt-5 font-[var(--font-display,serif)] text-3xl font-bold tracking-tight text-[#12241F] sm:text-4xl"
          >
            Get immediate support when you need it most
          </motion.h2>
          <motion.p variants={fadeUp} custom={2} className="mx-auto mt-4 max-w-md text-[#12241F]/70">
            Flexible scheduling and trusted professionals, ready whenever you are.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={stagger}
          className="mt-10 grid grid-cols-1 gap-10 sm:gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center"
        >
          <motion.div variants={fadeUp}>
            <Card className="rounded-2xl border-[#E7A96B]/30 bg-white/70">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#E7A96B]/20 text-[#E7A96B]">
                    <Sparkles size={18} />
                  </span>
                  <Badge className="rounded-full border-none bg-transparent p-0 text-xs font-semibold uppercase tracking-wide text-[#E7A96B]">
                    AI-Powered
                  </Badge>
                </div>
                <CardTitle className="mt-3 text-xl text-[#12241F]">
                  Get Instant Calm with Free Quick AI Support
                </CardTitle>
                <CardDescription className="text-[#12241F]/70">
                  Experience immediate emotional support through our advanced AI companion, available 24/7.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button className="rounded-full bg-[#0E6B54] text-white hover:bg-[#0A4F3F]">
                  Talk to AI now
                  <ArrowRight className="ml-1.5 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={stagger} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {AI_FEATURES.map((f, i) => (
              <motion.div key={f.title} variants={fadeUp} custom={i}>
                <Card className="h-full rounded-2xl border-white/50 bg-white/60 transition-colors duration-300 hover:bg-white/80">
                  <CardHeader>
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0E6B54]/10 text-[#0E6B54]">
                      <f.icon size={18} />
                    </span>
                    <CardTitle className="mt-3 text-base text-[#12241F]">{f.title}</CardTitle>
                    <CardDescription className="text-[#12241F]/65">{f.desc}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}