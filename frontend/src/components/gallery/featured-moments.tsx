"use client";

import { Expand } from "lucide-react";
import { Reveal } from "@/components/shared/reveal";
import { GALLERY_ITEMS, type GalleryItem } from "@/content/gallery";
import { cn } from "@/lib/utils";
import { GalleryImage } from "./gallery-image";

/** Bento layout: one large lead tile, then four small ones. */
const SPANS = ["col-span-2 row-span-2", "", "", "", ""];

/**
 * Curated bento grid of stand-out photos with a slow idle float.
 * Clicking a tile opens the shared lightbox at that photo.
 */
export function FeaturedMoments({ onSelect }: { onSelect: (item: GalleryItem) => void }) {
  return (
    <ul className="grid grid-cols-2 grid-rows-2 gap-4 sm:grid-cols-4 sm:gap-5">
      {GALLERY_ITEMS.map((item, i) => {
        const lead = i === 0;
        return (
          <Reveal key={`${item.caption}-${i}`} as="li" index={i} className={SPANS[i]}>
            <div className="melete-bento-float h-full" style={{ animationDelay: `${i * 0.6}s` }}>
              <button
                type="button"
                aria-label={`Preview: ${item.caption}`}
                onClick={() => onSelect(item)}
                className="group relative block h-full min-h-[130px] w-full overflow-hidden rounded-3xl bg-white/70 text-left shadow-md ring-1 ring-black/[0.03] transition-shadow duration-500 hover:shadow-2xl hover:shadow-brand-dark/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand sm:min-h-[150px]"
              >
                <GalleryImage
                  src={item.src}
                  alt={item.caption}
                  sizes={lead ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 640px) 25vw, 50vw"}
                  className="scale-[1.02] group-hover:scale-[1.1]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-[#0A2620]/85 via-[#0A2620]/10 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-brand-dark backdrop-blur-sm">
                  {item.tag}
                </span>
                <span
                  className={cn(
                    "absolute bottom-3 left-3 right-3 font-medium text-white",
                    lead ? "text-base sm:text-lg" : "text-xs sm:text-sm"
                  )}
                >
                  {item.caption}
                </span>
                <span className="absolute right-3 top-3 grid h-7 w-7 scale-75 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                  <Expand size={13} aria-hidden />
                </span>
              </button>
            </div>
          </Reveal>
        );
      })}
    </ul>
  );
}
