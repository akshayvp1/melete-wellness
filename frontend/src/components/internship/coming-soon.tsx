import { Construction } from "lucide-react";
import { Section } from "@/components/shared/section";
import { WhatsappButton } from "./whatsapp-button";

/** Placeholder panel for tracks whose curriculum is still being built. */
export function ComingSoon({ label }: { label: string }) {
  return (
    <Section className="pt-0 sm:pt-0" containerClassName="max-w-4xl">
      <div className="flex flex-col items-center gap-5 rounded-3xl bg-white px-6 py-16 text-center shadow-sm ring-1 ring-black/5 sm:py-20">
        <span className="flex size-14 items-center justify-center rounded-full bg-brand-soft">
          <Construction className="size-7 text-brand" aria-hidden />
        </span>
        <span className="rounded-full bg-brand-mist px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-dark ring-1 ring-brand/10">
          Coming soon
        </span>
        <h3 className="text-xl font-bold text-ink">{label} Programme is on the way</h3>
        <p className="max-w-md text-ink/70">
          We&apos;re currently building the curriculum for {label}. Check back soon, or reach out
          and we&apos;ll let you know as soon as it&apos;s ready.
        </p>
        <div className="mt-1">
          <WhatsappButton programme={`${label} Internship Programme (upcoming)`} label="Notify Me" />
        </div>
      </div>
    </Section>
  );
}
