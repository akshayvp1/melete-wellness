import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface IconFeatureCardProps {
  icon: LucideIcon;
  title: string;
  desc: string;
  /** "solid" = white icon on brand green, "soft" = brand icon on a pale tint. */
  tone?: "solid" | "soft";
  className?: string;
}

/** Frosted card with an icon tile, title and short description. */
export function IconFeatureCard({
  icon: Icon,
  title,
  desc,
  tone = "soft",
  className,
}: IconFeatureCardProps) {
  return (
    <div
      className={cn(
        "h-full rounded-2xl bg-white/70 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:bg-white/80 hover:shadow-md",
        className
      )}
    >
      <span
        className={cn(
          "grid h-11 w-11 place-items-center rounded-xl",
          tone === "solid" ? "bg-brand text-white" : "bg-brand/10 text-brand"
        )}
      >
        <Icon size={19} aria-hidden />
      </span>
      <h3 className="mt-4 text-lg font-semibold leading-snug text-ink">{title}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-ink/65">{desc}</p>
    </div>
  );
}
