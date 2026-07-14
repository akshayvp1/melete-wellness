/**
 * BackgroundCurves — the interconnecting ribbon.
 * Two soft S-curve ribbons run the full height of the page, each
 * drifting slowly at its own pace, plus a thin trace line with a
 * flowing dash animation along it — so the background itself feels
 * alive and in motion, not a static decoration. Nothing here is a
 * boxed section; it's one continuous surface behind everything.
 */

export function BackgroundCurves() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-20 overflow-hidden">
      <style>{`
        @keyframes melete-curve-drift-a {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(30px, -46px) scale(1.02); }
        }
        @keyframes melete-curve-drift-b {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(-36px, 40px) scale(1.015); }
        }
        @keyframes melete-curve-flow {
          to { stroke-dashoffset: -240; }
        }
        .melete-curve-a { animation: melete-curve-drift-a 18s ease-in-out infinite; }
        .melete-curve-b { animation: melete-curve-drift-b 22s ease-in-out infinite; }
        .melete-curve-trace { animation: melete-curve-flow 7s linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .melete-curve-a, .melete-curve-b, .melete-curve-trace { animation: none; }
        }
      `}</style>
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 5200"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* back layer — soft pale ribbon; opacity raised so it actually
            reads against the gradient instead of disappearing into it */}
        <g className="melete-curve-a">
          <path
            d="M0,120 C 340,340 220,620 520,760 C 900,930 1180,760 1440,980
               L1440,1900 C 1180,1720 940,1980 620,1860 C 300,1740 260,2020 0,1900
               L0,2900 C 300,2760 420,3040 700,2920 C 1020,2780 1180,3060 1440,2940
               L1440,3900 C 1140,3760 980,4020 660,3900 C 360,3790 260,4060 0,3940
               L0,5200 L1440,5200 L1440,120 Z"
            fill="rgba(255,255,255,0.55)"
          />
        </g>

        {/* second layer — emerald-tinted ribbon offset the other way,
            drifting on its own independent rhythm for depth */}
        <g className="melete-curve-b">
          <path
            d="M1440,300 C 1100,480 1220,780 900,900 C 560,1030 320,860 0,1080
               L0,2100 C 320,1940 540,2200 860,2080 C 1180,1960 1220,2220 1440,2100
               L1440,3200 C 1120,3060 1000,3320 680,3200 C 380,3090 300,3360 0,3240
               L0,4300 C 320,4160 460,4420 780,4300 C 1080,4180 1220,4440 1440,4320 Z"
            fill="rgba(14,107,84,0.10)"
          />
        </g>

        {/* thin traced lines with a flowing dash animation — a clearly
            visible current running the length of the ribbon */}
        <g
          className="melete-curve-trace"
          fill="none"
          stroke="rgba(10,38,32,0.30)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray="10 16"
        >
          <path d="M0,120 C 340,340 220,620 520,760 C 900,930 1180,760 1440,980" />
          <path d="M1440,1900 C 1180,1720 940,1980 620,1860 C 300,1740 260,2020 0,1900" />
          <path d="M0,2900 C 300,2760 420,3040 700,2920 C 1020,2780 1180,3060 1440,2940" />
          <path d="M1440,3900 C 1140,3760 980,4020 660,3900 C 360,3790 260,4060 0,3940" />
        </g>

        {/* a second, sand-accent trace along the emerald ribbon — gives the
            background two distinct curve motifs instead of a single line */}
        <g
          className="melete-curve-trace"
          fill="none"
          stroke="rgba(231,169,107,0.32)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="6 18"
        >
          <path d="M1440,300 C 1100,480 1220,780 900,900 C 560,1030 320,860 0,1080" />
          <path d="M0,2100 C 320,1940 540,2200 860,2080 C 1180,1960 1220,2220 1440,2100" />
          <path d="M1440,3200 C 1120,3060 1000,3320 680,3200 C 380,3090 300,3360 0,3240" />
        </g>
      </svg>
    </div>
  );
}