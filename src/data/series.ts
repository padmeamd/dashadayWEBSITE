/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  THINGS I SHOULDN'T SAY — series configuration
 * ─────────────────────────────────────────────────────────────────────────────
 *  Everything the homepage series section and the hero teaser render lives
 *  here. Edit this file — no component changes needed.
 *
 *  • Stills ............ SERIES_STILLS  (files live in /public/image/series)
 *  • Links / CTAs ...... SERIES_LINKS
 *  • Titles & synopsis . SERIES
 *  • Episodes & dates .. EPISODES  (add Chapter 03 by appending an object)
 *  • Membership ........ MEMBERSHIP
 *  • Guide banner ...... GUIDE
 *
 *  Dates: `date` is the machine-readable ISO day (used for <time> and the
 *  released/upcoming marker) and `label` is the exact text shown to visitors.
 *  The label is a plain string, so an announced premiere date reads
 *  identically in every timezone.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { SITE_URL, SOCIAL_LINKS } from "@/config/site";

/** The series' own page. Everything that says "the series" leads here. */
export const SERIES_ROUTE = "/things-i-shouldnt-say";

/** The society archive, and the sorting it invites visitors into. */
export const societyRoute = (slug: string) => `${SERIES_ROUTE}/societies/${slug}`;
export const SOCIETY_QUIZ_ROUTE = `${SERIES_ROUTE}/discover-your-society`;

/** Section anchor for the series block that still sits on the homepage. */
export const SERIES_ANCHOR_ID = "the-series";

/** Where every CTA points. Change a URL once and it updates everywhere. */
export const SERIES_LINKS = {
  /** Telegram channel — full episodes + updates. */
  telegram: "https://t.me/daydmedia",
  /** Episode One, free and in full on YouTube, in English. */
  youtubeEpisodeOne: "https://youtu.be/pbTrzJmW4Kw",
  /** Episode Two, free and in full on YouTube since 15 October 2026. */
  youtubeEpisodeTwo: "https://youtu.be/gXE93cxrjBE",
  /** Members' community — early access + behind the scenes. */
  membership: "https://buymeacoffee.com/daydmedia",
  /** The membership tab itself — $8/month, recurring. */
  membershipJoin: "https://buymeacoffee.com/daydmedia/membership",
  /** One-off support. A different thing from a subscription: Buy Me a
      Coffee keeps them on separate tabs, and so do we — nobody who meant
      to drop a coin should end up signing up for a monthly charge. */
  supportOnce: "https://buymeacoffee.com/daydmedia",
  /** AI filmmaking guide. */
  guide: "https://buymeacoffee.com/daydmedia/e/583487",
  /** The course, on its own. */
  course: "https://buymeacoffee.com/daydmedia/e/609825",
  /** The same course with one private feedback call. */
  courseWithCall: "https://buymeacoffee.com/daydmedia/e/609828",
  /** Pulled from the site-wide socials so they never drift apart. */
  instagram: SOCIAL_LINKS.find((l) => l.label === "Instagram")?.href ?? "",
  youtube: SOCIAL_LINKS.find((l) => l.label === "YouTube")?.href ?? "",
  /** The series' own Instagram — clips and stills, separate from hers. */
  instagramSeries: "https://www.instagram.com/heydaydmedia/",
} as const;

export type SeriesCta = {
  label: string;
  href: string;
};

export type SeriesStill = {
  src: string;
  /** Intrinsic size — reserves space so the image never shifts the layout. */
  width: number;
  height: number;
  alt: string;
};

/**
 * STILLS — real frames from the series.
 * Web-optimised JPEGs; the untouched originals stay in
 * `src/components/series/pics/`. To swap one, drop the new file in
 * /public/image/series/ and update `src` + `width`/`height` below.
 */
export const SERIES_STILLS = {
  /** Dominant establishing shot: the great hall. */
  hall: {
    src: "/image/series/alderwick-hall.jpg",
    width: 2000,
    height: 1100,
    alt: "Dasha and a fellow student meet beneath the stained glass and chandeliers of Alderwick University's great hall",
  },
  /** Secondary frame: arriving through the gothic archways. */
  arrival: {
    src: "/image/series/alderwick-arrival.jpg",
    width: 1400,
    height: 728,
    alt: "Dasha and a fellow student walk past the gothic stone archways of Alderwick University",
  },
  /** Secondary frame: the close, candlelit encounter. */
  encounter: {
    src: "/image/series/alderwick-encounter.jpg",
    width: 1134,
    height: 636,
    alt: "Dasha and a fellow student face one another in close candlelight inside Alderwick University",
  },
} satisfies Record<string, SeriesStill>;

/* ── Title treatment & story introduction ─────────────────────────────────── */

export const SERIES = {
  eyebrow: "An Original Series by Dasha Day",
  /** Rendered as two stacked lines in the title lockup. */
  titleLines: ["Things I", "Shouldn't Say"],
  /** Flat title for alt text, aria labels and the hero teaser. */
  title: "Things I Shouldn't Say",
  genre: ["Dark Academia", "Gothic Romance", "Mystery"],
  tagline: "Some invitations change everything.",
  /** Caption printed under the dominant frame. */
  locationCaption: "Alderwick University · England, 1890s",
  intro: {
    heading: "Welcome to Alderwick",
    lead: "One invitation. An ancient university. A secret that was never meant to be discovered.",
    // This paragraph is also the series' schema.org description, so a spoiler
    // here does not stay on the page — it goes to search engines and link
    // previews. It says what the first episode shows and no further.
    body: "When Dasha arrives at Alderwick University, she expects an ordinary visit. Instead she finds a conductor she cannot account for, visions of rooms she is not standing in, and a university whose history has been carefully edited.",
  },
  /** Production slate printed beside the stills, like film-campaign credits. */
  credits: [
    { label: "Created by", value: "Dasha Day" },
    { label: "Format", value: "Original cinematic AI-produced series" },
    { label: "Setting", value: "Alderwick University, England, 1890s" },
    { label: "Inspired by", value: "The album Things I Shouldn't Say" },
  ],
  primaryCta: {
    label: "Watch Episode One",
    href: SERIES_LINKS.youtubeEpisodeOne,
  } satisfies SeriesCta,
  /** Straight to the chapter list, where each one says where to watch it. */
  allEpisodesCta: {
    label: "All Episodes",
    href: `${SERIES_ROUTE}#archives`,
  } satisfies SeriesCta,
  /** Printed under the buttons so the offer is unmistakable. */
  watchNote:
    "Episodes One and Two are free and in full on YouTube, in English. Three and Four are on Telegram, where members see every chapter first.",
  secondaryCta: {
    label: "Enter the Alderwick Society",
    href: SERIES_LINKS.membershipJoin,
  } satisfies SeriesCta,
} as const;

/* ── Hero teaser (inside the homepage hero) ───────────────────────────────── */

export const HERO_TEASER = {
  label: "Now Streaming · An Original Series",
  title: SERIES.title,
  cta: "Enter the World of Alderwick",
  /** Which still to preview. Any key of SERIES_STILLS. */
  still: "encounter",
} as const;

/* ── Chapters ─────────────────────────────────────────────────────────────── */

export type ReleaseMilestone = {
  /** ISO day — machine readable, drives the released/upcoming marker. */
  date: string;
  /** Exactly what visitors read. Timezone-independent by design. */
  label: string;
  /** What happens on that date. */
  note: string;
  /** Optional override; otherwise derived from `date`. */
  released?: boolean;
  /**
   * Set on milestones that put the episode in front of the general public.
   * Only these are ever promoted by the new-episode popup — members-only
   * premieres must stay `false`/absent so nothing unreleased is advertised.
   */
  isPublic?: boolean;
  /** Extra wording for a partial release, e.g. "Part One". */
  promoLabel?: string;
  /** Where the popup sends viewers; defaults to the Telegram channel. */
  watchHref?: string;
};

export type EpisodeStatus = "streaming" | "early-access" | "upcoming";

export type Episode = {
  /** Stable key, also used for list ordering. */
  id: string;
  /** "01", "02", … */
  number: string;
  /** Leave undefined until the official title is announced. */
  title?: string;
  status: EpisodeStatus;
  statusLabel: string;
  description?: string;
  /** Short availability note: runtime, language, where to watch. */
  availability?: string;
  /** A frame from the episode, shown beside its row. */
  still?: SeriesStill;
  schedule: ReleaseMilestone[];
  cta: SeriesCta;
};

/** Episode previews. Her own frames; the alt text describes only what is
 *  visible, so nothing about the story is given away by a screen reader. */
const preview = (n: string, alt: string): SeriesStill => ({
  src: `/image/series/episode-${n}.jpg`,
  width: 1200,
  height: 675,
  alt,
});

export const EPISODES: Episode[] = [
  {
    id: "ep-01",
    number: "01",
    title: "The Invitation",
    status: "streaming",
    statusLabel: "Now Streaming on YouTube",
    description:
      "Dasha arrives at Alderwick University for the first time, unaware that her invitation will lead her into a world of ancient secrets, unexpected connections, and a mysterious legend.",
    availability: "Full episode · 9 minutes · in English · free on YouTube",
    still: preview("01", "Dasha and a fellow student sit together in a candlelit Alderwick hall"),
    schedule: [
      {
        date: "2026-10-05",
        label: "5 October 2026",
        note: "Full episode released",
        isPublic: true,
      },
      {
        date: "2026-10-12",
        label: "12 October 2026",
        note: "Now on YouTube — full episode, in English",
        isPublic: true,
        watchHref: SERIES_LINKS.youtubeEpisodeOne,
      },
    ],
    cta: { label: "Watch on YouTube", href: SERIES_LINKS.youtubeEpisodeOne },
  },
  {
    id: "ep-02",
    number: "02",
    status: "streaming",
    statusLabel: "Now Streaming on YouTube",
    // Members saw it first, Telegram carried Part One on the 12th, and the
    // full episode reached YouTube on the 15th. All three stay in the
    // schedule — the order matters — but every link points at the video,
    // because that is where anyone arriving today can watch it without
    // joining anything.
    availability: "Full episode · 8 minutes · in English · free on YouTube",
    still: preview("02", "Three students at a breakfast table in a long hall of stained glass and portraits"),
    schedule: [
      {
        date: "2026-10-05",
        label: "5 October 2026",
        note: "Members premiere",
      },
      {
        date: "2026-10-12",
        label: "12 October 2026",
        note: "Part One — public on Telegram",
        isPublic: true,
        promoLabel: "Part One",
        watchHref: SERIES_LINKS.telegram,
      },
      {
        date: "2026-10-15",
        label: "15 October 2026",
        note: "Full episode on YouTube — in English",
        isPublic: true,
        watchHref: SERIES_LINKS.youtubeEpisodeTwo,
      },
    ],
    cta: { label: "Watch on YouTube", href: SERIES_LINKS.youtubeEpisodeTwo },
  },
  {
    id: "ep-03",
    number: "03",
    status: "streaming",
    statusLabel: "Now on Telegram",
    // Out on the channel, and only there: YouTube carries the first two
    // episodes and nothing further. An earlier version of this entry
    // announced a YouTube release for 19 November that never happened — the
    // milestone is gone rather than re-dated, because no date was given to
    // me and a guessed date on a public page is worse than an absent one.
    availability: "Full episode · in English · free on Telegram",
    still: preview("03", "A student in a scarf looks past Dasha in a stone courtyard"),
    schedule: [],
    cta: { label: "Watch on Telegram", href: SERIES_LINKS.telegram },
  },
  {
    id: "ep-04",
    number: "04",
    status: "streaming",
    statusLabel: "Now on Telegram",
    // Members saw it first, on 5 November. It has since been released
    // publicly, so the row no longer says "For Members" — Episode 06 is the
    // one members are ahead on now. The premiere stays in the schedule
    // without `isPublic`, which is what keeps a members-only date out of the
    // popup and the structured data.
    availability: "Full episode · in English · free on Telegram",
    still: preview("04", "Close on a gold filigree masquerade mask set with stones"),
    schedule: [
      {
        date: "2026-11-05",
        label: "5 November 2026",
        note: "Members premiere",
      },
    ],
    cta: { label: "Watch on Telegram", href: SERIES_LINKS.telegram },
  },
  {
    id: "ep-05",
    number: "05",
    status: "streaming",
    statusLabel: "Now on Telegram",
    // Out publicly on the channel. It carries no date because none was given
    // to me, and an invented one on a public page is worse than none.
    availability: "Full episode · in English · free on Telegram",
    still: preview("05", "Two characters face one another by candlelight in evening dress"),
    schedule: [],
    cta: { label: "Watch on Telegram", href: SERIES_LINKS.telegram },
  },
  {
    id: "ep-06",
    number: "06",
    status: "streaming",
    statusLabel: "Now on Telegram",
    // Finished. It came out in parts — Part One on a Monday, Part Two on the
    // Thursday — and closed with Part Three, "The Missing Girl". Episode 07
    // is the one running now.
    availability: "Full episode · in English · on Telegram",
    // No frame of its own yet: `preview("06")` would ask for an
    // episode-06.jpg that does not exist and the card would show a broken
    // picture. Until she sends a still, the card borrows an existing frame
    // from the series rather than inventing one.
    still: SERIES_STILLS.encounter,
    schedule: [],
    cta: { label: "Watch on Telegram", href: SERIES_LINKS.telegram },
  },
  {
    id: "ep-07",
    number: "07",
    status: "streaming",
    statusLabel: "Airing Now",
    // The chapter running now. Part One went out publicly on the channel on
    // 20 December; the whole twenty-two minutes is behind the membership.
    // Both facts come from her own announcement, and neither is softened:
    // someone arriving today can watch Part One without paying anything.
    description:
      "Dasha was getting ready for a romantic date with Gregory. But before she could meet him, she was abducted and brought to a mysterious forest, where a secret competition was about to begin.",
    availability: "Part One public · full 22-minute episode for members · in English · on Telegram",
    // No frame of its own yet. Borrowing rather than inventing, as with 06.
    still: SERIES_STILLS.arrival,
    schedule: [
      {
        date: "2026-12-20",
        label: "20 December 2026",
        note: "Part One — public on Telegram",
        isPublic: true,
        promoLabel: "Part One",
        watchHref: SERIES_LINKS.telegram,
      },
    ],
    cta: { label: "Watch on Telegram", href: SERIES_LINKS.telegram },
  },
  {
    id: "ep-08",
    number: "08",
    status: "early-access",
    statusLabel: "For Members",
    // Part One is in the private channel and nowhere else yet, so the row
    // leads to the membership rather than to Telegram — sending someone to a
    // channel that cannot show them the thing is worse than saying why.
    availability: "Part One · members' channel only",
    schedule: [
      {
        date: "2026-12-21",
        label: "21 December 2026",
        note: "Part One in the members' channel",
      },
    ],
    cta: { label: "Watch Early", href: SERIES_LINKS.membershipJoin },
  },
  /**
   * Add future chapters here, e.g.:
   * {
   *   id: "ep-05",
   *   number: "05",
   *   status: "upcoming",
   *   statusLabel: "Coming Soon",
   *   schedule: [
   *     { date: "2026-11-19", label: "19 November 2026", note: "Members premiere" },
   *     { date: "2026-11-26", label: "26 November 2026", note: "Public premiere", isPublic: true },
   *   ],
   *   cta: { label: "Watch Early", href: SERIES_LINKS.membershipJoin },
   * },
   *
   * `isPublic` is the one flag that matters: it is what the popup and the
   * structured data read. A members premiere must not carry it.
   */
];

/**
 * The Christmas special.
 *
 * Not a numbered chapter, so it stays out of EPISODES: that array feeds the
 * structured data, where `number` is parsed as an integer and anything else
 * becomes NaN in the markup search engines read.
 *
 * It is members-only, and the card says so before the button rather than
 * after it. Nothing here promises a public release, because none was
 * announced.
 */
export const CHRISTMAS_SPECIAL = {
  eyebrow: "Christmas special",
  title: "A Christmas to Remember",
  description:
    "Christmas has arrived at Alderwick, and Gregory has a very special surprise for Dasha. But behind the warmth of the Langford family estate, secrets are waiting to be uncovered.",
  availability: "Full special · members only · on Telegram",
  date: "2026-12-24",
  dateLabel: "24 December 2026",
  cta: { label: "Watch as a Member", href: SERIES_LINKS.membershipJoin },
} as const;

/**
 * The second series.
 *
 * Her own announcement calls it "a darker, stranger corner of the universe of
 * Things I Shouldn't Say", and the reel itself sends people to this site to
 * find out more — so arriving here and finding no mention of it was a gap,
 * not a choice.
 *
 * Episode 1 lives on Instagram and nowhere else. The button says Instagram
 * for the same reason the Telegram buttons say Telegram: nobody should
 * discover where a link goes by pressing it.
 *
 * Wording is taken from the episode's own caption rather than paraphrased.
 */
export const VEILBOUND = {
  eyebrow: "Also in this universe",
  title: "Veilbound",
  tagline: "London, 1890s",
  description:
    "Behind the veil of ordinary life, supernatural creatures lurk in the shadows. A whimsical gothic adventure of dark magic, peculiar creatures, dangerous secrets and unexpected alliances.",
  /** Said in her announcement; left in because it is the reason to care. */
  connection:
    "A darker corner of the same universe. If you know Alderwick, you may recognise a few connections.",
  availability: "Vertical series · Episode 1 out now · on Instagram",
  date: "2026-12-25",
  cta: {
    label: "Watch Episode 1 on Instagram",
    href: "https://www.instagram.com/reel/DhXwSGUSzWd/",
  },
} as const;

export const SCHEDULE = {
  heading: "The Chapters",
  subheading: "New parts every week — Monday and Thursday. Members watch first.",
} as const;

/* ── Membership ───────────────────────────────────────────────────────────── */

export const MEMBERSHIP = {
  eyebrow: "A Private Invitation",
  heading: "The Alderwick Society",
  quote: "Some secrets are revealed only to those who enter first.",
  description:
    "Watch new episodes before their public release, discover behind-the-scenes content, and follow the creation of the series.",
  price: "$8",
  priceInterval: "per month",
  benefits: [
    "Early access to full episodes",
    "Behind-the-scenes updates",
    "Sneak peeks of upcoming chapters",
  ],
  cta: { label: "Become a Member", href: SERIES_LINKS.membershipJoin } satisfies SeriesCta,
} as const;

/* ── Где смотреть ─────────────────────────────────────────────────────────
 *
 * Три двери в одном месте: бесплатное начало, продолжение и ранний
 * доступ. Тексты здесь, а не в разметке, потому что их показывают и
 * главная, и страница сериала.
 */

export const SERIES_BLURB = {
  heading: "Things I Shouldn't Say",
  byline: "An original series by DashaDay.",
  description:
    "Set within the mysterious world of Alderwick University, Things I " +
    "Shouldn't Say is a cinematic dark academia mystery exploring forbidden " +
    "secrets, complicated relationships, dangerous prophecies and secret " +
    "societies.",
  tagline: "Some secrets were never meant to be spoken.",
} as const;

export type WatchOption = {
  id: string;
  eyebrow: string;
  heading: string;
  body: string;
  cta: string;
  href: string;
  /** Дверь, которую продаём: своя подача, цена и ключ. */
  featured?: boolean;
};

/**
 * THE RHYTHM OF RELEASE.
 *
 * The chapters no longer arrive whole: each one comes in parts, on fixed
 * days, and members are ahead of the public on every one of them. This is the
 * single place that says so, because it is said on the homepage and again on
 * the series page and the two must never drift apart.
 */
export const RELEASE_RHYTHM = {
  heading: "New parts every week",
  /* Дни фиксированные — их называет она, не календарь. */
  parts: [
    { part: "Part 1", day: "Monday" },
    { part: "Part 2", day: "Thursday" },
  ],
  membersNote: "Members get early access to new episodes.",
} as const;

export const WHERE_TO_WATCH = {
  heading: "Where to watch",
  lead: "The story has only just begun.",
  intro:
    "The first two episodes of Things I Shouldn't Say are currently " +
    "available on YouTube. All subsequent publicly released episodes can be " +
    "watched on my official Telegram channel.",
  options: [
    {
      id: "youtube",
      eyebrow: "YouTube",
      heading: "Start the story",
      body: "Watch the first two episodes for free on YouTube.",
      cta: "Watch on YouTube",
      href: SERIES_LINKS.youtubeEpisodeOne,
    },
    {
      id: "telegram",
      eyebrow: "Telegram",
      heading: "Continue the story",
      body:
        "Watch the remaining publicly released episodes on my official " +
        "Telegram channel and stay updated with new releases.",
      cta: "Watch on Telegram",
      href: SERIES_LINKS.telegram,
    },
    {
      id: "membership",
      eyebrow: "Early access",
      heading: "Be the first to know what happens next.",
      body:
        "Why wait for the next public release? Unlock early access to new " +
        "episodes and experience the story before everyone else.",
      cta: "Become a member",
      href: SERIES_LINKS.membershipJoin,
      /* Эта дверь — главная: своя подача, цена и ключ. */
      featured: true,
    },
  ] as WatchOption[],
  /* Приватную ссылку не печатаем: доступ приходит с чеком. */
  /** Остальные площадки — одной фразой, чтобы обе страницы сказали одно. */
  clipsNote:
    "Short clips go up on Instagram, and members see each new part before " +
    "it is released publicly.",
  memberNote: "Already a member? Your access arrives with your Buy Me a Coffee receipt.",
} as const;

/* ── Follow the story ─────────────────────────────────────────────────────── */

export type FollowChannel = {
  name: "telegram" | "instagram" | "youtube";
  label: string;
  description: string;
  href: string;
};

export const FOLLOW = {
  heading: "Follow the Story",
  channels: [
    {
      name: "telegram",
      label: "Telegram",
      description: "Watch full episodes and receive updates",
      href: SERIES_LINKS.telegram,
    },
    {
      name: "instagram",
      label: "Instagram",
      description: "Watch episode clips and follow announcements",
      href: SERIES_LINKS.instagram,
    },
    {
      name: "youtube",
      label: "YouTube",
      description: "Watch full episodes in English, starting with The Invitation",
      href: SERIES_LINKS.youtube,
    },
  ] satisfies FollowChannel[],
} as const;

/* ── AI filmmaking guide ──────────────────────────────────────────────────── */

/**
 * THE COURSE.
 *
 * Longer than the guide and sold two ways, so the copy lives here rather
 * than inside the component: the section renders whatever this says, and a
 * change to the lesson list is a change to one array.
 *
 * No prices. The two Buy Me a Coffee pages set them, they differ by option,
 * and a number written here would be wrong the first time either moves.
 * Nothing here promises a result either — the lessons are described, the
 * outcomes are not.
 */
export const COURSE = {
  eyebrow: "The course",
  title: "AI Video Without the Slop: Direct Your Own Cinematic Scene",
  headline: "Make cinematic AI videos with a workflow you can actually repeat.",
  standfirst:
    "Build your idea, prepare your references, direct your scene and refine the result — step by step.",
  summary:
    "A practical, beginner-friendly course on planning, generating and refining cinematic AI scenes. It teaches creative direction and a repeatable workflow, not a pile of prompts to copy — using real examples from my own process and from Things I Shouldn't Say.",

  teaches: [
    "Develop an initial idea into a scene or short-video concept",
    "Know what to prepare before you generate a single image",
    "Build character references and hold visual consistency",
    "Build location references and keep a setting coherent",
    "Write a Show Bible, and understand what belongs in one",
    "Write and organise prompts for image and video generation",
    "Compare AI models and platforms, and pick tools per task",
    "Review a generation, find what is wrong, and refine it",
    "Combine generated clips into a finished video workflow",
  ],

  includes: [
    "A welcome video on how to use the materials",
    "The main theory lesson — about 1 hour 10 minutes, with real examples",
    "A bonus practical lesson: a fantasy video made from scratch",
    "A Show Bible example",
    "A designed step-by-step workbook",
    "Prompt examples for characters, locations and scenes",
    "Practical instructions to work alongside the lessons",
    "A guide to AI video platforms, prices and creator referral programmes",
  ],

  audience: [
    "Beginners who want a clear way into cinematic AI video",
    "Creators who have tried the tools and want more control and consistency",
    "Filmmakers and social media creators making short scenes, reels or story-led work",
    "Anyone building recurring characters and a visual world from one first idea",
  ],
  audienceNote: "No previous filmmaking experience is needed.",

  options: [
    {
      id: "self-paced",
      kicker: "Option one",
      name: "Self-Paced Course",
      blurb:
        "The complete course and every material, to work through independently at your own pace.",
      extras: [] as string[],
      cta: { label: "Get the Self-Paced Course", href: SERIES_LINKS.course },
      featured: false,
    },
    {
      id: "with-call",
      kicker: "Option two",
      name: "Course + 1:1 Feedback Call",
      blurb:
        "Everything in the Self-Paced Course, plus one private 45-minute online feedback call.",
      extras: [
        "Bring one project, assignment or work in progress",
        "We talk through what is working, what to improve, and the next practical step",
        "Feedback can cover the concept, references, prompts, continuity, model choice or results",
        "I email you within two business days to arrange it — have your time zone and a few dates ready, and send the project before we meet",
      ],
      cta: { label: "Get the Course + 1:1 Feedback", href: SERIES_LINKS.courseWithCall },
      featured: true,
    },
  ],

  callNote:
    "The call is feedback and guidance on one project. It does not include editing or producing the video for you.",
  accessNote:
    "Access to third-party AI platforms, subscriptions and generation credits is not included.",

  art: {
    src: "/image/series/ai-course-cover.webp",
    alt: "Title card of the course: AI Video Without the Slop, a first image-to-video walkthrough",
  },
} as const;

export const GUIDE = {
  heading: "Behind the Magic",
  question: "Ever wondered how an entire cinematic series can be created with AI?",
  guideTitle: "Create Your Own Film with AI",
  /** Straight from the guide's own page — no price here, it varies by tier. */
  subtitle: "A step-by-step guide to creating a realistic AI film or mini-series",
  cta: { label: "Get the Guide", href: SERIES_LINKS.guide } satisfies SeriesCta,
} as const;

/* ── Helpers ──────────────────────────────────────────────────────────────── */

/**
 * Has this milestone already happened? Compares ISO day strings against the
 * visitor's local calendar day — the printed `label` never changes, only the
 * small released/upcoming marker beside it.
 */
export function isMilestoneReleased(milestone: ReleaseMilestone, today = new Date()): boolean {
  if (typeof milestone.released === "boolean") return milestone.released;
  const localToday = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(
    today.getDate()
  ).padStart(2, "0")}`;
  return milestone.date <= localToday;
}

/* ── New-episode popup ────────────────────────────────────────────────────── */

/**
 * The homepage announcement. Everything about how it looks, what it says and
 * how often it appears is set here.
 *
 * What it promotes is NOT set here — it is derived from EPISODES, so adding a
 * chapter with an `isPublic` milestone is enough for the popup to start
 * promoting it on that date. See `getLatestPublicRelease`.
 *
 * To preview it at any time, open the homepage with `?popup=1` — that ignores
 * both the 7-day dismissal and the editor-preview check.
 */
export const EPISODE_POPUP = {
  /** Flip to false to retire the popup without removing the code. */
  enabled: true,
  /** How long after the homepage settles before it appears. */
  delayMs: 2000,
  /** A dismissal silences this release for this many days. */
  dismissDays: 7,
  /** localStorage key holding `{ releaseId, dismissedAt }`. */
  storageKey: "dashaday:episode-popup",
  /** Banner image — any key of SERIES_STILLS. */
  still: "arrival",
  eyebrow: "An Original Series by Dasha Day",
  title: SERIES.title,
  badge: "New Episode",
  description: "Your invitation to Alderwick awaits. Discover the mystery.",
  primaryCta: { label: "Watch the New Episode", href: SERIES_LINKS.telegram } satisfies SeriesCta,
  secondaryCta: {
    label: "Explore the Series",
    href: `${SITE_URL}${SERIES_ROUTE}`,
  } satisfies SeriesCta,
} as const;

export type PublicRelease = {
  /** Stable id for this exact release — also the dismissal key. */
  id: string;
  /** ISO UK release day. */
  date: string;
  episodeNumber: string;
  /** What the popup calls it, e.g. "The Invitation" or "Episode 02 — Part One". */
  title: string;
  watchHref: string;
  /** Runtime / language / platform, when the episode declares one. */
  availability?: string;
};

/**
 * Today's date in the UK, as `YYYY-MM-DD`.
 *
 * Release dates are announced as UK dates, so every visitor must be judged
 * against the London calendar — otherwise someone in Auckland would see a new
 * episode advertised half a day early, and someone in Los Angeles half a day
 * late.
 */
export function ukToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/London" }).format(now);
}

/**
 * The newest episode (or part) that is genuinely out in public, or null while
 * nothing has been released yet. Members-only premieres are never returned, so
 * the popup cannot advertise something the public cannot watch.
 */
/**
 * THE PART THAT IS OUT NOW.
 *
 * `getLatestPublicRelease` walks the schedule and finds the newest dated
 * public milestone. That works while chapters arrive whole and dated; it
 * cannot describe Episode 06, which arrives in parts whose dates were never
 * given to me. So the current part is named here, by hand, and the function
 * below prefers it.
 *
 * `date` is not a release date and is never shown to anyone: it is the
 * ordering key and the popup's dismissal key, nothing more. The href is the
 * Telegram channel, not a direct link to the part, because no direct link to
 * it exists in this project — and a fabricated one would send viewers
 * nowhere. Every button carrying it therefore says Telegram out loud.
 *
 * When the next part lands, change `title` and `date` here and the hero, the
 * popup, the homepage panel and the series page all follow.
 */
export const LATEST_PART = {
  episodeNumber: "07",
  /** Как её называют вслух: «Эпизод 7, часть 1». */
  episode: "Episode 7",
  part: "Part 1",
  /** Her announcement gave this part no title, so the page shows none.
   *  An invented one would read as canon to anybody arriving cold. */
  partTitle: undefined as string | undefined,
  /** Ordering/dismissal key only — see above. Not a release date. */
  date: "2026-12-20",
  watchHref: SERIES_LINKS.telegram,
  /** Said on every button that leads there, so no one is surprised. */
  watchLabel: "Watch on Telegram",
  availability: "Part 1 of Episode 7 · in English · on Telegram",
} as const;

export function getLatestPublicRelease(now = new Date()): PublicRelease | null {
  /* Названная вручную часть идёт первой: расписание не знает ни её даты,
     ни того, что глава выходит кусками. */
  if (LATEST_PART) {
    return {
      id: `ep-${LATEST_PART.episodeNumber}@${LATEST_PART.date}`,
      date: LATEST_PART.date,
      episodeNumber: LATEST_PART.episodeNumber,
      title: `${LATEST_PART.episode}, ${LATEST_PART.part} — ${LATEST_PART.partTitle}`,
      watchHref: LATEST_PART.watchHref,
      availability: LATEST_PART.availability,
    };
  }

  const today = ukToday(now);
  let latest: PublicRelease | null = null;

  for (const episode of EPISODES) {
    for (const milestone of episode.schedule) {
      if (!milestone.isPublic || milestone.date > today) continue;

      const base = episode.title ?? `Episode ${episode.number}`;
      const candidate: PublicRelease = {
        id: `${episode.id}@${milestone.date}`,
        date: milestone.date,
        episodeNumber: episode.number,
        title: milestone.promoLabel ? `${base} — ${milestone.promoLabel}` : base,
        watchHref: milestone.watchHref ?? EPISODE_POPUP.primaryCta.href,
        availability: episode.availability,
      };

      // Strictly greater, so when two releases share a day the earlier entry
      // in EPISODES keeps the slot. That is deliberate: it leaves the choice
      // of which one to headline in the hands of whoever orders this list.
      if (!latest || candidate.date > latest.date) latest = candidate;
    }
  }

  return latest;
}

/**
 * Episodes that are genuinely out in public, each with the date it became
 * available. Drives the search-engine structured data, so nothing unreleased
 * is ever described as published.
 */
export function getPublishedEpisodes(now = new Date()): Array<{
  episode: Episode;
  datePublished: string;
  watchHref: string;
}> {
  const today = ukToday(now);

  return EPISODES.flatMap((episode) => {
    const live = episode.schedule
      .filter((m) => m.isPublic && m.date <= today)
      .sort((a, b) => a.date.localeCompare(b.date));
    if (!live.length) return [];
    // Earliest public date is when it came out; the most recent milestone
    // holds the best place to watch it today.
    const newest = live[live.length - 1];
    return [
      {
        episode,
        datePublished: live[0].date,
        watchHref: newest.watchHref ?? episode.cta.href,
      },
    ];
  });
}

/**
 * UPDATES — the running log on /things-i-shouldnt-say.
 *
 * Newest first. Add an entry whenever something happens: an episode lands, a
 * date moves, behind-the-scenes goes out. `link` is optional; when present the
 * card becomes clickable.
 */
export type SeriesUpdate = {
  date: string;        // ISO day, for <time> and sorting
  label: string;       // what the reader sees
  title: string;
  body: string;
  link?: SeriesCta;
};

export const SERIES_UPDATES: SeriesUpdate[] = [
  {
    date: "2026-10-15",
    label: "15 October 2026",
    title: "Chapter Two is on YouTube",
    body:
      "The second chapter is now free and in full on YouTube, in English. " +
      "Chapters three and four are with members on Telegram, where every " +
      "episode lands first.",
    link: { label: "Watch on YouTube", href: SERIES_LINKS.youtubeEpisodeTwo },
  },
  {
    date: "2026-10-12",
    label: "12 October 2026",
    title: "Chapter Two is out on Telegram",
    body:
      "Part One of the second chapter is up on Telegram, where public episodes " +
      "land first. Members see each one before its public release. The YouTube " +
      "release follows later.",
    link: { label: "Watch on Telegram", href: SERIES_LINKS.telegram },
  },
  {
    // The chapter opened on 5 October; YouTube came a week later. This entry
    // carries the YouTube link, so it has to be dated to the YouTube
    // premiere — at 5 October it was telling readers the episode was on a
    // platform it had not reached yet. The 5 October opening is still on the
    // chapter's own release history below the playbill.
    date: "2026-10-12",
    label: "12 October 2026",
    title: "Chapter One: The Invitation",
    body:
      "Dasha arrives at Alderwick for the first time. The full episode is now " +
      "free and in English on YouTube.",
    link: { label: "Watch on YouTube", href: SERIES_LINKS.youtubeEpisodeOne },
  },
];
