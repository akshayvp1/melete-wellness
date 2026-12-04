/**
 * Structured data for search engines. Escapes "<" so values can never close
 * the <script> tag (prevents HTML/script injection through data).
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, "\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
