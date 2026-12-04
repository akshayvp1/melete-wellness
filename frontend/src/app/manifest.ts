import type { MetadataRoute } from "next";
import { SITE } from "@/config/site";

/** Brand colour (Tailwind `brand` token). */
const BRAND_COLOR = "#0E6B54";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name} - Mental Health Support`,
    short_name: "Melete",
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: BRAND_COLOR,
    icons: [
      { src: "/favicon.ico", sizes: "any", type: "image/x-icon" },
      // The current logo is not square; add square 192/512 PNGs for best install results.
      { src: "/images/logo.png", sizes: "449x356", type: "image/png" },
    ],
  };
}
