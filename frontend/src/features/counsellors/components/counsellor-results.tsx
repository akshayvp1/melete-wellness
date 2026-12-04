import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";
import { Pagination } from "@/components/shared/pagination";
import { ROUTES } from "@/config/site";
import { tryService } from "@/server/container";
import { counsellorsHref, hasActiveFilters } from "../lib/search-params";
import type { CounsellorSearchParams } from "../types";
import { CounsellorGrid } from "./counsellor-grid";

/** Server-rendered results for the current filters. */
export async function CounsellorResults({ params }: { params: CounsellorSearchParams }) {
  const result = await tryService((c) => c.counsellorService.search(params));

  if (!result) {
    return (
      <EmptyState
        title="Couldn't load psychologists right now."
        description="Please try again in a moment."
      />
    );
  }

  if (result.items.length === 0) {
    return (
      <EmptyState
        title="No psychologists match these filters."
        action={
          hasActiveFilters(params) && (
            <Link href={ROUTES.counsellors} className="text-sm font-medium text-brand hover:underline">
              Clear filters
            </Link>
          )
        }
      />
    );
  }

  return (
    <>
      <p className="mb-4 text-sm text-ink/60">
        {result.total} {result.total === 1 ? "psychologist" : "psychologists"} found
      </p>
      <CounsellorGrid counsellors={result.items} />
      <Pagination
        page={result.page}
        pageCount={result.pageCount}
        hrefFor={(page) => counsellorsHref({ ...params, page })}
      />
    </>
  );
}
