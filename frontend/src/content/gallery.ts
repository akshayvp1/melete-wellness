/** Gallery photos and impact numbers (files live in public/images). */

export type GalleryItem = { src: string; caption: string; tag: string };

const OUTREACH: GalleryItem = {
  src: "/images/program.jpeg",
  caption: "Melete outreach program in action",
  tag: "Outreach",
};

const GROUP: GalleryItem = {
  src: "/images/group.jpeg",
  caption: "Interactive mental wellness group session",
  tag: "Community",
};

const BINCY: GalleryItem = {
  src: "/images/bincy.jpeg",
  caption: "One-on-one psychological support session",
  tag: "Professional Care",
};

const PRANAV: GalleryItem = {
  src: "/images/pranav.jpeg",
  caption: "Expert-led mental health awareness session",
  tag: "Professional Care",
};

const PRIZE: GalleryItem = {
  src: "/images/prize.jpeg",
  caption: "Recognizing participants at a wellness event",
  tag: "Community",
};

export const GALLERY_ITEMS: GalleryItem[] = [
  OUTREACH,
  GROUP,
  BINCY,
  PRIZE,
  PRANAV,
];

export const ALL_GALLERY_ITEMS: GalleryItem[] = GALLERY_ITEMS;

/** Quick-glance impact numbers shown above the gallery, count up into view. */
export const GALLERY_STATS = [
  { value: 10, suffix: "+", label: "programs run" },
  { value: 10, suffix: "+", label: "cities reached" },
  { value: 500, suffix: "+", label: "lives touched" },
];
