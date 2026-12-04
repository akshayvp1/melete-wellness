import { SiteShell } from "@/components/layouts/site-shell";

/** Shared shell for every /user/* page. */
export default function UserLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell>{children}</SiteShell>;
}
