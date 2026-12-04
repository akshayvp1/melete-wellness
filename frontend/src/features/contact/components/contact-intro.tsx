import { Eyebrow } from "@/components/shared/eyebrow";

/** Heading block above the contact form. */
export function ContactIntro() {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Eyebrow>Get in Touch</Eyebrow>
      <h1 className="mt-6 font-[var(--font-display,serif)] text-3xl font-bold tracking-tight text-ink sm:text-5xl">
        Contact <span className="text-brand-dark">Us</span>
      </h1>
      <p className="mt-4 text-sm text-ink/70 sm:text-base">
        Have a question or need support? Send us a message and choose how you
        would like it delivered.
      </p>
    </div>
  );
}
