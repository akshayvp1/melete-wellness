/**
 * CSS keyframes for the home page's lightweight motion (entrance, idle float,
 * content swap). Rendered with React 19's `href` + `precedence`, so the <style>
 * is hoisted into <head> once, however many components render it.
 */
const CSS = `
@keyframes melete-enter {
  from { opacity: 0; transform: translateY(24px); }
  to { opacity: 1; transform: none; }
}
@keyframes melete-swap-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: none; }
}
@keyframes melete-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}
.melete-enter { animation: melete-enter 0.7s cubic-bezier(0.22, 1, 0.36, 1) both; }
.melete-swap-in { animation: melete-swap-in 0.25s cubic-bezier(0.22, 1, 0.36, 1) both; }
.melete-float { animation: melete-float 4s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) {
  .melete-enter, .melete-swap-in, .melete-float { animation: none; }
}
`;

export function MotionKeyframes() {
  return (
    <style href="melete-motion-keyframes" precedence="default">
      {CSS}
    </style>
  );
}

/** Inline style for a staggered `.melete-enter` element (80ms per step). */
export function enterDelay(index: number): React.CSSProperties {
  return { animationDelay: `${index * 80}ms` };
}
