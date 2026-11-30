"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Mail, MessageCircle, Send, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Eyebrow } from "@/components/shared/eyebrow";
import { cn } from "@/lib/utils";

const WHATSAPP_NUMBER = "918943175522";
const SUPPORT_EMAIL = "support@melete.in";

type FormValues = {
  email: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY_FORM: FormValues = { email: "", subject: "", message: "" };

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Subject is required.";
  }

  if (!values.message.trim()) {
    errors.message = "Message is required.";
  }

  return errors;
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [showOptions, setShowOptions] = useState(false);

  useEffect(() => {
    if (!showOptions) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setShowOptions(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showOptions]);

  const updateField = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length === 0) {
      setShowOptions(true);
    }
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Email: ${values.email.trim()}\nSubject: ${values.subject.trim()}\n\n${values.message.trim()}`
  )}`;
  const emailUrl = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
    values.subject.trim()
  )}&body=${encodeURIComponent(
    `Email: ${values.email.trim()}\n\n${values.message.trim()}`
  )}`;

  const inputClassName = (error?: string) =>
    cn(
      "mt-2 w-full rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-[#12241F] transition-all duration-200 placeholder:text-gray-400 focus:border-transparent focus:outline-none focus:ring-1 focus:ring-[#0E6B54]",
      error && "border-red-400 focus:ring-red-400"
    );

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6 sm:pb-24 sm:pt-36">
      <div className="mx-auto max-w-2xl text-center">
        <Eyebrow>Get in Touch</Eyebrow>
        <h1 className="mt-6 font-[var(--font-display,serif)] text-3xl font-bold tracking-tight text-[#12241F] sm:text-5xl">
          Contact <span className="text-[#0A4F3F]">Us</span>
        </h1>
        <p className="mt-4 text-sm text-[#12241F]/70 sm:text-base">
          Have a question or need support? Send us a message and choose how you
          would like it delivered.
        </p>
      </div>

      <Card className="mx-auto mt-10 max-w-2xl border-white/60 bg-white/80 shadow-lg backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-[var(--font-display,serif)] text-[#0A4F3F]">
            Send a message
          </CardTitle>
          <CardDescription>
            Fill in the details below. Your message will open in WhatsApp or
            your email app.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form noValidate onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="contact-email"
                className="block text-sm font-medium text-[#12241F]"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={(event) => updateField("email", event.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "contact-email-error" : undefined
                }
                className={inputClassName(errors.email)}
              />
              {errors.email && (
                <p
                  id="contact-email-error"
                  className="mt-1 text-xs text-red-500"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-sm font-medium text-[#12241F]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="How can we help?"
                value={values.subject}
                onChange={(event) => updateField("subject", event.target.value)}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={
                  errors.subject ? "contact-subject-error" : undefined
                }
                className={inputClassName(errors.subject)}
              />
              {errors.subject && (
                <p
                  id="contact-subject-error"
                  className="mt-1 text-xs text-red-500"
                >
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-[#12241F]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                value={values.message}
                onChange={(event) => updateField("message", event.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? "contact-message-error" : undefined
                }
                className={cn(inputClassName(errors.message), "resize-y")}
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  className="mt-1 text-xs text-red-500"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              className="h-11 w-full rounded-full bg-[#0E6B54] text-white hover:bg-[#0A4F3F] sm:w-auto"
            >
              <Send size={16} />
              Send Message
            </Button>
          </form>
        </CardContent>
      </Card>

      {showOptions && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#12241F]/50 px-4 backdrop-blur-sm">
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
                  className="font-[var(--font-display,serif)] text-xl font-bold text-[#12241F]"
                >
                  Choose how to send
                </h2>
                <p
                  id="contact-send-description"
                  className="mt-1 text-sm text-[#12241F]/70"
                >
                  Your message is ready. Select WhatsApp or email.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowOptions(false)}
                aria-label="Close send options"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[#12241F]/60 transition-colors hover:bg-gray-100 hover:text-[#0A4F3F] focus:outline-none focus:ring-2 focus:ring-[#0E6B54]"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowOptions(false)}
                className={cn(
                  buttonVariants(),
                  "h-11 rounded-full bg-[#0E6B54] text-white hover:bg-[#0A4F3F]"
                )}
              >
                <MessageCircle size={18} />
                WhatsApp
              </a>
              <a
                href={emailUrl}
                onClick={() => setShowOptions(false)}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "h-11 rounded-full border-[#0E6B54]/25 text-[#0A4F3F]"
                )}
              >
                <Mail size={18} />
                Email
              </a>
            </div>

            <p className="mt-4 text-center text-xs text-[#12241F]/55">
              WhatsApp: {WHATSAPP_NUMBER} · Email: {SUPPORT_EMAIL}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
