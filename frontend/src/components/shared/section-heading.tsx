import { cn } from "@/lib/utils";
import { Eyebrow } from "./eyebrow";

interface SectionHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  /** Use "h1" only once per page (page headers). */
  as?: "h1" | "h2";
  className?: string;
}

/** Eyebrow + title + description, used at the top of every section. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";
  return (
    <div className={cn(centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl", className)}>
      {eyebrow && (
        <Eyebrow className={centered ? undefined : "mx-0"}>{eyebrow}</Eyebrow>
      )}
      <Heading
        className={cn(
          "font-bold tracking-tight text-ink",
          eyebrow && "mt-4",
          Heading === "h1" ? "text-3xl sm:text-5xl" : "text-3xl sm:text-4xl"
        )}
      >
        {title}
      </Heading>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-ink/70">{description}</p>
      )}
    </div>
  );
}
