import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/shared/container";
import { ROUTES } from "@/config/site";
import type { Counsellor } from "../../types";
import { BookInApp } from "./book-in-app";
import { MobileBookBar } from "./mobile-book-bar";
import { ProfileAbout } from "./profile-about";
import { ProfileFees } from "./profile-fees";
import { ProfileHeader } from "./profile-header";
import { ProfileSpecialities } from "./profile-specialities";

/** Full public profile, composed from the profile blocks. */
export function CounsellorProfile({ counsellor }: { counsellor: Counsellor }) {
  const displayName = counsellor.name
    .toLowerCase()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());

  return (
    <Container className="max-w-3xl pb-28 pt-28 sm:pb-20 sm:pt-32">
      <Link
        href={ROUTES.counsellors}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-brand hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden /> All psychologists
      </Link>

      <div className="flex flex-col gap-5">
        <ProfileHeader counsellor={counsellor} />
        <ProfileFees fees={counsellor.fees} />
        <ProfileAbout counsellor={counsellor} />
        <ProfileSpecialities counsellor={counsellor} />
        <BookInApp name={displayName} />
      </div>

      <MobileBookBar counsellorId={counsellor.id} />
    </Container>
  );
}
