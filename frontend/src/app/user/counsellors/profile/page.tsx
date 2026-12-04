import { permanentRedirect } from "next/navigation";
import { ROUTES } from "@/config/site";

/** Old share link format (?id=12) → /user/counsellors/12 */
export default async function LegacyProfileRedirect({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  permanentRedirect(id && /^\d+$/.test(id) ? ROUTES.counsellor(Number(id)) : ROUTES.counsellors);
}
