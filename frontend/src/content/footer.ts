/** Footer link columns. */

import { ROUTES } from "@/config/site";

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: ROUTES.about },
      { label: "Services", href: ROUTES.services },
      { label: "Experts", href: ROUTES.counsellors },
      { label: "Contact Us", href: ROUTES.contact },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: ROUTES.privacy },
      { label: "Terms of Service", href: ROUTES.terms },
    ],
  },
];
