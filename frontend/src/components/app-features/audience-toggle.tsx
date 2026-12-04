"use client";

import { AUDIENCE_TOGGLE_OPTIONS, type Audience } from "@/content/app-features";
import { cn } from "@/lib/utils";

interface AudienceToggleProps {
  value: Audience;
  onChange: (value: Audience) => void;
}

/**
 * Fixed-size segmented toggle ("For Clients" / "For Professionals") with a
 * sliding highlight (CSS transition). Explicit sizes keep it from growing.
 */
export function AudienceToggle({ value, onChange }: AudienceToggleProps) {
  return (
    <div
      role="group"
      aria-label="Choose audience"
      className="relative mx-auto grid h-14 w-[320px] grid-cols-2 rounded-full bg-white/60 p-1.5 shadow-inner shadow-black/[0.03] backdrop-blur-sm sm:w-[380px]"
    >
      <span
        aria-hidden
        className={cn(
          "absolute inset-y-1.5 left-1.5 w-[calc(50%-6px)] rounded-full bg-brand shadow-md shadow-brand-dark/20 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
          value === "professionals" && "translate-x-full"
        )}
      />
      {AUDIENCE_TOGGLE_OPTIONS.map(({ key, label, icon: Icon }) => {
        const active = value === key;
        return (
          <button
            key={key}
            type="button"
            onClick={() => onChange(key)}
            aria-pressed={active}
            className={cn(
              "relative flex items-center justify-center gap-2 rounded-full text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand",
              active ? "text-white" : "text-brand-dark/70 hover:text-brand-dark"
            )}
          >
            <Icon size={16} className={active ? "opacity-100" : "opacity-60"} aria-hidden />
            {label}
          </button>
        );
      })}
    </div>
  );
}
