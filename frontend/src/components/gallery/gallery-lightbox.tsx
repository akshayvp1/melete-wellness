"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { ALL_GALLERY_ITEMS } from "@/content/gallery";
import { GalleryImage } from "./gallery-image";

interface GalleryLightboxProps {
  index: number | null;
  onClose: () => void;
  onStep: (delta: number) => void;
}

const ARROW_CLASS =
  "absolute top-1/2 z-10 hidden h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:grid";

/**
 * Full-size preview with prev/next across every gallery photo. Closes on
 * backdrop click, the close button or Escape; arrow keys navigate.
 * framer-motion is kept here for the enter/exit (AnimatePresence) transitions.
 */
export function GalleryLightbox({ index, onClose, onStep }: GalleryLightboxProps) {
  const item = index !== null ? ALL_GALLERY_ITEMS[index] : null;
  const open = item != null;

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose, onStep]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.caption}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0A2620]/85 p-4 backdrop-blur-md sm:p-8"
          onClick={onClose}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onStep(-1);
            }}
            aria-label="Previous photo"
            className={`${ARROW_CLASS} left-3`}
          >
            <ArrowLeft size={18} aria-hidden />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onStep(1);
            }}
            aria-label="Next photo"
            className={`${ARROW_CLASS} right-3`}
          >
            <ArrowRight size={18} aria-hidden />
          </button>

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-brand-page shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-[#0A2620]/60 text-white backdrop-blur-sm transition-colors hover:bg-[#0A2620]/80"
            >
              <X size={18} aria-hidden />
            </button>
            <div className="relative aspect-[4/3]">
              <GalleryImage src={item.src} alt={item.caption} sizes="(min-width: 768px) 768px, 100vw" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 p-5">
              <div>
                <p className="text-base font-medium text-ink">{item.caption}</p>
                <p className="mt-0.5 text-xs text-ink/50">
                  {(index ?? 0) + 1} of {ALL_GALLERY_ITEMS.length}
                </p>
              </div>
              <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-dark">
                {item.tag}
              </span>
            </div>
            {/* Mobile-only nav: the floating arrows are hidden below sm. */}
            <div className="flex items-center justify-between gap-3 border-t border-black/5 px-5 py-3 sm:hidden">
              <button type="button" onClick={() => onStep(-1)} className="text-sm font-medium text-brand-dark">
                &larr; Previous
              </button>
              <button type="button" onClick={() => onStep(1)} className="text-sm font-medium text-brand-dark">
                Next &rarr;
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
