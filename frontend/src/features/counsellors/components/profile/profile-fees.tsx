import { Phone, Video } from "lucide-react";
import { formatRupees } from "@/lib/format";
import type { Counsellor } from "../../types";
import { ProfileCard } from "./profile-card";

function FeeTile({ icon, label, amount }: { icon: React.ReactNode; label: string; amount: number }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-brand-mist p-4 ring-1 ring-brand/10">
      <span className="grid size-11 place-items-center rounded-full bg-white text-brand">{icon}</span>
      <div>
        <p className="text-sm text-ink/65">{label}</p>
        <p className="text-xl font-bold text-ink">{formatRupees(amount)}</p>
      </div>
    </div>
  );
}

export function ProfileFees({ fees }: { fees: Counsellor["fees"] }) {
  if (fees.audio === null && fees.video === null) return null;

  return (
    <ProfileCard title="Consultation fee">
      <div className="grid gap-3 sm:grid-cols-2">
        {fees.audio !== null && (
          <FeeTile icon={<Phone className="size-5" />} label="Audio call" amount={fees.audio} />
        )}
        {fees.video !== null && (
          <FeeTile icon={<Video className="size-5" />} label="Video call" amount={fees.video} />
        )}
      </div>
    </ProfileCard>
  );
}
