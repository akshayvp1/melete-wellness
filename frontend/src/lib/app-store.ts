import { APP_STORE_URL, PLAY_STORE_URL } from "@/config/site";

/** Store link for the visitor's device (browser only). */
export function storeUrlForDevice(): string {
  const ua = navigator.userAgent;
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (ua.includes("Mac") && "ontouchend" in document);
  return isIOS ? APP_STORE_URL : PLAY_STORE_URL;
}
