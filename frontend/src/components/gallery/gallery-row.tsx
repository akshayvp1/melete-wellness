"use client";

/**
 * GalleryRow — one auto-scrolling row of shadcn Cards on an infinite CSS
 * loop. Cards tilt and glow on hover. Pauses on hover/focus and respects
 * prefers-reduced-motion (see the keyframes/styles registered by the
 * parent Gallery section).
 */

import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Expand } from "lucide-react";
import { GalleryImage } from "@/components/gallery/gallery-image";
import type { GalleryItem } from "@/lib/constants";

export function GalleryRow({
  items,
  reverse = false,
  duration = 42,
  onSelect,
}: {
  items: GalleryItem[];
  reverse?: boolean;
  duration?: number;
  onSelect: (item: GalleryItem) => void;
}) {
  // Duplicated once so the strip can loop seamlessly at -50%.
  const track = [...items, ...items];

  return (
    <div
      className="marquee-mask relative overflow-hidden"
      style={{
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        maskImage:
          "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
      }}
    >
      <div
        className="flex w-max gap-5 will-change-transform hover:[animation-play-state:paused] focus-within:[animation-play-state:paused]"
        style={{
          animation: `${reverse ? "melete-marquee-reverse" : "melete-marquee"} ${duration}s linear infinite`,
        }}
      >
        {track.map((item, i) => (
          <Card
            key={`${item.caption}-${i}`}
            tabIndex={0}
            role="button"
            aria-label={`Preview: ${item.caption}`}
            onClick={() => onSelect(item)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(item);
              }
            }}
            className="melete-gallery-card group relative w-[250px] shrink-0 cursor-pointer overflow-hidden rounded-3xl border-white/60 bg-white/70 p-0 shadow-md ring-1 ring-black/[0.03] transition-all duration-500 ease-out hover:-translate-y-2 hover:rotate-[-0.6deg] hover:shadow-2xl hover:shadow-[#0A4F3F]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E6B54] sm:w-[300px]"
          >
            {/* animated gradient ring that sweeps in on hover */}
            <span className="melete-gallery-glow pointer-events-none absolute -inset-px z-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <AspectRatio ratio={4 / 3} className="relative z-[1]">
              {/* GalleryImage handles loading shimmer + graceful fallback,
                  so dummy photos always render something on-brand even if
                  the placeholder host is unreachable. */}
              <GalleryImage
                src={item.src}
                alt={item.caption}
                className="absolute inset-0 h-full w-full scale-[1.02] object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.13]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2620]/90 via-[#0A2620]/15 to-transparent transition-opacity duration-500 group-hover:from-[#0A2620]/95" />
              <Badge className="absolute left-3.5 top-3.5 rounded-full border-none bg-white/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#0A4F3F] backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-0.5">
                {item.tag}
              </Badge>
              <span className="absolute right-3.5 top-3.5 grid h-8 w-8 origin-center scale-75 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:scale-100 group-hover:bg-white/25 group-hover:opacity-100">
                <Expand size={15} />
              </span>
              <p className="absolute bottom-4 left-4 right-4 translate-y-1 text-sm font-medium text-white transition-transform duration-500 group-hover:translate-y-0">
                {item.caption}
              </p>
            </AspectRatio>
          </Card>
        ))}
      </div>
    </div>
  );
}