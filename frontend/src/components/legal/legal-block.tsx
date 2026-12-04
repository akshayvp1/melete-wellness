import type { LegalBlock as LegalBlockData } from "@/content/legal/types";

/** Renders one content block (paragraph, list, sub-heading or address) of a legal document. */
export function LegalBlock({ block }: { block: LegalBlockData }) {
  switch (block.type) {
    case "p":
      if (block.lead) {
        return (
          <p className="rounded-2xl bg-brand-soft p-5 text-ink/80">
            <strong className="font-semibold text-ink">{block.lead}</strong> {block.text}
          </p>
        );
      }
      return <p>{block.text}</p>;

    case "h3":
      return <h3 className="pt-2 text-base font-semibold text-ink">{block.text}</h3>;

    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List
          className={
            block.type === "ul"
              ? "list-disc space-y-2 pl-6 marker:text-brand"
              : "list-decimal space-y-2 pl-6 marker:font-semibold marker:text-brand"
          }
        >
          {block.items.map((item) => (
            <li key={item} className="pl-1">
              {item}
            </li>
          ))}
        </List>
      );
    }

    case "lines":
      return (
        <address className="not-italic rounded-2xl border border-black/5 bg-white p-5 shadow-sm">
          {block.lines.map((line, i) => (
            <span key={line}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </address>
      );
  }
}
