import { Container } from "./container";
import { SectionHeading } from "./section-heading";

interface PageHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
}

/** Top-of-page header for inner pages (leaves room for the fixed navbar). */
export function PageHeader({ eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <header className="pb-8 pt-28 sm:pb-12 sm:pt-36">
      <Container>
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} />
        {children && <div className="mt-8">{children}</div>}
      </Container>
    </header>
  );
}
