"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { PAGE_BACKGROUND } from "@/lib/theme";
import { cn } from "@/lib/utils";

/** Global error boundary: friendly message, no internal details shown. */
export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Only the digest is logged; the server keeps the full error.
    if (error.digest) console.error("Error reference:", error.digest);
  }, [error]);

  return (
    <main className={cn(PAGE_BACKGROUND, "flex min-h-screen items-center justify-center px-6 text-ink")}>
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-semibold text-brand-dark sm:text-3xl">Something went wrong</h1>
        <p className="mt-3 text-ink/70">
          We couldn&apos;t load this page right now. Please try again in a moment.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button onClick={reset}>Try again</Button>
          <Link href="/" className="inline-flex h-10 items-center rounded-md px-4 text-sm font-medium text-brand-dark hover:underline">
            Go home
          </Link>
        </div>
      </div>
    </main>
  );
}
