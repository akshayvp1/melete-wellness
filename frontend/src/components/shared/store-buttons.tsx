import { Download } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/config/site";

/** App Store + Play Store link buttons. `ghost` is for dark backgrounds. */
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
            ? "bg-brand text-white hover:bg-brand-dark"
            : "bg-white text-brand-dark hover:bg-white/80"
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
          "rounded-full border-brand/25 text-brand-dark hover:bg-white/60"
        )}
      >
        <Download className="mr-1.5 h-4 w-4" />
        Play Store
      </a>
    </div>
  );
}