import { Smartphone } from "lucide-react";
import { StoreButtons } from "@/components/shared/store-buttons";

/** Booking happens only in the mobile app. */
export function BookInApp({ name }: { name: string }) {
  return (
    <section className="rounded-3xl bg-brand p-6 text-white shadow-sm sm:p-8">
      <div className="flex items-start gap-3">
        <Smartphone className="mt-0.5 size-6 shrink-0" aria-hidden />
        <div>
          <h2 className="text-lg font-semibold">Book a session with {name}</h2>
          <p className="mt-1 text-sm text-white/80">
            Sessions are booked in the Melete app. Download it, find {name} and choose an
            audio or video consultation.
          </p>
        </div>
      </div>
      <div className="mt-5">
        <StoreButtons variant="ghost" />
      </div>
    </section>
  );
}
