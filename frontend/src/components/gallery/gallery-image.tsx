"use client";

import { useState } from "react";
import Image from "next/image";
import { HeartHandshake } from "lucide-react";
import { cn } from "@/lib/utils";

interface GalleryImageProps {
  src: string;
  alt: string;
  /** Passed to next/image; the image fills its (positioned) parent. */
  sizes: string;
  className?: string;
}

/**
 * Gallery photo that fills its parent: shimmer while loading, fade-in when
 * ready, and an on-brand icon tile if the image fails, so it is never blank.
 */
export function GalleryImage({ src, alt, sizes, className }: GalleryImageProps) {
  const [status, setStatus] = useState<"loading" | "loaded" | "error">("loading");

  if (status === "error") {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-brand/[0.18] via-[#DCEAE3]/40 to-[#E7A96B]/[0.18]">
        <HeartHandshake className="text-brand-dark/45" size={30} aria-hidden />
        <span className="px-4 text-center text-[11px] font-medium text-brand-dark/50">{alt}</span>
      </div>
    );
  }

  return (
    <>
      {status === "loading" && <div className="melete-shimmer absolute inset-0 bg-[#DCEAE3]/60" />}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        className={cn(
          "object-cover transition-[opacity,transform] duration-700 ease-out",
          status === "loaded" ? "opacity-100" : "opacity-0",
          className
        )}
      />
    </>
  );
}
