import { CLINICAL_PROGRAMME_NAME, JOIN_CTA } from "@/content/internship";
import { WhatsappButton } from "./whatsapp-button";

/** Closing call to action for the Clinical Psychology programme. */
export function JoinCta() {
  return (
    <div className="flex flex-col items-center gap-4 rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-black/5 sm:p-10">
      <h3 className="text-2xl font-bold tracking-tight text-ink">{JOIN_CTA.title}</h3>
      <p className="max-w-md text-ink/70">{JOIN_CTA.description}</p>
      <div className="mt-2">
        <WhatsappButton programme={CLINICAL_PROGRAMME_NAME} label={JOIN_CTA.label} />
      </div>
    </div>
  );
}
