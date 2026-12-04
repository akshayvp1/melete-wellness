/** Routes of the legal pages. All come from ROUTES. */

import { ROUTES } from "@/config/site";

export const LEGAL_PATHS = {
  privacy: ROUTES.privacy,
  terms: ROUTES.terms,
  expertPrivacy: ROUTES.expertPrivacy,
  expertTerms: ROUTES.expertTerms,
} as const;
