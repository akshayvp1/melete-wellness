import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { CounsellorProfile } from "@/features/counsellors/components/profile/counsellor-profile";
import { APP_STORE_ID, ROUTES, appCounsellorLink } from "@/config/site";
import { getContainer } from "@/server/container";

type Props = { params: Promise<{ id: string }> };

/** Shared by generateMetadata and the page, so the API is called once. */
const loadCounsellor = cache(async (rawId: string) => {
  if (!/^\d+$/.test(rawId)) return null;
  return getContainer().counsellorService.getById(Number(rawId));
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await loadCounsellor((await params).id).catch(() => null);
  if (!c) return { title: "Psychologist not found", robots: { index: false } };

  const role = c.categories.map((x) => x.name).join(", ") || "Psychologist";
  const description = `${role} on Melete. ${c.shortBio ?? ""}`.slice(0, 160);
  const url = ROUTES.counsellor(c.id);

  return {
    title: `${c.name} – ${role}`,
    description,
    alternates: { canonical: url },
    // Safari on iPhone shows a banner: "Open" if the Melete app is installed, "Get" if not.
    itunes: { appId: APP_STORE_ID, appArgument: appCounsellorLink(c.id) },
    openGraph: {
      type: "profile",
      title: `${c.name} | Melete Wellness`,
      description,
      url,
      images: c.photo ? [{ url: c.photo, alt: c.name }] : undefined,
    },
  };
}

export default async function CounsellorProfilePage({ params }: Props) {
  const counsellor = await loadCounsellor((await params).id);
  if (!counsellor) notFound();

  return (
    <div className="min-h-screen">
      <CounsellorProfile counsellor={counsellor} />
    </div>
  );
}
