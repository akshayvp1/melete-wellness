import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  /** "left" for roomy grid cards, "center" for compact stat-style cards. */
  align?: "left" | "center";
  className?: string;
}

/** Icon + title + description card used across the about and services pages. */
export function FeatureCard({
  icon: Icon,
  title,
  description,
  align = "left",
  className,
}: FeatureCardProps) {
  const centered = align === "center";
  return (
    <Card
      className={cn(
        "group h-full border-brand/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md",
        centered ? "p-5 text-center" : "p-7",
        className
      )}
    >
      <div
        className={cn(
          "grid size-12 place-items-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white",
          centered ? "mx-auto mb-3" : "mb-5"
        )}
      >
        <Icon className="size-6" aria-hidden />
      </div>
      <h3 className={cn("font-semibold text-ink", centered ? "text-base" : "text-lg")}>{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/70">{description}</p>
    </Card>
  );
}
