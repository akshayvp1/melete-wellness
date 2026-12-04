import type { LucideIcon } from "lucide-react";

interface ConsultationStepProps {
  n: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  children?: React.ReactNode;
}

/** One step of the consultation stepper: numbered icon badge, title and description. */
export function ConsultationStep({ n, title, desc, icon: Icon, children }: ConsultationStepProps) {
  return (
    <div className="flex items-start gap-5 md:flex-col md:items-center md:gap-0 md:text-center">
      <div className="flex shrink-0 flex-col items-center">
        <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand">Step {n}</span>
        <div className="mt-2.5 grid h-16 w-16 place-items-center rounded-full bg-white shadow-lg ring-4 ring-brand/10">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-brand text-white">
            <Icon size={20} aria-hidden />
          </div>
        </div>
      </div>

      <div className="md:mt-4">
        <h3 className="text-lg font-semibold text-ink">{title}</h3>
        <p className="mt-1 max-w-[220px] text-sm text-ink/65 md:mx-auto">{desc}</p>
        {children && <div className="mt-4 flex md:justify-center">{children}</div>}
      </div>
    </div>
  );
}
