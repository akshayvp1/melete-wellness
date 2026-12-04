import { CheckCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import type { SupportService } from "@/content/support";

export function SupportServiceCard({ service }: { service: SupportService }) {
  const { icon: Icon, title, description, features } = service;
  return (
    <Card className="h-full border-brand/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-8">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-6">
        <div className="shrink-0 rounded-xl bg-brand p-3 text-white shadow-md sm:p-4">
          <Icon className="size-6 sm:size-8" aria-hidden />
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold text-ink sm:text-2xl">{title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink/70 sm:text-base">{description}</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 sm:gap-3">
            {features.map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-xs text-ink/70 sm:text-sm">
                <CheckCircle className="size-4 shrink-0 text-brand sm:size-5" aria-hidden />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}
