import { SERIES_ROUTE } from "@/data/series";

export type SiteNavItem =
  | { label: string; href: string; type: "section"; secondary?: boolean }
  | { label: string; href: string; type: "route"; secondary?: boolean }
  /** A real document outside the app — needs a full page load, not the router. */
  | { label: string; href: string; type: "external"; secondary?: boolean };

export const SITE_NAV_ITEMS: SiteNavItem[] = [
  { label: "The Series", href: SERIES_ROUTE, type: "route" },
  { label: "Membership", href: "#membership", type: "section" },
  { label: "AI Guide", href: "#ai-guide", type: "section" },
  { label: "Music", href: "#music", type: "section" },
  { label: "Videos", href: "#videos", type: "section" },
  { label: "About", href: "#about", type: "section" },
  /* Второстепенное: в строке появляется только на широком экране, в
     меню на телефоне остаётся всегда. */
  { label: "DAYD Media", href: "/dayd-media", type: "route", secondary: true },
  { label: "Media Kit", href: "/media-kit/", type: "external", secondary: true },
  { label: "Links", href: "/links", type: "route", secondary: true },
  { label: "Contact", href: "/contact", type: "route", secondary: true },
];
