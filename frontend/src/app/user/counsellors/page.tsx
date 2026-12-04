import { ROUTES } from "@/config/site";
import type { Metadata } from "next";
import { Suspense } from "react";
import { Container } from "@/components/shared/container";
import { PageHeader } from "@/components/shared/page-header";
import { CounsellorFilters } from "@/features/counsellors/components/counsellor-filters";
import { CounsellorGridSkeleton } from "@/features/counsellors/components/counsellor-grid";
import { CounsellorResults } from "@/features/counsellors/components/counsellor-results";
import { parseCounsellorParams, type RawSearchParams } from "@/features/counsellors/lib/search-params";
import { tryService } from "@/server/container";

export const metadata: Metadata = {
  title: "Find a Psychologist",
  description:
    "Browse Melete's licensed psychologists and counsellors. Filter by language, expertise and availability, and book an audio or video session in the Melete app.",
  alternates: { canonical: ROUTES.counsellors },
  openGraph: {
    title: "Find a Psychologist | Melete Wellness",
    description: "Licensed psychologists who speak your language. Book in the Melete app.",
    url: ROUTES.counsellors,
  },
};

export default async function CounsellorsPage({
  searchParams,
}: {
  searchParams: Promise<RawSearchParams>;
}) {
  const params = parseCounsellorParams(await searchParams);
  const options = await tryService((c) => c.counsellorService.filterOptions());

  return (
    <div className="min-h-screen">
      <PageHeader
        eyebrow="Our Experts"
        title="All Psychologists"
        description="Talk to someone who speaks your language and understands your culture. Book an audio or video session in the Melete app."
      />
      <Container className="pb-20">
        <CounsellorFilters key={JSON.stringify(params)} options={options} params={params} />
        <div className="mt-8">
          <Suspense key={JSON.stringify(params)} fallback={<CounsellorGridSkeleton />}>
            <CounsellorResults params={params} />
          </Suspense>
        </div>
      </Container>
    </div>
  );
}
