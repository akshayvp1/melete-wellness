import { Award } from "lucide-react";
import { CERTIFICATE } from "@/content/internship";

/** Dark brand banner describing the completion certificate. */
export function CertificateCallout() {
  return (
    <div className="flex flex-col items-start gap-4 rounded-3xl bg-brand p-6 shadow-sm sm:flex-row sm:items-center sm:p-8">
      <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white/15">
        <Award className="size-6 text-white" aria-hidden />
      </span>
      <div>
        <h3 className="text-lg font-semibold text-white">{CERTIFICATE.title}</h3>
        <p className="mt-1 text-sm text-white/75">{CERTIFICATE.description}</p>
      </div>
    </div>
  );
}
