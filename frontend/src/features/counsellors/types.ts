/**
 * App-facing counsellor models. Safe to use in server and client components.
 * The server service maps raw API DTOs into these.
 */

export interface Option {
  id: number;
  name: string;
}

export interface Counsellor {
  id: number;
  name: string;
  gender: string | null;
  experience: string | null;
  qualification: string | null;
  shortBio: string | null;
  bio: string | null;
  message: string | null;
  patientsCount: number | null;
  isOnline: boolean;
  /** Best available photo (preview → url → thumb) */
  photo: string | null;
  rating: { average: number; count: number } | null;
  languages: Option[];
  expertise: Option[];
  categories: Option[];
  /** Consultation fee only (₹), without platform fee or GST */
  fees: { audio: number | null; video: number | null };
}

export interface CounsellorFilterOptions {
  categories: Option[];
  expertise: Option[];
  languages: Option[];
}

/** Filters as they appear in the page URL (?q=&category=&language=…) */
export interface CounsellorSearchParams {
  q?: string;
  category?: number;
  language?: number;
  expertise?: number;
  online?: boolean;
  page: number;
}

export interface CounsellorPage {
  items: Counsellor[];
  total: number;
  page: number;
  pageCount: number;
}
