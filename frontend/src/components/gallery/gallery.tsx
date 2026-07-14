"use client";

/**
 * Gallery — "Moments from our programs" section.
 */

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Eyebrow } from "@/components/shared/eyebrow";
import { fadeUp, stagger } from "@/lib/motion-variants";
import {
  GALLERY_ITEMS,
  GALLERY_STATS,
  ALL_GALLERY_ITEMS,
  type GalleryItem,
} from "@/lib/constants";

import { AnimatedCounter } from "@/components/gallery/animated-counter";
import { FeaturedMoments } from "@/components/gallery/featured-moments";
import { GalleryRow } from "@/components/gallery/gallery-row";
import { GalleryLightbox } from "@/components/gallery/gallery-lightbox";

export function Gallery() {
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: marqueeScroll } = useScroll({
    target: marqueeRef,
    offset: ["start end", "end start"],
  });
  // rows drift up/down at different rates as you scroll through the
  // section, layering on top of each row's own horizontal marquee motion
  const rowY1 = useTransform(marqueeScroll, [0, 1], [26, -26]);
  const rowY2 = useTransform(marqueeScroll, [0, 1], [-18, 18]);
  const rowY3 = useTransform(marqueeScroll, [0, 1], [34, -34]);
 
  const selectItem = (item: GalleryItem) => {
    const idx = ALL_GALLERY_ITEMS.indexOf(item);
    setPreviewIndex(idx === -1 ? 0 : idx);
  };
 
  const step = (delta: number) => {
    setPreviewIndex((curr) => {
      if (curr === null) return curr;
      const total = ALL_GALLERY_ITEMS.length;
      return (curr + delta + total) % total;
    });
  };
 
  return (
    <section className="py-10 sm:py-24">
      {/* Keyframes for the marquee and card glow — scoped here since this
          is the only section that uses them. */}
      <style>{`
        @keyframes melete-marquee {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        @keyframes melete-marquee-reverse {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes melete-gallery-glow-spin {
          to { --melete-angle: 360deg; }
        }
        @property --melete-angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        .melete-gallery-glow {
          background: conic-gradient(from var(--melete-angle), #0E6B54, #E7A96B, #DCEAE3, #0E6B54);
          animation: melete-gallery-glow-spin 3.5s linear infinite;
          filter: blur(10px);
        }
        .melete-gallery-card { transform-style: preserve-3d; }
        @keyframes melete-shimmer-sweep {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        .melete-shimmer {
          background-image: linear-gradient(100deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0) 70%);
          background-size: 200% 100%;
          animation: melete-shimmer-sweep 1.4s ease-in-out infinite;
        }
        @keyframes melete-bento-float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(1deg); }
        }
        .melete-bento-float { animation: melete-bento-float 6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .marquee-mask [style*="animation"] {
            animation-play-state: paused !important;
          }
          .melete-gallery-glow, .melete-shimmer, .melete-bento-float { animation: none; }
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          variants={stagger}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.div variants={fadeUp}>
            <Eyebrow>Out in the field</Eyebrow>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            custom={1}
            className="mt-5 font-[var(--font-display,serif)] text-3xl font-bold tracking-tight text-[#12241F] sm:text-4xl"
          >
            Moments from our programs
          </motion.h2>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="mt-4 text-[#12241F]/70"
          >
            Workshops, screenings, outreach sessions, and awareness programs
            conducted by Melete across schools, colleges, hospitals, and
            communities.
          </motion.p>

          <motion.div
            variants={fadeUp}
            custom={3}
            className="mx-auto mt-8 flex max-w-md divide-x divide-[#0A4F3F]/10 rounded-2xl border border-white/50 bg-white/50 backdrop-blur-sm"
          >
            {GALLERY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex-1 px-4 py-4 text-center"
              >
                <div className="font-[var(--font-display,serif)] text-2xl font-bold text-[#0A4F3F] sm:text-3xl">
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                  />
                </div>

                <div className="mt-1 text-xs text-[#12241F]/60">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <div className="mt-14">
        <FeaturedMoments onSelect={selectItem} />
      </div>

      <motion.div
        ref={marqueeRef}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        variants={stagger}
        className="mt-14 space-y-5"
      >
        <motion.div variants={fadeUp} style={{ y: rowY1 }}>
          <GalleryRow
            items={GALLERY_ITEMS}
            duration={40}
            onSelect={selectItem}
          />
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={1}
          style={{ y: rowY2 }}
        >
          <GalleryRow
            items={[...GALLERY_ITEMS].reverse()}
            reverse
            duration={48}
            onSelect={selectItem}
          />
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={2}
          style={{ y: rowY3 }}
        >
          <GalleryRow
            items={GALLERY_ITEMS}
            duration={56}
            onSelect={selectItem}
          />
        </motion.div>
      </motion.div>

      <GalleryLightbox
        index={previewIndex}
        onClose={() => setPreviewIndex(null)}
        onStep={step}
      />
    </section>
  );
}