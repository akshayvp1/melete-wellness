"use client";

/**
 * GalleryImage — drop-in replacement for a plain <img> inside the gallery:
 * shows a soft shimmer while the dummy photo loads, fades it in once it's
 * ready, and falls back to an on-brand icon tile if the image ever fails
 * to load — so a photo placeholder is never a blank box.
 */

import { useState } from "react";
import { HeartHandshake } from "lucide-react";
import { cn } from "@/lib/utils";

export function GalleryImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  if (status === "error") {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#0E6B54]/18 via-[#DCEAE3]/40 to-[#E7A96B]/18">
        <HeartHandshake className="text-[#0A4F3F]/45" size={30} />
        <span className="px-4 text-center text-[11px] font-medium text-[#0A4F3F]/50">{alt}</span>
      </div>
    );
  }

  return (
    <>
      {status === "loading" && (
        <div className="melete-shimmer absolute inset-0 bg-[#DCEAE3]/60" />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={cn(
          className,
          "transition-opacity duration-700 ease-out",
          status === "loaded" ? "opacity-100" : "opacity-0"
        )}
      />
    </>
  );
}