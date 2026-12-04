import Image from "next/image";
import { PageHeader } from "@/components/shared/page-header";
import { SERVICES_HERO } from "@/content/services";

export function ServicesHero() {
  return (
    <PageHeader title={SERVICES_HERO.title} description={SERVICES_HERO.description}>
      <ul className="flex flex-wrap justify-center gap-3 text-sm">
        {SERVICES_HERO.badges.map(({ icon: Icon, text }) => (
          <li
            key={text}
            className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-ink/80 shadow-sm ring-1 ring-brand/10"
          >
            <Icon className="size-5 text-brand" aria-hidden />
            {text}
          </li>
        ))}
      </ul>
      <div className="relative mx-auto mt-10 h-72 w-full max-w-3xl overflow-hidden rounded-3xl shadow-xl sm:h-96">
        <Image
          src={SERVICES_HERO.image}
          alt={SERVICES_HERO.imageAlt}
          fill
          priority
          sizes="(min-width: 768px) 768px, 100vw"
          className="object-cover"
        />
      </div>
    </PageHeader>
  );
}
