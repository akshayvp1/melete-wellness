"use client";

import { openCounsellorInAppUrl } from "@/lib/app-store";

/**
 * Sticky bar on phones. Opens this profile in the Melete app when it is
 * installed, otherwise the app store for the device.
 */
export function MobileBookBar({ counsellorId }: { counsellorId: number }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/5 bg-white/95 p-3 backdrop-blur sm:hidden">
      <button
        type="button"
        onClick={() => window.location.assign(openCounsellorInAppUrl(counsellorId))}
        className="w-full rounded-full bg-brand py-3 text-sm font-semibold text-white"
      >
        Book in the Melete app
      </button>
    </div>
  );
}
