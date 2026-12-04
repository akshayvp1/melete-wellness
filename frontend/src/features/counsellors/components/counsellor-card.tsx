import Link from "next/link";
import { Briefcase, Languages } from "lucide-react";
import { ROUTES } from "@/config/site";
import type { Counsellor } from "../types";
import { CounsellorAvatar } from "./counsellor-avatar";
import { FeeBadges } from "./fee-badges";
import { Rating } from "./rating";

/** Summary card linking to the counsellor's public profile. */
export function CounsellorCard({ counsellor: c }: { counsellor: Counsellor }) {
  const role = c.categories.map((x) => x.name).join(", ") || "Psychologist";

  return (
    <Link
      href={ROUTES.counsellor(c.id)}
      className="group flex h-full flex-col gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
    >
      <div className="flex items-start gap-4">
        <CounsellorAvatar name={c.name} photo={c.photo} size={64} isOnline={c.isOnline} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-base font-semibold capitalize text-ink group-hover:text-brand">
            {c.name.toLowerCase()}
          </h3>
          <p className="truncate text-xs text-ink/65">{role}</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink/65">
            <Rating rating={c.rating} />
            {c.experience && (
              <span className="inline-flex items-center gap-1">
                <Briefcase className="size-3.5" aria-hidden /> {c.experience}
              </span>
            )}
          </div>
        </div>
      </div>

      {c.shortBio && <p className="line-clamp-2 text-sm text-ink/75">{c.shortBio}</p>}

      {c.languages.length > 0 && (
        <p className="flex items-center gap-1.5 text-xs text-ink/65">
          <Languages className="size-3.5 shrink-0" aria-hidden />
          <span className="truncate">{c.languages.map((l) => l.name).join(" · ")}</span>
        </p>
      )}

      <div className="mt-auto">
        <FeeBadges fees={c.fees} />
      </div>
    </Link>
  );
}
