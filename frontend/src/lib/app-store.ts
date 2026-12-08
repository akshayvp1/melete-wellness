import { ANDROID_PACKAGE, APP_SCHEME, APP_STORE_URL, PLAY_STORE_URL } from "@/config/site";

function isIOS(): boolean {
  const ua = navigator.userAgent;
  return /iPad|iPhone|iPod/.test(ua) || (ua.includes("Mac") && "ontouchend" in document);
}

/** Store link for the visitor's device (browser only). */
export function storeUrlForDevice(): string {
  return isIOS() ? APP_STORE_URL : PLAY_STORE_URL;
}

/**
 * Link that opens an expert's profile in the Melete app (browser only).
 * - Android: intent for melete://counsellor/<id>; Chrome opens the app, or the
 *   Play Store when it is not installed.
 * - iOS: the App Store page (shows "Open" when installed). Safari's Smart App
 *   Banner on the profile page opens melete://counsellor/<id> for installed apps.
 */
export function openCounsellorInAppUrl(counsellorId: number): string {
  if (isIOS()) return APP_STORE_URL;

  const fallback = encodeURIComponent(PLAY_STORE_URL);
  return `intent://counsellor/${counsellorId}#Intent;scheme=${APP_SCHEME};package=${ANDROID_PACKAGE};S.browser_fallback_url=${fallback};end`;
}
