import type { MouseEvent } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import { SERIES_ROUTE } from "@/data/series";

/**
 * THE OPENING STAGE.
 *
 * Navigation across the top, her name and the ways in on the left, Dasha on
 * the right inside the paper theatre. The series is an aside, not the
 * headline: the homepage belongs to the artist and Alderwick is one of her
 * rooms.
 *
 * Four of the set pieces are doors rather than ornament. Each is a real link
 * to somewhere that already exists — the eye to the series, the vinyl to the
 * music, the camera to the videos, the sun and crescent to the biography —
 * and each is a button-sized target with a label that appears on hover and
 * on keyboard focus. They sit at the edges of the set, clear of the
 * navigation, the wordmark, the copy, the buttons and Dasha herself.
 *
 * On a phone they leave the scenery and become a row under the buttons,
 * where there is room to read and to hit them.
 */

/** Props that are doors. Routes and anchors that already exist.
    `kind` says whether a prop leads to another page or to a section of
    this one — a section needs scrolling, a route needs the router. */
const PROPS = [
  {
    id: "series",
    to: SERIES_ROUTE,
    kind: "route" as const,
    img: "/image/home/eye.webp",
    w: 700,
    h: 476,
    label: "Enter the series",
    /* Centre of the upper arch, above the stage and below the header. */
    place: "left-1/2 top-[13%] w-16 -translate-x-1/2 sm:w-20 lg:w-24",
  },
  {
    id: "about",
    to: "#about",
    kind: "section" as const,
    img: "/image/home/sun-moon.webp",
    w: 700,
    h: 477,
    label: "About Dasha",
    /* To the right of Dasha, hung in the set. */
    place: "right-[3%] top-[22%] w-14 sm:w-16 lg:w-20",
  },
  {
    id: "music",
    to: "#music",
    kind: "section" as const,
    img: "/image/home/vinyl.webp",
    w: 700,
    h: 712,
    label: "Listen to my music",
    /* Lower-left foreground, below the buttons and outside the text. */
    place: "left-[6%] bottom-[4%] w-14 sm:w-16 lg:w-20",
  },
  {
    id: "videos",
    to: "#videos",
    kind: "section" as const,
    img: "/image/home/camera.webp",
    w: 700,
    h: 706,
    label: "Watch my films",
    /* Lower-right foreground, to the side of Dasha and clear of her. */
    place: "right-[5%] bottom-[6%] w-14 sm:w-16 lg:w-20",
  },
] as const;

const HomeHero = () => {
  const reduced = useReducedMotion();

  /* The same behaviour the header uses for its section links: the anchor
     stays a real anchor, and the click scrolls rather than jumping. */
  const toSection = (hash: string) => (e: MouseEvent) => {
    const target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  const rise = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section className="dd-hero relative isolate overflow-hidden">
      {/* ── The painted stage ─────────────────────────────────────────── */}
      <div aria-hidden className="absolute inset-0">
        <img
          src="/image/home/stage.webp"
          width={1600}
          height={900}
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="dd-hero-scrim" />
      </div>

      <img
        src="/image/home/clouds.webp"
        width={1600}
        height={500}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 w-full opacity-55"
      />

      {/* ── The props, on the set, for pointers ───────────────────────── */}
      {PROPS.map((p) =>
        p.kind === "section" ? (
          <a
            key={p.id}
            href={p.to}
            onClick={toSection(p.to)}
            aria-label={p.label}
            className={`dd-prop absolute z-20 hidden lg:block ${p.place}`}
          >
            <img src={p.img} width={p.w} height={p.h} alt="" aria-hidden className="dd-prop-art w-full" />
            <span className="dd-prop-label">{p.label}</span>
          </a>
        ) : (
        <Link
          key={p.id}
          to={p.to}
          aria-label={p.label}
          className={`dd-prop absolute z-20 hidden lg:block ${p.place}`}
        >
          <img src={p.img} width={p.w} height={p.h} alt="" aria-hidden className="dd-prop-art w-full" />
          <span className="dd-prop-label">{p.label}</span>
        </Link>
        )
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-24 pt-10 sm:px-8 sm:pb-28 sm:pt-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
          {/* ── Left: who she is, and the ways in ───────────────────── */}
          <div className="text-center lg:text-left">
            <h1 className="sr-only">Dasha Day — artist, musician and filmmaker</h1>
            <motion.img
              {...rise(0)}
              src="/image/home/wordmark.webp"
              width={1100}
              height={562}
              alt=""
              aria-hidden
              className="mx-auto w-[min(17rem,66vw)] lg:mx-0 lg:w-[22rem]"
            />

            <motion.p {...rise(0.15)} className="dd-hero-kicker mt-4">
              Artist · Musician · Filmmaker
            </motion.p>

            <motion.div
              {...rise(0.3)}
              className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:gap-4 lg:justify-start"
            >
              <a href="#music" onClick={toSection("#music")} className="dd-btn dd-btn--gold">
                Explore my music
              </a>
              <Link to={SERIES_ROUTE} className="dd-btn">
                Watch my series
              </Link>
            </motion.div>

            <motion.p {...rise(0.45)} className="mt-6">
              <Link to={SERIES_ROUTE} className="dd-hero-teaser">
                <span className="dd-hero-teaser-eyebrow">The original series</span>
                <span className="dd-hero-teaser-title">Things I Shouldn&apos;t Say</span>
                <span className="dd-hero-teaser-line">
                  A dark academia mystery at Alderwick University →
                </span>
              </Link>
            </motion.p>

            {/* On a phone the props come off the set and line up here, where
                they have room to be read and hit. */}
            <motion.ul {...rise(0.55)} className="mt-8 grid grid-cols-4 gap-2 lg:hidden">
              {PROPS.map((p) => (
                <li key={p.id}>
                  {p.kind === "section" ? (
                    <a href={p.to} onClick={toSection(p.to)} aria-label={p.label} className="dd-prop-tile">
                      <img src={p.img} width={p.w} height={p.h} alt="" aria-hidden className="h-9 w-auto" />
                      <span className="dd-prop-tile-label">{p.label.split(" ").slice(-1)[0]}</span>
                    </a>
                  ) : (
                    <Link to={p.to} aria-label={p.label} className="dd-prop-tile">
                      <img src={p.img} width={p.w} height={p.h} alt="" aria-hidden className="h-9 w-auto" />
                      <span className="dd-prop-tile-label">{p.label.split(" ").slice(-1)[0]}</span>
                    </Link>
                  )}
                </li>
              ))}
            </motion.ul>
          </div>

          {/* ── Right: on stage ─────────────────────────────────────── */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: reduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-[min(15rem,52vw)] sm:w-[min(17rem,46vw)] lg:w-full lg:max-w-[19rem]"
          >
            <img
              src="/image/home/stance.webp"
              width={900}
              height={1435}
              alt="Dasha Day on stage in a rhinestone dress, holding a microphone stand"
              className="w-full drop-shadow-[0_24px_40px_rgba(0,0,0,0.55)]"
            />
          </motion.div>
        </div>
      </div>

      <img
        src="/image/home/stage-edge.webp"
        width={1600}
        height={508}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full"
      />
    </section>
  );
};

export default HomeHero;
