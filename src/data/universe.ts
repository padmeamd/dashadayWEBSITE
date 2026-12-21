import { SERIES_LINKS, SERIES_ROUTE } from "@/data/series";

/**
 * THE MINIATURE WORLD — one source of truth.
 *
 * The campaign artwork is a diorama with five buildings in it, and each
 * building is a door. Everything that says where a door is, what its sign
 * reads and where it leads is written once, here: the hero, the markers
 * under it and the Explore section all read from this list, so a landmark
 * can never say one thing in one place and another somewhere else.
 *
 * Positions are percentages of the artwork, never of the viewport. The
 * picture is letterboxed to its own aspect ratio and the hotspots ride on
 * top of it, so a hotspot stays on its building at every width.
 *
 * Desktop and mobile are separate compositions — mobile.png is its own
 * 9:16 painting, not a crop — so each carries its own coordinates.
 */

export type Box = { x: number; y: number; w: number; h: number };

export type Landmark = {
  id: string;
  /** The building, as it is called in the world. */
  house: string;
  /** What the plaque promises. */
  action: string;
  /** One line for the Explore section. */
  blurb: string;
  href: string;
  /** True when the destination leaves the site. */
  external?: boolean;
  /** The plaque image (transparent PNG → webp). */
  plaque: string;
  /** The isolated model, where one was supplied. */
  model?: string;
  modelAlt?: string;
  /** The building itself, for the lit hover area. */
  area: { desktop: Box; mobile: Box };
  /** Where the plaque hangs on desktop. Mobile uses markers instead. */
  plaqueAt: Box;
  /** Where the compact marker sits on the mobile artwork. */
  markerAt: { x: number; y: number };
};

const U = "/image/universe";

export const LANDMARKS: Landmark[] = [
  {
    id: "university",
    house: "Alderwick University",
    action: "Watch the Series",
    blurb:
      "Enter the world of Things I Shouldn’t Say, an original cinematic mystery romance.",
    href: SERIES_ROUTE,
    plaque: `${U}/plaque-series.webp`,
    model: `${U}/model-university.webp`,
    modelAlt:
      "A miniature Gothic university in pale stone, its windows lit from within",
    // Правое крыло дома занимает почти всю правую половину кадра.
    area: {
      desktop: { x: 62, y: 36, w: 38, h: 62 },
      mobile: { x: 40, y: 42, w: 60, h: 32 },
    },
    // Над шпилями, на тёмном небе — лицо остаётся левее.
    plaqueAt: { x: 75, y: 10, w: 23, h: 11 },
    markerAt: { x: 72, y: 50 },
  },
  {
    id: "theatre",
    house: "The Music Theatre",
    action: "Listen to My Music",
    blurb: "Discover the music, emotions and stories behind DashaDay.",
    href: "/listen",
    plaque: `${U}/plaque-music.webp`,
    model: `${U}/model-theatre.webp`,
    modelAlt:
      "A miniature baroque opera house with its burgundy curtain drawn open",
    area: {
      desktop: { x: 0, y: 62, w: 33, h: 38 },
      mobile: { x: 0, y: 57, w: 48, h: 22 },
    },
    plaqueAt: { x: 1, y: 52, w: 24, h: 11 },
    markerAt: { x: 20, y: 66 },
  },
  {
    id: "studio",
    house: "The Creative Studio",
    action: "AI Course & Guide",
    blurb:
      "Learn how to create cinematic AI films and bring your own stories to life.",
    href: "/ai-filmmaking",
    plaque: `${U}/plaque-course.webp`,
    model: `${U}/model-studio.webp`,
    modelAlt:
      "A miniature glass-roofed atelier, its shelves and easel warmly lit",
    area: {
      desktop: { x: 83, y: 66, w: 17, h: 34 },
      mobile: { x: 63, y: 66, w: 37, h: 18 },
    },
    plaqueAt: { x: 79, y: 86, w: 20, h: 9 },
    markerAt: { x: 82, y: 74 },
  },
  {
    id: "club",
    house: "The Private Club",
    action: "Become a Member",
    blurb:
      "Unlock early access, exclusive episodes and a closer connection to the creative process.",
    href: SERIES_LINKS.membershipJoin,
    external: true,
    plaque: `${U}/plaque-membership.webp`,
    model: `${U}/model-club.webp`,
    modelAlt:
      "A miniature illuminated castle standing on a wooded cliff at night",
    area: {
      desktop: { x: 8, y: 7, w: 26, h: 26 },
      mobile: { x: 8, y: 11, w: 30, h: 14 },
    },
    plaqueAt: { x: 4, y: 31, w: 23, h: 11 },
    markerAt: { x: 22, y: 18 },
  },
  {
    id: "fountain",
    house: "The Wishing Fountain",
    action: "Support the Series",
    blurb: "Help an independent cinematic universe continue to grow.",
    href: SERIES_LINKS.supportOnce,
    external: true,
    plaque: `${U}/plaque-support.webp`,
    area: {
      desktop: { x: 56, y: 82, w: 17, h: 18 },
      mobile: { x: 30, y: 79, w: 26, h: 12 },
    },
    plaqueAt: { x: 37, y: 85, w: 21, h: 9 },
    markerAt: { x: 43, y: 85 },
  },
];

/**
 * Плашка рисуется то во всю ширину телефона (~360px), то четвертью
 * широкого экрана (~230px) — а файл лежал один, на 860px. Телефон тянул
 * впятеро больше, чем показывал. Здесь же собирается набор ширин, чтобы
 * браузер взял подходящую.
 */
export const widths = (src: string, sizes: number[]) =>
  sizes
    .map((w, i) => `${i === 0 ? src : src.replace(".webp", `-${w}.webp`)} ${w}w`)
    .join(", ");

export const plaqueSrcSet = (src: string) => widths(src, [860, 560, 380]);
export const modelSrcSet = (src: string) => widths(src, [1100, 760, 520]);

/** The artwork itself, with the sizes the browser should choose between. */
export const HERO_ART = {
  desktop: {
    src: `${U}/hero-desktop.webp`,
    srcSet: `${U}/hero-desktop-960.webp 960w, ${U}/hero-desktop-1280.webp 1280w, ${U}/hero-desktop.webp 1672w`,
    width: 1672,
    height: 941,
  },
  mobile: {
    src: `${U}/hero-mobile.webp`,
    srcSet: `${U}/hero-mobile-600.webp 600w, ${U}/hero-mobile-780.webp 780w, ${U}/hero-mobile.webp 941w`,
    width: 941,
    height: 1672,
  },
  /**
   * One description for both, because it is one scene. It names what a
   * sighted visitor is asked to find — the five buildings — rather than
   * admiring the picture at them.
   */
  alt:
    "Dasha Day leaning over a lit miniature world: a Gothic university, an " +
    "opera house with a burgundy curtain, a glass-roofed studio, a castle on " +
    "a distant hill and a fountain in the gardens between them",
} as const;
