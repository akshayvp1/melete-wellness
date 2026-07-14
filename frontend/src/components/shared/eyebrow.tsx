export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="mx-auto block w-fit max-w-[92vw] whitespace-normal break-words rounded-full bg-white/60 px-3 py-1 text-center text-[10px] font-semibold uppercase leading-snug tracking-[0.08em] text-[#0A4F3F] sm:px-4 sm:py-1.5 sm:text-xs sm:tracking-[0.14em]"
    >
      {children}
    </span>
  );
}