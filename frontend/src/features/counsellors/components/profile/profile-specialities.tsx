import { Languages } from "lucide-react";
import type { Counsellor } from "../../types";
import { ProfileCard } from "./profile-card";

export function ProfileSpecialities({ counsellor: c }: { counsellor: Counsellor }) {
  if (c.expertise.length === 0 && c.languages.length === 0) return null;

  return (
    <ProfileCard>
      {c.expertise.length > 0 && (
        <>
          <h2 className="mb-3 text-lg font-semibold text-ink">Expertise</h2>
          <ul className="flex flex-wrap gap-2">
            {c.expertise.map((e) => (
              <li key={e.id} className="rounded-full bg-brand-soft px-3 py-1 text-sm font-medium text-brand">
                {e.name}
              </li>
            ))}
          </ul>
        </>
      )}
      {c.languages.length > 0 && (
        <>
          <h2 className={`mb-3 text-lg font-semibold text-ink ${c.expertise.length ? "mt-6" : ""}`}>
            Languages
          </h2>
          <p className="flex items-center gap-2 text-sm text-ink/80">
            <Languages className="size-4 text-brand" aria-hidden />
            {c.languages.map((l) => l.name).join(", ")}
          </p>
        </>
      )}
    </ProfileCard>
  );
}
