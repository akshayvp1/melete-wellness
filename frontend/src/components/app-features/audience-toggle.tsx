"use client";

/**
 * AudienceToggle — a compact, fixed-size segmented toggle for "For
 * Clients" / "For Professionals". Deliberately NOT built on the shadcn
 * Tabs primitive: every dimension here (width, height, pill size) is an
 * explicit pixel value, so this can never inflate into an oversized box
 * or circle the way an auto-sized pill can. The active side is a sliding
 * highlight animated with framer-motion.
 */

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { AUDIENCE_TOGGLE_OPTIONS } from "@/lib/constants";

export function AudienceToggle({
  value,
  onChange,
}: {
  value: "clients" | "professionals";
  onChange: (v: "clients" | "professionals") => void;
}) {
  return (
    <div className="relative mx-auto grid h-14 w-[320px] grid-cols-2 rounded-full bg-white/60 p-1.5 shadow-inner shadow-black/[0.03] backdrop-blur-sm sm:w-[380px]">
      <motion.div
        className="absolute inset-y-1.5 left-1.5 h-11 w-[calc(50%-6px)] rounded-full bg-[#0E6B54] shadow-md shadow-[#0A4F3F]/20"
        animate={{ x: value === "clients" ? 0 : "100%" }}
        transition={{ type: "spring", stiffness: 380, damping: 32 }}
      />
      {AUDIENCE_TOGGLE_OPTIONS.map((opt) => (
        <button
          key={opt.key}
          type="button"
          onClick={() => onChange(opt.key)}
          aria-pressed={value === opt.key}
          className={cn(
            "relative z-10 flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors duration-200",
            value === opt.key ? "text-white" : "text-[#0A4F3F]/70 hover:text-[#0A4F3F]"
          )}
        >
          <opt.icon size={16} className={cn(value === opt.key ? "opacity-100" : "opacity-60")} />
          {opt.label}
        </button>
      ))}
    </div>
  );
}