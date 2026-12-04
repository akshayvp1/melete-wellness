"use client";

import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useContactForm } from "../hooks/use-contact-form";
import { SendOptionsDialog } from "./send-options-dialog";
import { TextAreaField } from "./textarea-field";
import { TextField } from "./text-field";

/** Contact form card. Valid submissions open WhatsApp / email send options. */
export function ContactForm() {
  const { values, errors, showOptions, updateField, handleSubmit, closeOptions } =
    useContactForm();

  return (
    <>
      <Card className="mx-auto mt-10 max-w-2xl border-white/60 bg-white/80 shadow-lg backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-[var(--font-display,serif)] text-brand-dark">
            Send a message
          </CardTitle>
          <CardDescription>
            Fill in the details below. Your message will open in WhatsApp or
            your email app.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form noValidate onSubmit={handleSubmit} className="space-y-5">
            <TextField
              id="contact-email"
              name="email"
              type="email"
              label="Email"
              autoComplete="email"
              placeholder="you@example.com"
              value={values.email}
              error={errors.email}
              onValueChange={(value) => updateField("email", value)}
            />
            <TextField
              id="contact-subject"
              name="subject"
              type="text"
              label="Subject"
              placeholder="How can we help?"
              value={values.subject}
              error={errors.subject}
              onValueChange={(value) => updateField("subject", value)}
            />
            <TextAreaField
              id="contact-message"
              name="message"
              label="Message"
              rows={5}
              placeholder="Write your message here..."
              value={values.message}
              error={errors.message}
              onValueChange={(value) => updateField("message", value)}
            />

            <Button
              type="submit"
              className="h-11 w-full rounded-full bg-brand text-white hover:bg-brand-dark sm:w-auto"
            >
              <Send size={16} />
              Send Message
            </Button>
          </form>
        </CardContent>
      </Card>

      {showOptions && <SendOptionsDialog values={values} onClose={closeOptions} />}
    </>
  );
}
