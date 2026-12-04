import { cn } from "@/lib/utils";
import { Container } from "./container";

interface SectionProps {
  id?: string;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
}

/** Standard vertical rhythm for page sections. */
export function Section({ id, className, containerClassName, children }: SectionProps) {
  return (
    <section id={id} className={cn("py-12 sm:py-20", className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
