import Image from "next/image";

/** Phone frame showing an app screenshot. */
export function PhoneMockup({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative h-[560px] w-[280px] overflow-hidden rounded-[2.5rem] border-[12px] border-gray-900 bg-black shadow-2xl lg:[transform:perspective(1000px)_rotateY(-5deg)_rotateX(2deg)]">
      <div className="absolute left-1/2 top-0 z-20 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-gray-900" aria-hidden />
      <div className="relative size-full overflow-hidden rounded-[1.8rem]">
        <Image src={src} alt={alt} fill sizes="280px" className="object-cover" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 rounded-[1.8rem] bg-gradient-to-br from-white/10 via-transparent to-transparent mix-blend-overlay"
        aria-hidden
      />
    </div>
  );
}
