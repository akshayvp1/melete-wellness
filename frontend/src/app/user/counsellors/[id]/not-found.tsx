import Link from "next/link";
import { Container } from "@/components/shared/container";
import { EmptyState } from "@/components/shared/empty-state";
import { ROUTES } from "@/config/site";

export default function CounsellorNotFound() {
  return (
    <Container className="max-w-3xl pb-20 pt-28 sm:pt-32">
      <EmptyState
        title="This profile isn't available."
        description="Browse our other psychologists or download the Melete app."
        action={
          <Link href={ROUTES.counsellors} className="rounded-full bg-brand px-6 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
            View all psychologists
          </Link>
        }
      />
    </Container>
  );
}
