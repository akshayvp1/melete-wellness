import { Phone, Video } from "lucide-react";
import { formatRupees } from "@/lib/format";
import type { Counsellor } from "../types";

/** Audio / video consultation fee chips (consultation fee only). */
export function FeeBadges({ fees }: { fees: Counsellor["fees"] }) {
  if (fees.audio === null && fees.video === null) return null;

  return (
    <div className="flex flex-wrap gap-2 text-xs">
      {fees.audio !== null && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 font-medium text-brand">
          <Phone className="size-3" aria-hidden /> Audio {formatRupees(fees.audio)}
        </span>
      )}
      {fees.video !== null && (
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 font-medium text-brand">
          <Video className="size-3" aria-hidden /> Video {formatRupees(fees.video)}
        </span>
      )}
    </div>
  );
}
