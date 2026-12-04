import { Card } from "@/components/ui/card";
import type { SupportApproach } from "@/content/support";

export function SupportApproachCard({ approach }: { approach: SupportApproach }) {
  const { icon: Icon, title, description } = approach;
  return (
    <Card className="h-full border-brand/10 bg-white p-8 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="mb-6 inline-block rounded-2xl bg-brand p-4 text-white shadow-md">
        <Icon className="size-8" aria-hidden />
      </div>
      <h3 className="text-xl font-bold text-ink">{title}</h3>
      <p className="mt-4 leading-relaxed text-ink/70">{description}</p>
    </Card>
  );
}
