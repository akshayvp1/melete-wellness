import { ArrowRight, Sparkles } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** Highlight card promoting the free 24/7 AI companion (sand accent). */
export function AiSupportCard() {
  return (
    <div className="rounded-2xl bg-white/70 p-6 shadow-sm ring-1 ring-[#E7A96B]/30 backdrop-blur-sm sm:p-8">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#E7A96B]/20 text-[#E7A96B]">
          <Sparkles size={18} aria-hidden />
        </span>
        <span className="text-xs font-semibold uppercase tracking-wide text-[#E7A96B]">
          AI-Powered
        </span>
      </div>
      <h3 className="mt-4 text-xl font-semibold leading-snug text-ink">
        Get Instant Calm with Free Quick AI Support
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/70">
        Experience immediate emotional support through our advanced AI companion, available 24/7.
      </p>
      <button
        type="button"
        className={cn(
          buttonVariants({ size: "lg" }),
          "mt-6 rounded-full bg-brand px-5 text-white hover:bg-brand-dark"
        )}
      >
        Talk to AI now
        <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}
