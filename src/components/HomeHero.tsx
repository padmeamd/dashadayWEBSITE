import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import { SOCIAL_LINKS } from "@/config/site";
import { SERIES_ROUTE } from "@/data/series";

/**
 * THE OPENING STAGE.
 *
 * A paper theatre, and Dasha Day standing in it. The first screen says who
 * she is before it says what she has made: the wordmark, the three words
 * under it, and two ways in — the music and the series. The series gets a
 * quiet line of its own rather than the whole stage, because the homepage
 * belongs to the artist and Alderwick is one of her rooms.
 *
 * Every piece is one of the supplied assets at its own proportions. The
 * backdrop is a painted stage, so the type sits on a scrim rather than on
 * the painting: dark enough to read against, light enough that the scenery
 * is still there.
 */

const HomeHero = () => {
  const reduced = useReducedMotion();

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

      {/* Paper clouds along the top, the sun and crescent hung above the
          stage: set pieces, kept away from the type. */}
      <img
        src="/image/home/clouds.webp"
        width={1600}
        height={500}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 w-full opacity-60"
      />
      <motion.img
        src="/image/home/sun-moon.webp"
        width={700}
        height={477}
        alt=""
        aria-hidden
        className="pointer-events-none absolute right-[4%] top-[12%] w-24 opacity-85 sm:w-32 lg:right-[8%] lg:w-40"
        animate={reduced ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pb-24 pt-28 sm:px-8 sm:pb-28 sm:pt-32">
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* ── Who she is ──────────────────────────────────────────── */}
          <div className="text-center lg:text-left">
            {/* The wordmark carries the name; the h1 says it again for
                anyone the picture does not reach. */}
            <h1 className="sr-only">Dasha Day — artist, musician and filmmaker</h1>
            <motion.img
              {...rise(0)}
              src="/image/home/wordmark.webp"
              width={1100}
              height={562}
              alt=""
              aria-hidden
              className="mx-auto w-[min(21rem,78vw)] lg:mx-0 lg:w-[26rem]"
            />

            <motion.p
              {...rise(0.15)}
              className="dd-hero-kicker mt-5"
            >
              Artist · Musician · Filmmaker
            </motion.p>

            <motion.div
              {...rise(0.3)}
              className="mt-9 flex flex-col items-center gap-3 sm:flex-row sm:gap-4 lg:justify-start"
            >
              <Link to="/music" className="dd-btn dd-btn--gold">
                Explore my music
              </Link>
              <Link to={SERIES_ROUTE} className="dd-btn">
                Watch my series
              </Link>
            </motion.div>

            {/* The series, as an aside rather than a second headline. */}
            <motion.p {...rise(0.45)} className="mt-7 text-center lg:text-left">
              <Link to={SERIES_ROUTE} className="dd-hero-teaser">
                <span className="dd-hero-teaser-eyebrow">The original series</span>
                <span className="dd-hero-teaser-title">Things I Shouldn&apos;t Say</span>
                <span className="dd-hero-teaser-line">
                  A dark academia mystery at Alderwick University →
                </span>
              </Link>
            </motion.p>
          </div>

          {/* ── On stage ────────────────────────────────────────────── */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: reduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto hidden w-[min(18rem,60vw)] lg:block lg:w-full lg:max-w-[20rem]"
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

        {/* ── Where else to find her ─────────────────────────────────── */}
        <motion.ul {...rise(0.6)} className="mt-12 flex flex-wrap justify-center gap-x-7 gap-y-3 lg:justify-start">
          {SOCIAL_LINKS.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                className="dd-social"
              >
                {s.label}
              </a>
            </li>
          ))}
        </motion.ul>
      </div>

      {/* The scalloped paper edge closes the stage and hands over to the
          next section. */}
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
