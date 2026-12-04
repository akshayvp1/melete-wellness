import type { MetadataRoute } from "next";
import { ROUTES, SITE } from "@/config/site";
import { LEGAL_PATHS } from "@/content/legal/paths";
import { getContainer } from "@/server/container";

/** Rebuild the sitemap (and its counsellor list) at most once an hour. */
export const revalidate = 3600;

type Entry = MetadataRoute.Sitemap[number];
type ChangeFrequency = Entry["changeFrequency"];

/** Safety cap so a bad `pageCount` can never make the sitemap loop for long. */
const MAX_COUNSELLOR_PAGES = 100;

const STATIC_PAGES: { path: string; changeFrequency: ChangeFrequency; priority: number }[] = [
  { path: ROUTES.home, changeFrequency: "daily", priority: 1 },
  { path: ROUTES.about, changeFrequency: "weekly", priority: 0.9 },
  { path: ROUTES.services, changeFrequency: "weekly", priority: 0.9 },
  { path: ROUTES.counsellors, changeFrequency: "daily", priority: 0.9 },
  { path: ROUTES.contact, changeFrequency: "monthly", priority: 0.7 },
  { path: ROUTES.internship, changeFrequency: "monthly", priority: 0.7 },
  { path: ROUTES.adultSupport, changeFrequency: "monthly", priority: 0.8 },
  { path: ROUTES.childSupport, changeFrequency: "monthly", priority: 0.8 },
  { path: ROUTES.pregnancySupport, changeFrequency: "monthly", priority: 0.8 },
  { path: ROUTES.parentSupport, changeFrequency: "monthly", priority: 0.8 },
  { path: ROUTES.oldageSupport, changeFrequency: "monthly", priority: 0.8 },
  { path: LEGAL_PATHS.privacy, changeFrequency: "yearly", priority: 0.3 },
  { path: LEGAL_PATHS.terms, changeFrequency: "yearly", priority: 0.3 },
  { path: LEGAL_PATHS.expertPrivacy, changeFrequency: "yearly", priority: 0.2 },
  { path: LEGAL_PATHS.expertTerms, changeFrequency: "yearly", priority: 0.2 },
];

const absolute = (path: string) => (path === "/" ? SITE.url : `${SITE.url}${path}`);

/** Every listed counsellor's profile URL. Returns [] if the API is unavailable. */
async function counsellorEntries(lastModified: Date): Promise<MetadataRoute.Sitemap> {
  try {
    const { counsellorService } = getContainer();
    const first = await counsellorService.search({ page: 1 });
    const pageCount = Math.min(first.pageCount, MAX_COUNSELLOR_PAGES);
    const rest = await Promise.all(
      Array.from({ length: pageCount - 1 }, (_, i) => counsellorService.search({ page: i + 2 }))
    );
    const ids = new Set([first, ...rest].flatMap((page) => page.items.map((c) => c.id)));
    return [...ids].map((id) => ({
      url: absolute(ROUTES.counsellor(id)),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.6,
    }));
  } catch (error) {
    console.error("[sitemap] Could not load counsellors:", error);
    return [];
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const pages: MetadataRoute.Sitemap = STATIC_PAGES.map((page) => ({
    url: absolute(page.path),
    lastModified,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));
  return [...pages, ...(await counsellorEntries(lastModified))];
}
