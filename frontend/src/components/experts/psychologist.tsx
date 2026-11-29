"use client";

import * as React from "react";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";

const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.melete";
const APP_STORE_URL =
  "https://apps.apple.com/us/app/melete-find-your-psychologist/id6747531288";

function getStoreUrl(): string {
  if (typeof navigator === "undefined") return PLAY_STORE_URL;

  const ua = navigator.userAgent;
  const isIOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (ua.includes("Mac") && "ontouchend" in document);

  return isIOS ? APP_STORE_URL : PLAY_STORE_URL;
}

function openStore(): void {
  window.open(getStoreUrl(), "_blank", "noopener,noreferrer");
}

export interface Psychologist {
  name: string;
  title?: string;
  experienceYears: number;
  languages: string[];
  image: string;
  description: string;
}

export function PsychologistCard({
  name,
  title = "Clinical Psychologist",
  experienceYears,
  languages = [],
  image,
}: Psychologist) {
  return (
    <button
      type="button"
      onClick={openStore}
      className="group relative size-56 shrink-0 overflow-hidden rounded-full shadow-md ring-1 ring-black/5 transition-transform active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:size-56 md:size-52 lg:size-56"
      aria-label={`View ${name}, ${title}, in the Melete app`}
    >
      <Image
        src={image}
        alt={name}
        fill
        sizes="224px"
        className="object-cover transition-transform duration-300 group-hover:scale-105"
      />

      <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-black/95 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-0.5 px-4 pb-5 text-center">
        <span className="mb-0.5 rounded-full bg-white/15 px-2.5 py-1 text-[10px] font-bold leading-none text-white backdrop-blur-sm">
          {experienceYears}+ yrs exp.
        </span>

        <h3 className="text-sm font-semibold leading-tight text-white">
          {name}
        </h3>

        <p className="text-[11px] font-medium leading-tight text-white/90">
          {title}
        </p>

        {languages.length > 0 && (
          <span className="text-[10px] leading-tight text-white/75">
            {languages.join(" · ")}
          </span>
        )}
      </div>
    </button>
  );
}

function MorePsychologistsCard() {
  return (
    <button
      type="button"
      onClick={openStore}
      className="group relative flex size-56 shrink-0 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-primary to-primary/80 text-white shadow-md ring-1 ring-black/5 transition-transform hover:scale-105 active:scale-95 sm:size-56 md:size-52 lg:size-56"
      aria-label="View 100+ psychologists in the Melete app"
    >
      <div className="flex flex-col items-center text-center">
        <span className="text-5xl font-bold leading-none">100+</span>
        <span className="mt-2 text-base font-semibold">Psychologists</span>
        <span className="mt-4 rounded-full bg-white/15 px-4 py-1 text-xs backdrop-blur">
          Explore All
        </span>
      </div>
    </button>
  );
}

export const SAMPLE_PSYCHOLOGISTS: Psychologist[] = [
  {
    name: "SUBARAMAN S",
    title: "Consultant Psychologist",
    experienceYears: 10,
    languages: ["English", "Tamil"],
    image: "/images/subaraman.png",
    description:
      "I am a passionate counselling psychologist with experience in adolescent issues, mental health problems, family counselling, and de-addiction counselling.",
  },
  {
    name: "Dr Himanshi Singh",
    title: "Clinical Psychologist",
    experienceYears: 5,
    languages: ["English", "Hindi"],
    image: "/images/himanshi.png",
    description:
      "A skilled clinical psychologist with experience in diagnosing and evaluating mental and emotional disorders.",
  },
  {
    name: "Sangeetha",
    title: "Therapist",
    experienceYears: 3,
    languages: ["English", "Tamil"],
    image: "/images/sangeetha.png",
    description:
      "Counselling Psychologist with experience supporting emotional, academic and personal challenges.",
  },
  {
    name: "Anjali M",
    title: "Consultant Psychologist",
    experienceYears: 2,
    languages: ["English", "Malayalam"],
    image: "/images/anjali.png",
    description:
      "Professional counsellor providing a safe and confidential space for personal growth.",
  },
  {
    name: "Sahla Shirin",
    title: "Consultant Psychologist",
    experienceYears: 2,
    languages: ["Malayalam"],
    image: "/images/shahla-sherin.jpg",
    description:
      "Consultant Psychologist with experience in counselling and psychology education.",
  },
  {
    name: "Anila KP",
    title: "Clinical Psychologist",
    experienceYears: 1,
    languages: ["English", "Malayalam"],
    image: "/images/anila.png",
    description:
      "Supports adolescents and adults with stress, relationships, and emotional wellbeing.",
  },
];

const MOBILE_VISIBLE_COUNT = 3;
const DESKTOP_VISIBLE_COUNT = 4;

const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];

const INDIAN_UNION_TERRITORIES = [
  "Andaman & Nicobar Islands",
  "Chandigarh",
  "Dadra & Nagar Haveli and Daman & Diu",
  "Delhi (NCT)",
  "Jammu & Kashmir",
  "Ladakh",
  "Lakshadweep",
  "Puducherry",
];

export function PsychologistGrid() {
  const [expanded, setExpanded] = React.useState(false);
  const [isMobile, setIsMobile] = React.useState(false);
  const [locationsExpanded, setLocationsExpanded] = React.useState(false);

  React.useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 640);
    };

    checkScreen();

    window.addEventListener("resize", checkScreen);

    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  const initialCount = isMobile
    ? MOBILE_VISIBLE_COUNT
    : DESKTOP_VISIBLE_COUNT;

  const sortedPsychologists = React.useMemo(
    () =>
      [...SAMPLE_PSYCHOLOGISTS].sort(
        (a, b) => b.experienceYears - a.experienceYears
      ),
    []
  );

  const visiblePsychologists = expanded
    ? sortedPsychologists
    : sortedPsychologists.slice(0, initialCount);

  const allLocations = React.useMemo(() => {
    const priority = [
      "Kerala",
      "Tamil Nadu",
      "Karnataka",
      "Telangana",
      "Chennai",
      "Madurai",
      "Thiruchi",
      "Puducherry",
      "Mumbai",
      "Delhi (NCT)",
    ];
    const rest = [...INDIAN_STATES, ...INDIAN_UNION_TERRITORIES].filter(
      (place) => !priority.includes(place)
    );
    return [...priority, ...rest];
  }, []);
  const LOCATIONS_PREVIEW_COUNT = 12;
  const visibleLocations = locationsExpanded
    ? allLocations
    : allLocations.slice(0, LOCATIONS_PREVIEW_COUNT);

  return (
    <div className="mx-auto max-w-6xl px-6 pt-10 pb-4 sm:pt-16 sm:pb-8">
      {/* Single heading for the whole section */}
      <div className="mb-6 text-center sm:mb-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          Our Experts
        </p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:mt-3 sm:text-4xl">
          Find Your Psychologist
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground sm:mt-3">
          Talk to someone who speaks your language and understands your
          culture.
        </p>
      </div>

      <div className="flex flex-col items-center gap-6 sm:gap-8">
        <div className="flex w-full flex-wrap justify-center gap-x-8 gap-y-6 sm:gap-x-10 sm:gap-y-10">
          {visiblePsychologists.map((p) => (
            <PsychologistCard key={p.name} {...p} />
          ))}

          {expanded && <MorePsychologistsCard />}
        </div>

        {!expanded && (
          <Button
            onClick={() => setExpanded(true)}
            variant="outline"
            className="gap-1.5 rounded-full px-6"
          >
            Show more
            <ArrowUpRight className="size-4" />
          </Button>
        )}

        {/* Where our psychologists are based — shown right below the grid */}
        <div className="w-full">
          {/* Highlighted / popular locations our psychologists come from */}
          <div className="mb-5 flex flex-wrap items-center justify-center gap-3 sm:mb-8">
            {["All over India", "Dubai, UAE", "Doha, Qatar"].map((place) => (
              <span
                key={place}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm"
              >
                <MapPin className="size-4" />
                {place}
              </span>
            ))}
          </div>

          {/* Full list — states & UTs our psychologists are based in */}
          <div className="rounded-2xl border border-border/60 bg-card/50 p-4 sm:p-6">
            <p className="mb-4 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Our psychologists are based across
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {visibleLocations.map((place) => (
                <span
                  key={place}
                  className="rounded-full bg-secondary px-3 py-1 text-[11px] font-medium text-secondary-foreground"
                >
                  {place}
                </span>
              ))}
            </div>

            <div className="mt-5 text-center">
              <button
                type="button"
                onClick={() => setLocationsExpanded((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary underline-offset-2 hover:underline"
              >
                {locationsExpanded
                  ? "Show less"
                  : `Show all ${allLocations.length} states`}
                <ArrowUpRight
                  className={`size-3.5 transition-transform ${
                    locationsExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}