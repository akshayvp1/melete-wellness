import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaginationProps {
  page: number;
  pageCount: number;
  /** Builds the link for a page number, keeping the other URL params. */
  hrefFor: (page: number) => string;
}

/** Returns e.g. [1, "…", 4, 5, 6, "…", 12] */
function pageList(page: number, count: number): (number | "…")[] {
  const pages = new Set([1, count, page - 1, page, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= count).sort((a, b) => a - b);
  return sorted.flatMap((p, i) => (i > 0 && p - sorted[i - 1]! > 1 ? ["…" as const, p] : [p]));
}

const item =
  "grid h-10 min-w-10 place-items-center rounded-full px-3 text-sm font-medium transition";

/** Link-based pagination: works without JavaScript and is crawlable. */
export function Pagination({ page, pageCount, hrefFor }: PaginationProps) {
  if (pageCount <= 1) return null;

  return (
    <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-1.5">
      {page > 1 && (
        <Link href={hrefFor(page - 1)} className={cn(item, "text-ink/70 hover:bg-white")} aria-label="Previous page">
          <ChevronLeft className="size-4" />
        </Link>
      )}

      {pageList(page, pageCount).map((p, i) =>
        p === "…" ? (
          <span key={`gap-${i}`} className="px-1 text-ink/40">…</span>
        ) : (
          <Link
            key={p}
            href={hrefFor(p)}
            aria-current={p === page ? "page" : undefined}
            className={cn(
              item,
              p === page ? "bg-brand text-white shadow-sm" : "text-ink/70 hover:bg-white"
            )}
          >
            {p}
          </Link>
        )
      )}

      {page < pageCount && (
        <Link href={hrefFor(page + 1)} className={cn(item, "text-ink/70 hover:bg-white")} aria-label="Next page">
          <ChevronRight className="size-4" />
        </Link>
      )}
    </nav>
  );
}
