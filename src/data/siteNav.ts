import { SERIES_LINKS, SERIES_ROUTE } from "@/data/series";

export type SiteNavItem =
  | { label: string; href: string; type: "section"; secondary?: boolean }
  | { label: string; href: string; type: "route"; secondary?: boolean }
  /** A real document outside the app — needs a full page load, not the router. */
  | { label: string; href: string; type: "external"; secondary?: boolean };

/**
 * FIVE WAYS IN.
 *
 * The bar used to carry ten items, and the first five of them were the
 * same three products said twice — "AI Guide" and "Course" both led to
 * the homepage, "Music" and "Videos" both led to the record. A visitor
 * reading a navigation bar is deciding where to go, and ten labels for
 * five places makes that decision slower, not richer.
 *
 * Five now, each a different destination. Everything else — press,
 * collaboration, the archive — is reachable from About and the footer,
 * which is where people look for it.
 */
export const SITE_NAV_ITEMS: SiteNavItem[] = [
  { label: "Series", href: SERIES_ROUTE, type: "route" },
  { label: "AI Filmmaking", href: "/ai-filmmaking", type: "route" },
  { label: "Music", href: "/listen", type: "route" },
  { label: "Membership", href: SERIES_LINKS.membershipJoin, type: "external" },
  { label: "About", href: "/about", type: "route" },

  /* Под «More»: нужны, но не каждому и не сразу. В меню на телефоне
     они по-прежнему в общем списке. */
  { label: "Videos", href: "/videos", type: "route", secondary: true },
  { label: "DAYD Media", href: "/dayd-media", type: "route", secondary: true },
  { label: "Media Kit", href: "/media-kit/", type: "external", secondary: true },
  { label: "Links", href: "/links", type: "route", secondary: true },
  { label: "Contact", href: "/contact", type: "route", secondary: true },
];
