"use client";

import { storeUrlForDevice } from "@/lib/app-store";

/** Sticky "Book in app" bar on phones; opens the right store for the device. */
export function MobileBookBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/5 bg-white/95 p-3 backdrop-blur sm:hidden">
      <button
        type="button"
        onClick={() => window.open(storeUrlForDevice(), "_blank", "noopener")}
        className="w-full rounded-full bg-brand py-3 text-sm font-semibold text-white"
      >
        Book in the Melete app
      </button>
    </div>
  );
}
