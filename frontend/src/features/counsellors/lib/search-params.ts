import { ROUTES } from "@/config/site";
import type { CounsellorSearchParams } from "../types";

/** Raw Next.js searchParams for a page. */
export type RawSearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

function positiveInt(value: string): number | undefined {
  return /^\d+$/.test(value) && Number(value) > 0 ? Number(value) : undefined;
}

/** URL (?q=&category=&language=&expertise=&online=1&page=) → typed filters. */
export function parseCounsellorParams(raw: RawSearchParams): CounsellorSearchParams {
  return {
    q: first(raw.q).slice(0, 80) || undefined,
    category: positiveInt(first(raw.category)),
    language: positiveInt(first(raw.language)),
    expertise: positiveInt(first(raw.expertise)),
    online: first(raw.online) === "1" || undefined,
    page: positiveInt(first(raw.page)) ?? 1,
  };
}

/** Typed filters → list URL. Omits empty values and page 1. */
export function counsellorsHref(params: Partial<CounsellorSearchParams>): string {
  const query = new URLSearchParams();
  if (params.q) query.set("q", params.q);
  if (params.category) query.set("category", String(params.category));
  if (params.language) query.set("language", String(params.language));
  if (params.expertise) query.set("expertise", String(params.expertise));
  if (params.online) query.set("online", "1");
  if (params.page && params.page > 1) query.set("page", String(params.page));
  const qs = query.toString();
  return qs ? `${ROUTES.counsellors}?${qs}` : ROUTES.counsellors;
}

export function hasActiveFilters(params: CounsellorSearchParams): boolean {
  return Boolean(
    params.q || params.category || params.language || params.expertise || params.online
  );
}
