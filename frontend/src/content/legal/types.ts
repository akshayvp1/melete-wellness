/** Structured content model for legal documents (privacy policies, terms). */

export type LegalBlock =
  | { type: "p"; text: string; lead?: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "h3"; text: string }
  /** Lines shown with line breaks, e.g. a postal address. */
  | { type: "lines"; lines: string[] };

export interface LegalSection {
  /** Anchor id used by the table of contents. */
  id: string;
  heading: string;
  blocks: LegalBlock[];
}

export interface LegalDocumentContent {
  title: string;
  /** Short label above the title, e.g. "For clients". */
  eyebrow: string;
  /** Meta description and page-header summary. */
  description: string;
  /** Route path, e.g. "/privacy". */
  path: string;
  /** Shown under the title when set (ISO date or human text). */
  lastUpdated?: string;
  intro: LegalBlock[];
  sections: LegalSection[];
}

/* Small builders keep the content files compact and readable. */

export const p = (text: string, lead?: string): LegalBlock =>
  lead ? { type: "p", text, lead } : { type: "p", text };
export const ul = (...items: string[]): LegalBlock => ({ type: "ul", items });
export const ol = (...items: string[]): LegalBlock => ({ type: "ol", items });
export const h3 = (text: string): LegalBlock => ({ type: "h3", text });
export const lines = (...l: string[]): LegalBlock => ({ type: "lines", lines: l });

export const section = (id: string, heading: string, ...blocks: LegalBlock[]): LegalSection => ({
  id,
  heading,
  blocks,
});
