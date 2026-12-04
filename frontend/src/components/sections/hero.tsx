import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/shared/container";
import { Eyebrow } from "@/components/shared/eyebrow";
import { StoreButtons } from "@/components/shared/store-buttons";
import { HERO_POINTS, HERO_STATS } from "@/content/home";
import { MotionKeyframes, enterDelay } from "./motion-keyframes";

/**
 * Home hero. Server-rendered; the on-load fade-up and the image's idle float
 * are pure CSS (see MotionKeyframes), so no client JS is needed here.
 */
export function Hero() {
  return (
    <section className="relative overflow-hidden pb-12 pt-20 sm:pb-20 sm:pt-28 lg:pb-24 lg:pt-40">
      <MotionKeyframes />
      <Container className="max-w-7xl lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="text-center lg:text-left">
            <div className="melete-enter" style={enterDelay(0)}>
              <Eyebrow className="lg:mx-0">India&rsquo;s Leading Psychologist Network</Eyebrow>
            </div>

            <h1
              className="melete-enter mt-6 text-3xl font-bold leading-tight tracking-tight text-ink sm:text-5xl lg:text-6xl"
              style={enterDelay(1)}
            >
              Take Control of Your <span className="text-brand-dark">Mental Well-Being</span>
            </h1>

            <ul className="melete-enter mx-auto mt-6 w-fit space-y-4 lg:mx-0" style={enterDelay(2)}>
              {HERO_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-3 text-left text-ink/75">
                  <CheckCircle2 size={18} className="shrink-0 text-brand" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div
              className="melete-enter mt-8 flex justify-center lg:justify-start"
              style={enterDelay(3)}
            >
              <StoreButtons />
            </div>

            <div className="melete-enter mt-10" style={enterDelay(4)}>
              <div aria-hidden className="h-px w-full bg-white/50" />
              <dl className="mt-8 grid grid-cols-2 gap-6 sm:flex sm:justify-center sm:gap-12 lg:justify-start">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label} className="flex flex-col-reverse">
                    <dt className="mt-1 text-sm text-ink/70">{stat.label}</dt>
                    <dd className="text-3xl font-bold text-brand-dark">{stat.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="melete-enter flex justify-center">
            <div className="melete-float">
              <Image
                src="/images/counseling.png"
                alt="Mental Wellness"
                width={700}
                height={700}
                priority
                sizes="(min-width: 1280px) 620px, (min-width: 1024px) 560px, (min-width: 768px) 430px, (min-width: 640px) 360px, 260px"
                className="h-auto w-full max-w-[260px] object-contain sm:max-w-[360px] md:max-w-[430px] lg:max-w-[560px] xl:max-w-[620px]"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
