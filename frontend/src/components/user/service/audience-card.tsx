import Image from "next/image";
import { Card } from "@/components/ui/card";
import type { Audience } from "@/content/services";

export function AudienceCard({ audience }: { audience: Audience }) {
  const { icon: Icon, title, description, image, imagePosition } = audience;
  return (
    <Card className="group h-full overflow-hidden border-brand/10 bg-white shadow-sm transition-shadow duration-300 hover:shadow-xl">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={image}
          alt={`${title} support`}
          fill
          sizes="(min-width: 768px) 33vw, 320px"
          style={imagePosition ? { objectPosition: imagePosition } : undefined}
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>
      <div className="p-6">
        <div className="mb-4 flex items-center gap-3">
          <Icon className="size-8 text-brand" aria-hidden />
          <h3 className="text-xl font-semibold text-brand-dark">{title}</h3>
        </div>
        <p className="leading-relaxed text-ink/70">{description}</p>
      </div>
    </Card>
  );
}
