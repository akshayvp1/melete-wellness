import { Briefcase, Users } from "lucide-react";
import type { Counsellor } from "../../types";
import { CounsellorAvatar } from "../counsellor-avatar";
import { Rating } from "../rating";
import { ProfileCard } from "./profile-card";

export function ProfileHeader({ counsellor: c }: { counsellor: Counsellor }) {
  const role = c.categories.map((x) => x.name).join(", ");

  return (
    <ProfileCard>
      <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:items-start sm:text-left">
        <CounsellorAvatar name={c.name} photo={c.photo} size={128} isOnline={c.isOnline} priority />
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-bold capitalize tracking-tight text-ink sm:text-3xl">
            {c.name.toLowerCase()}
          </h1>
          {role && <p className="mt-1 text-ink/70">{role}</p>}
          {c.isOnline && (
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
              <span className="size-2 rounded-full bg-green-500" /> Online now
            </span>
          )}
          <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-ink/70 sm:justify-start">
            <Rating rating={c.rating} />
            {c.experience && (
              <span className="inline-flex items-center gap-1.5">
                <Briefcase className="size-4" aria-hidden /> {c.experience} experience
              </span>
            )}
            {c.patientsCount && (
              <span className="inline-flex items-center gap-1.5">
                <Users className="size-4" aria-hidden /> {c.patientsCount}+ clients
              </span>
            )}
          </div>
        </div>
      </div>

      {c.message && (
        <blockquote className="mt-6 rounded-2xl bg-brand-mist px-5 py-4 text-sm italic leading-relaxed text-ink/80">
          &ldquo;{c.message}&rdquo;
        </blockquote>
      )}
    </ProfileCard>
  );
}
