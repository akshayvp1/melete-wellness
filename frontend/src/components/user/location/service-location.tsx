import { MapPin } from "lucide-react";

/**
 * ServiceLocations
 * ------------------------------------------------------------------
 * Shows where consultations are available: a few highlighted
 * international/popular locations, plus a complete list of Indian
 * states & union territories as a compact pill "cloud".
 *
 * Pure presentational component — no client-side interactivity, so
 * no "use client" needed. Safe to drop into a Server or Client page.
 * ------------------------------------------------------------------
 */

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

const INDIAN_UNION_TERRITORIES = [
  "Andaman & Nicobar Islands",
  "Chandigarh",
  "Dadra & Nagar Haveli and Daman & Diu",
  "Delhi (NCT)",
  "Jammu & Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

export function ServiceLocations() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-10 text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Meet our team
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
         Find Psychologists Who Speak Your Language
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-sm text-muted-foreground">
          You can talk to someone who speaks your language and understands your
          culture.
        </p>
      </div>

      {/* Highlighted / popular locations our psychologists come from */}
      <div className="mb-10 flex flex-wrap items-center justify-center gap-3">
        {["All over India", "Dubai, UAE", "Doha, Qatar"].map((place) => (
          <span
            key={place}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm"
          >
            <MapPin className="size-4" />
            {place}
          </span>
        ))}
      </div>

      {/* Full list — states & UTs our psychologists are based in */}
      <div className="rounded-2xl border border-border/60 bg-card/50 p-6">
        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Our psychologists are based across
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {[...INDIAN_STATES, ...INDIAN_UNION_TERRITORIES].map((place) => (
            <span
              key={place}
              className="rounded-full bg-secondary px-3 py-1 text-[11px] font-medium text-secondary-foreground"
            >
              {place}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
