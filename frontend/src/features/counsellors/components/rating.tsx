import { Star } from "lucide-react";
import type { Counsellor } from "../types";

export function Rating({ rating }: { rating: Counsellor["rating"] }) {
  if (!rating) return null;
  return (
    <span className="inline-flex items-center gap-1">
      <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden />
      <span className="font-medium text-ink">{rating.average.toFixed(1)}</span>
      <span>({rating.count})</span>
    </span>
  );
}
