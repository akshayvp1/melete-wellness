import { SUPPORT_EMAIL, whatsappUrl } from "@/config/site";
import type { ContactFormValues } from "../types";

/** wa.me link that pre-fills the message for our support number. */
export function buildWhatsAppUrl({ email, subject, message }: ContactFormValues): string {
  const text = `Email: ${email.trim()}\nSubject: ${subject.trim()}\n\n${message.trim()}`;
  return whatsappUrl(text);
}

/** mailto link addressed to support with subject and body pre-filled. */
export function buildMailtoUrl({ email, subject, message }: ContactFormValues): string {
  const body = `Email: ${email.trim()}\n\n${message.trim()}`;
  return `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
    subject.trim()
  )}&body=${encodeURIComponent(body)}`;
}
