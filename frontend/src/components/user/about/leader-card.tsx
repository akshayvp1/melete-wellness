import Image from "next/image";
import { Instagram, Linkedin } from "lucide-react";
import type { Leader } from "@/content/about";
import { XIcon } from "./x-icon";

/** Round portrait with social links revealed on hover/focus (pure CSS, no state). */
export function LeaderCard({ leader }: { leader: Leader }) {
  const socials = [
    { label: "LinkedIn", href: leader.socials.linkedin, icon: <Linkedin className="size-5" /> },
    { label: "X", href: leader.socials.x, icon: <XIcon className="size-5" /> },
    { label: "Instagram", href: leader.socials.instagram, icon: <Instagram className="size-5" /> },
  ];

  return (
    <article className="flex flex-col items-center text-center">
      <div className="group relative size-64 overflow-hidden rounded-full bg-brand shadow-xl transition-shadow duration-500 hover:shadow-2xl sm:size-72">
        <Image
          src={leader.image}
          alt={leader.name}
          fill
          sizes="(min-width: 640px) 288px, 256px"
          className="object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center gap-4 bg-brand-dark/95 opacity-0 transition-opacity duration-500 group-focus-within:opacity-100 group-hover:opacity-100">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${leader.name} on ${s.label}`}
              className="rounded-full bg-white p-3 text-brand transition-transform duration-300 hover:scale-110"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>
      <div className="h-10 w-px border-l-2 border-dashed border-brand/30" aria-hidden />
      <p className="text-sm text-ink/60">{leader.role}</p>
      <h3 className="mt-1 text-2xl font-bold text-ink">{leader.name}</h3>
      <p className="mt-4 max-w-md leading-relaxed text-ink/70">{leader.description}</p>
    </article>
  );
}
