"use client";

/**
 * Hero section.
 */

import Image from "next/image";
import { motion } from "framer-motion";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2 } from "lucide-react";
import { Eyebrow } from "@/components/shared/eyebrow";
import { StoreButtons } from "@/components/shared/store-buttons";
import { fadeUp, stagger } from "@/lib/motion-variants";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-20 pb-12 sm:pt-28 sm:pb-20 lg:pt-40 lg:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* LEFT CONTENT */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={stagger}
            className="text-center lg:text-left"
          >
            <motion.div variants={fadeUp}>
              <Eyebrow>India&rsquo;s Leading Psychologist Network</Eyebrow>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              custom={1}
              className="mt-6 font-[var(--font-display,serif)] text-3xl font-bold leading-tight tracking-tight text-[#12241F] sm:text-5xl lg:text-6xl"
            >
              Take Control of Your{" "}
              <span className="text-[#0A4F3F]">
                Mental Well-Being
              </span>
            </motion.h1>

            <motion.ul
              variants={fadeUp}
              custom={2}
              className="mx-auto mt-6 w-fit space-y-4 lg:mx-0"
            >
              {[
                "Caring, licensed professionals",
                "For children, parents, adults & seniors",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-left text-[#12241F]/75"
                >
                  <CheckCircle2
                    size={18}
                    className="shrink-0 text-[#0E6B54]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </motion.ul>

            <motion.div
              variants={fadeUp}
              custom={3}
              className="mt-8 flex justify-center lg:justify-start"
            >
              <StoreButtons />
            </motion.div>

            <motion.div variants={fadeUp} custom={4} className="mt-10">
              <Separator className="bg-white/50" />

              <div className="mt-8 grid grid-cols-2 gap-6 sm:flex sm:justify-center sm:gap-12 lg:justify-start">
                {[
                  {
                    value: "100+",
                    label: "Sessions",
                  },
                  {
                    value: "100+",
                    label: "Psychologists",
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="font-[var(--font-display,serif)] text-3xl font-bold text-[#0A4F3F]">
                      {item.value}
                    </div>

                    <div className="mt-1 text-sm text-[#12241F]/70">
                      {item.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex justify-center"
          >
            {/* idle layer only: a slow, continuous float so the image is
                always gently alive — no scroll-linked movement anymore */}
            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Image
                src="images/counseling.png"
                alt="Mental Wellness"
                width={700}
                height={700}
                priority
                className="
                  h-auto
                  w-full
                  max-w-[260px]
                  sm:max-w-[360px]
                  md:max-w-[430px]
                  lg:max-w-[560px]
                  xl:max-w-[620px]
                  object-contain
                "
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}