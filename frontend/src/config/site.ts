/** Site-wide settings and external links. Import from here, never hard-code. */

export const SITE = {
  name: "Melete Wellness",
  url: "https://www.meletewellness.com",
  logo: "/assets/Melete-logo-2.svg",
  description:
    "India's leading network of psychologists: caring, confidential and always within reach.",
} as const;

/** Public app identifiers (also visible in the store URLs below). */
export const APP_STORE_ID = "6747531288";
export const ANDROID_PACKAGE = "com.melete";

/** Custom link the Melete app already handles, e.g. melete://counsellor/217 */
export const APP_SCHEME = "melete";
export function appCounsellorLink(id: number): string {
  return `${APP_SCHEME}://counsellor/${id}`;
}

export const APP_STORE_URL =
  "https://apps.apple.com/in/app/melete-find-your-psychologist/id6747531288";
export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.melete";
export const EXPERT_PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.melete.expert";

/** WhatsApp number in international format, digits only. */
export const WHATSAPP_NUMBER = "918943175522";
export const SUPPORT_EMAIL = "support@melete.in";

export function whatsappUrl(message?: string): string {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${WHATSAPP_NUMBER}${text}`;
}

export const ROUTES = {
  home: "/",
  about: "/user/about",
  services: "/user/service",
  contact: "/user/contact",
  counsellors: "/user/counsellors",
  counsellor: (id: number) => `/user/counsellors/${id}`,
  internship: "/user/internship",
  adultSupport: "/user/adult-support",
  childSupport: "/user/child-support",
  pregnancySupport: "/user/pregnancy-support",
  parentSupport: "/user/parent-support",
  oldageSupport: "/user/oldage-support",
  privacy: "/privacy",
  terms: "/terms-and-condition",
  expertPrivacy: "/expert-privacy-policy",
  expertTerms: "/expert-terms-and-conditions",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: ROUTES.home },
  { label: "About", href: ROUTES.about },
  { label: "Services", href: ROUTES.services },
  { label: "Experts", href: ROUTES.counsellors },
] as const;
