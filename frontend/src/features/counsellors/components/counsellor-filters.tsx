"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Search } from "lucide-react";
import { SelectField } from "@/components/shared/select-field";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { counsellorsHref, hasActiveFilters } from "../lib/search-params";
import type { CounsellorFilterOptions, CounsellorSearchParams } from "../types";

interface CounsellorFiltersProps {
  options: CounsellorFilterOptions | null;
  params: CounsellorSearchParams;
}

/** Filter bar. Updates the URL; the server page re-renders the results. */
export function CounsellorFilters({ options, params }: CounsellorFiltersProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [query, setQuery] = useState(params.q ?? "");
  const debouncedQuery = useDebouncedValue(query.trim());

  const apply = (next: Partial<CounsellorSearchParams>) =>
    startTransition(() => {
      router.replace(counsellorsHref({ ...params, ...next, page: 1 }), { scroll: false });
    });

  useEffect(() => {
    if (debouncedQuery !== (params.q ?? "")) apply({ q: debouncedQuery || undefined });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only react to typing
  }, [debouncedQuery]);

  return (
    <div className="flex flex-col gap-3 rounded-3xl bg-white/80 p-3 shadow-sm ring-1 ring-black/5 backdrop-blur sm:flex-row sm:flex-wrap sm:items-center sm:p-4">
      <label className="relative flex-1 sm:min-w-[220px]">
        <span className="sr-only">Search by name</span>
        <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink/40" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name"
          className="h-11 w-full rounded-full border border-black/10 bg-white pl-10 pr-4 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand"
        />
      </label>

      {options && (
        <>
          <SelectField label="Category" placeholder="All categories" value={params.category}
            options={options.categories} onChange={(category) => apply({ category })} />
          <SelectField label="Language" placeholder="Any language" value={params.language}
            options={options.languages} onChange={(language) => apply({ language })} />
          <SelectField label="Expertise" placeholder="Any expertise" value={params.expertise}
            options={options.expertise} onChange={(expertise) => apply({ expertise })} />
        </>
      )}

      <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border border-black/10 bg-white px-4 text-sm text-ink">
        <input
          type="checkbox"
          checked={Boolean(params.online)}
          onChange={(e) => apply({ online: e.target.checked || undefined })}
          className="size-4 accent-brand"
        />
        Online now
      </label>

      {hasActiveFilters(params) && (
        <button
          type="button"
          onClick={() => {
            setQuery("");
            startTransition(() => router.replace(counsellorsHref({}), { scroll: false }));
          }}
          className="h-11 px-2 text-sm font-medium text-brand hover:underline"
        >
          Clear all
        </button>
      )}

      {pending && <Loader2 className="size-5 animate-spin text-brand" aria-label="Updating results" />}
    </div>
  );
}
