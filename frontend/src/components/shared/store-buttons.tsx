import { Download } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/constants";

/**
 * NOTE ON shadcn <Button>: these link-buttons apply `buttonVariants(...)`
 * directly to an <a>, instead of `<Button asChild><a>...</a></Button>`.
 * asChild requires Button to wrap Radix's <Slot>, which the stock
 * `npx shadcn add button` output doesn't always include. This works with
 * the default component as-is. If your Button supports asChild, feel
 * free to swap back to that pattern.
 */
export function StoreButtons({ variant = "primary" }: { variant?: "primary" | "ghost" }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={APP_STORE_URL}
        target="_blank"
        rel="noreferrer"
        className={cn(
          buttonVariants({ size: "lg" }),
          "rounded-full",
          variant === "primary"
            ? "bg-[#0E6B54] text-white hover:bg-[#0A4F3F]"
            : "bg-white text-[#0A4F3F] hover:bg-white/80"
        )}
      >
        <Download className="mr-1.5 h-4 w-4" />
        App Store
      </a>
      <a
        href={PLAY_STORE_URL}
        target="_blank"
        rel="noreferrer"
        className={cn(
          buttonVariants({ size: "lg", variant: "outline" }),
          "rounded-full border-[#0E6B54]/25 text-[#0A4F3F] hover:bg-white/60"
        )}
      >
        <Download className="mr-1.5 h-4 w-4" />
        Play Store
      </a>
    </div>
  );
}