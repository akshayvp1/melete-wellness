import { FaWhatsapp } from "react-icons/fa";
import { cn } from "@/lib/utils";

import { whatsappUrl } from "@/config/site";
const DEFAULT_MESSAGE = "Hello, I would like to know more about your services.";
const WHATSAPP_URL = whatsappUrl(DEFAULT_MESSAGE);

export interface WhatsAppButtonProps {
  className?: string;
}

/** Floating "chat on WhatsApp" link, fixed to the bottom-right corner. */
export default function WhatsAppButton({ className }: WhatsAppButtonProps) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      title="Chat with us on WhatsApp"
      aria-label="Contact us via WhatsApp"
      className={cn(
        "fixed bottom-6 right-6 z-50 grid h-12 w-12 place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-300 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2",
        className
      )}
    >
      <FaWhatsapp className="h-7 w-7" aria-hidden />
    </a>
  );
}
