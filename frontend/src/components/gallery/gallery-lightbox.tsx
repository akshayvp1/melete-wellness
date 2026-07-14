"use client";

/**
 * GalleryLightbox — full-size preview for a selected gallery moment, with
 * prev/next navigation across every photo in the gallery. Closes on
 * backdrop click, the close button, or Escape; arrow keys navigate.
 */

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, X } from "lucide-react";
import { GalleryImage } from "@/components/gallery/gallery-image";
import { ALL_GALLERY_ITEMS } from "@/lib/constants";

export function GalleryLightbox({
  index,
  onClose,
  onStep,
}: {
  index: number | null;
  onClose: () => void;
  onStep: (delta: number) => void;
}) {
  const item = index !== null ? ALL_GALLERY_ITEMS[index] : null;

  useEffect(() => {
    if (item === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [item, onClose, onStep]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0A2620]/85 p-4 backdrop-blur-md sm:p-8"
          onClick={onClose}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStep(-1);
            }}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:grid"
          >
            <ArrowRight size={18} className="rotate-180" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onStep(1);
            }}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:grid"
          >
            <ArrowRight size={18} />
          </button>

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-[#FBF9F5] shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-[#0A2620]/60 text-white backdrop-blur-sm transition-colors hover:bg-[#0A2620]/80"
            >
              <X size={18} />
            </button>
            <AspectRatio ratio={4 / 3}>
              <GalleryImage
                src={item.src}
                alt={item.caption}
                className="h-full w-full object-cover"
              />
            </AspectRatio>
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div>
                <p className="text-base font-medium text-[#12241F]">{item.caption}</p>
                <p className="mt-0.5 text-xs text-[#12241F]/50">
                  {(index ?? 0) + 1} of {ALL_GALLERY_ITEMS.length}
                </p>
              </div>
              <Badge className="rounded-full border-none bg-[#0E6B54]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#0A4F3F]">
                {item.tag}
              </Badge>
            </div>
            {/* mobile-only nav, since the floating arrows are hidden below sm */}
            <div className="flex items-center justify-between gap-3 border-t border-black/5 px-5 py-3 sm:hidden">
              <button
                onClick={() => onStep(-1)}
                className="text-sm font-medium text-[#0A4F3F]"
                aria-label="Previous photo"
              >
                ← Previous
              </button>
              <button
                onClick={() => onStep(1)}
                className="text-sm font-medium text-[#0A4F3F]"
                aria-label="Next photo"
              >
                Next →
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}