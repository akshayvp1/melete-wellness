import { cn } from "@/lib/utils";

/** Small uppercase pill label shown above section titles. */
export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "mx-auto block w-fit max-w-[92vw] rounded-full bg-white/70 px-3 py-1 text-center text-[10px] font-semibold uppercase leading-snug tracking-[0.08em] text-brand-dark ring-1 ring-brand/10 sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-[0.14em]",
        className
      )}
    >
      {children}
    </span>
  );
}
