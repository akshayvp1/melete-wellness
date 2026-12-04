import { PAGE_BACKGROUND } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { Footer } from "./footer";
import { Navbar } from "./navbar";

/** Public page shell: the site-wide solid background + navbar + footer. */
export function SiteShell({
  children,
  mainClassName,
}: {
  children: React.ReactNode;
  mainClassName?: string;
}) {
  return (
    <div className={cn(PAGE_BACKGROUND, "flex min-h-screen flex-col text-ink")}>
      <Navbar />
      <main className={cn("flex-1", mainClassName)}>{children}</main>
      <Footer />
    </div>
  );
}
