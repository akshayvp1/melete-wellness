import { MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { buildWhatsappLink } from "@/content/internship";
import { cn } from "@/lib/utils";

/** Brand-coloured link button that opens a pre-filled WhatsApp enquiry. */
export function WhatsappButton({ programme, label }: { programme: string; label: string }) {
  return (
    <a
      href={buildWhatsappLink(programme)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        buttonVariants({ size: "lg" }),
        "h-11 rounded-full bg-brand px-6 text-white hover:bg-brand-dark"
      )}
    >
      <MessageCircle className="mr-1.5 size-4" aria-hidden />
      {label}
    </a>
  );
}
