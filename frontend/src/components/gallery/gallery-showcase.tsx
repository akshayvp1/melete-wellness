"use client";

import { useCallback, useState } from "react";
import { ALL_GALLERY_ITEMS, type GalleryItem } from "@/content/gallery";
import { FeaturedMoments } from "./featured-moments";
import { GalleryLightbox } from "./gallery-lightbox";

/** Interactive part of the gallery: program photos grid + lightbox preview. */
export function GalleryShowcase() {
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  const select = useCallback((item: GalleryItem) => {
    const idx = ALL_GALLERY_ITEMS.indexOf(item);
    setPreviewIndex(idx === -1 ? 0 : idx);
  }, []);

  const step = useCallback((delta: number) => {
    setPreviewIndex((curr) => {
      if (curr === null) return curr;
      const total = ALL_GALLERY_ITEMS.length;
      return (curr + delta + total) % total;
    });
  }, []);

  const close = useCallback(() => setPreviewIndex(null), []);

  return (
    <>
      <div className="mt-14">
        <FeaturedMoments onSelect={select} />
      </div>

      <GalleryLightbox index={previewIndex} onClose={close} onStep={step} />
    </>
  );
}
