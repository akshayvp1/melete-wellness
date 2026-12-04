import Image from "next/image";
import { Card } from "@/components/ui/card";
import type { Specialty } from "@/content/services";

export function SpecialtyCard({ specialty }: { specialty: Specialty }) {
  const { icon: Icon, title, description, image, alt } = specialty;
  return (
    <Card className="h-full border-brand/10 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md">
      <div className="relative mb-4 h-48 overflow-hidden rounded-xl bg-brand-mist">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 90vw"
          className="object-contain p-4"
        />
      </div>
      <Icon className="mb-3 size-7 text-brand" aria-hidden />
      <h3 className="text-lg font-semibold text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/70">{description}</p>
    </Card>
  );
}
