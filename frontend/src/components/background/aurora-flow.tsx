/**
 * AuroraFlow — soft, drifting gradient blobs.
 * Large blurred color fields slowly drift and breathe in place, the
 * same "aurora"-style movement as the reference clip, but in Melete's
 * own palette (emerald / sand / sage) instead of a generic blue-purple
 * mesh. This is the deepest layer — curves and the node network sit on
 * top of it — so the whole background feels alive.
 */

export function AuroraFlow() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-30 overflow-hidden">
      <style>{`
        @keyframes melete-aurora-1 {
          0%, 100% { transform: translate(-8%, -6%) scale(1) rotate(0deg); }
          50% { transform: translate(14%, 20%) scale(1.25) rotate(8deg); }
        }
        @keyframes melete-aurora-2 {
          0%, 100% { transform: translate(8%, 6%) scale(1) rotate(0deg); }
          50% { transform: translate(-20%, -16%) scale(1.3) rotate(-10deg); }
        }
        @keyframes melete-aurora-3 {
          0%, 100% { transform: translate(0%, 0%) scale(1); }
          50% { transform: translate(-14%, 18%) scale(1.16); }
        }
        @keyframes melete-aurora-4 {
          0%, 100% { transform: translate(0%, 0%) rotate(-8deg) scale(1); opacity: 0.5; }
          50% { transform: translate(-6%, 10%) rotate(4deg) scale(1.1); opacity: 0.75; }
        }
        .melete-aurora-1 { animation: melete-aurora-1 22s ease-in-out infinite; }
        .melete-aurora-2 { animation: melete-aurora-2 28s ease-in-out infinite; }
        .melete-aurora-3 { animation: melete-aurora-3 26s ease-in-out infinite; }
        .melete-aurora-4 { animation: melete-aurora-4 34s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .melete-aurora-1, .melete-aurora-2, .melete-aurora-3, .melete-aurora-4 { animation: none; }
        }
      `}</style>
      <div className="melete-aurora-1 absolute -left-52 -top-40 h-[560px] w-[560px] rounded-full bg-[#0E6B54]/25 blur-[110px]" />
      <div className="melete-aurora-2 absolute -right-40 top-1/3 h-[520px] w-[520px] rounded-full bg-[#E7A96B]/25 blur-[110px]" />
      <div className="melete-aurora-3 absolute -bottom-48 left-1/4 h-[620px] w-[620px] rounded-full bg-[#DCEAE3]/70 blur-[120px]" />
      {/* diagonal-cut accent field — a large soft rotated slab drifting behind
          the hero, echoing the reference clip's angled corner shape without
          literally copying it (kept abstract + on-brand, sits far back) */}
      <div className="melete-aurora-4 absolute -right-1/4 -top-1/4 h-[900px] w-[900px] bg-gradient-to-br from-[#0E6B54]/18 via-transparent to-[#E7A96B]/14 blur-[90px] [clip-path:polygon(30%_0%,100%_0%,100%_70%,0%_100%)]" />
    </div>
  );
}