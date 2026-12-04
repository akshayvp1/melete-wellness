import { GraduationCap } from "lucide-react";
import type { Counsellor } from "../../types";
import { ProfileCard } from "./profile-card";

export function ProfileAbout({ counsellor: c }: { counsellor: Counsellor }) {
  const about = c.bio || c.shortBio;
  if (!about && !c.qualification) return null;

  return (
    <ProfileCard title="About">
      {c.qualification && (
        <p className="flex items-start gap-2 text-sm font-medium text-ink">
          <GraduationCap className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
          {c.qualification}
        </p>
      )}
      {about && (
        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink/80">{about}</p>
      )}
    </ProfileCard>
  );
}
