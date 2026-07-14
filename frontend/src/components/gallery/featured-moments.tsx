"use client";

/**
 * FeaturedMoments — a curated bento grid of five stand-out photos shown
 * above the marquee rows: a large hero tile plus four supporting tiles,
 * each scaling and fading in on its own delay, with a slow idle float so
 * the section feels alive even before anyone scrolls or hovers. Clicking
 * any tile opens the shared lightbox, at the correct position in the
 * full gallery.
 */

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Expand } from "lucide-react";
import { cn } from "@/lib/utils";
import { GalleryImage } from "@/components/gallery/gallery-image";
import { stagger } from "@/lib/motion-variants";
import { ALL_GALLERY_ITEMS, GALLERY_ITEMS, type GalleryItem } from "@/lib/constants";

export function FeaturedMoments({ onSelect }: { onSelect: (item: GalleryItem) => void }) {
  const featured = GALLERY_ITEMS;
  const spans = [
    "col-span-2 row-span-2",
    "col-span-1 row-span-1",
    "col-span-1 row-span-1",
    "col-span-1 row-span-1",
    "col-span-1 row-span-1",
  ];

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={stagger}
      className="mx-auto grid max-w-6xl grid-cols-2 grid-rows-2 gap-4 px-4 sm:grid-cols-4 sm:gap-5"
    >
      {featured.map((item, i) => (
        <motion.div
          key={`${item.caption}-${i}`}
          variants={{
            hidden: { opacity: 0, scale: 0.9, y: 20 },
            show: {
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
            },
          }}
          className={cn("melete-bento-float", spans[i])}
          style={{ animationDelay: `${i * 0.6}s` }}
        >
          <Card
            role="button"
            tabIndex={0}
            aria-label={`Preview: ${item.caption}`}
            onClick={() => onSelect(item)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(item);
              }
            }}
            className="group h-full w-full cursor-pointer overflow-hidden rounded-3xl border-white/60 bg-white/70 p-0 shadow-md ring-1 ring-black/[0.03] transition-all duration-500 hover:shadow-2xl hover:shadow-[#0A4F3F]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6B54]"
          >
            <div className="relative h-full min-h-[130px] w-full sm:min-h-[150px]">
              <GalleryImage
                src={item.src}
                alt={item.caption}
                className="absolute inset-0 h-full w-full scale-[1.02] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.1]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2620]/85 via-[#0A2620]/10 to-transparent" />
              <Badge className="absolute left-3 top-3 rounded-full border-none bg-white/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#0A4F3F] backdrop-blur-sm">
                {item.tag}
              </Badge>
              <p className={cn(
                "absolute bottom-3 left-3 right-3 font-medium text-white",
                i === 0 ? "text-base sm:text-lg" : "text-xs sm:text-sm"
              )}>
                {item.caption}
              </p>
              <span className="absolute right-3 top-3 grid h-7 w-7 scale-75 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
                <Expand size={13} />
              </span>
            </div>
          </Card>
        </motion.div>
      ))}
    </motion.div>
  );
}