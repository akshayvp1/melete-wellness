import type { Counsellor } from "../types";
import { CounsellorCard } from "./counsellor-card";

export function CounsellorGrid({ counsellors }: { counsellors: Counsellor[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {counsellors.map((c) => (
        <li key={c.id}>
          <CounsellorCard counsellor={c} />
        </li>
      ))}
    </ul>
  );
}

export function CounsellorGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-busy="true" aria-label="Loading">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="h-56 animate-pulse rounded-2xl bg-white/80 ring-1 ring-black/5" />
      ))}
    </div>
  );
}
