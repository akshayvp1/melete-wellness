/**
 * Gallery keyframes: loading shimmer and the featured tiles' gentle idle float.
 * Hoisted into <head> once via React 19's `href` + `precedence`.
 */
const CSS = `
@keyframes melete-shimmer-sweep {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
.melete-shimmer {
  background-image: linear-gradient(100deg, rgba(255,255,255,0) 30%, rgba(255,255,255,0.55) 50%, rgba(255,255,255,0) 70%);
  background-size: 200% 100%;
  animation: melete-shimmer-sweep 1.4s ease-in-out infinite;
}

@keyframes melete-bento-float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(1deg); }
}
.melete-bento-float { animation: melete-bento-float 6s ease-in-out infinite; }

@media (prefers-reduced-motion: reduce) {
  .melete-shimmer, .melete-bento-float { animation: none; }
}
`;

export function GalleryStyles() {
  return (
    <style href="melete-gallery-styles" precedence="default">
      {CSS}
    </style>
  );
}
