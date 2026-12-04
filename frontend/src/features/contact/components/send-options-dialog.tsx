"use client";

import { Mail, MessageCircle, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SUPPORT_EMAIL, WHATSAPP_NUMBER } from "../constants";
import { useEscapeKey } from "../hooks/use-escape-key";
import { buildMailtoUrl, buildWhatsAppUrl } from "../lib/contact-links";
import type { ContactFormValues } from "../types";

interface SendOptionsDialogProps {
  values: ContactFormValues;
  onClose: () => void;
}

/** Modal letting the user deliver the validated message via WhatsApp or email. */
export function SendOptionsDialog({ values, onClose }: SendOptionsDialogProps) {
  useEscapeKey(true, onClose);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/50 px-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-send-title"
        aria-describedby="contact-send-description"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="contact-send-title"
              className="font-[var(--font-display,serif)] text-xl font-bold text-ink"
            >
              Choose how to send
            </h2>
            <p id="contact-send-description" className="mt-1 text-sm text-ink/70">
              Your message is ready. Select WhatsApp or email.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close send options"
            autoFocus
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink/60 transition-colors hover:bg-gray-100 hover:text-brand-dark focus:outline-none focus:ring-2 focus:ring-brand"
          >
            <X size={20} />
          </button>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href={buildWhatsAppUrl(values)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className={cn(buttonVariants(), "h-11 rounded-full bg-brand text-white hover:bg-brand-dark")}
          >
            <MessageCircle size={18} />
            WhatsApp
          </a>
          <a
            href={buildMailtoUrl(values)}
            onClick={onClose}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-11 rounded-full border-brand/25 text-brand-dark"
            )}
          >
            <Mail size={18} />
            Email
          </a>
        </div>

        <p className="mt-4 text-center text-xs text-ink/55">
          WhatsApp: {WHATSAPP_NUMBER} · Email: {SUPPORT_EMAIL}
        </p>
      </div>
    </div>
  );
}
