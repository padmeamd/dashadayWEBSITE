import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Lock } from "lucide-react";

import {
  EPISODES,
  MEMBERSHIP,
  SERIES_BLURB,
  SERIES_LINKS,
  SERIES_ROUTE,
  getLatestPublicRelease,
} from "@/data/series";

/**
 * THE SERIES, ON THE DOORSTEP.
 *
 * A storefront, not a catalogue: the newest chapter, what it costs to
 * watch it, and two doors — straight to the episode, or to the page that
 * holds all of them. The full list, the characters and the world live on
 * the series page and stay there; repeating them here would only make
 * two pages that each say half of it.
 *
 * The episode is read from EPISODES, so a new chapter moves this section
 * on its own.
 */

/** Какие главы уже можно смотреть бесплатно — по данным, не руками. */
const freeCount = EPISODES.filter((e) => e.status === "streaming").length;

/** Есть ли глава, доступная пока только участникам. */
const earlyAccess = EPISODES.find((e) => e.status === "early-access");

const FeaturedSeries = () => {
  const reduced = useReducedMotion();
  const latest = getLatestPublicRelease();

  const appear = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.7, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="featured-series" className="dd-feature">
      <div className="dd-feature-inner">
        {/* ── Афиша ─────────────────────────────────────────────────── */}
        <motion.div {...appear(0)} className="dd-feature-art">
          <img
            src="/image/series/episode-02.jpg"
            width={1280}
            height={720}
            alt="A still from Things I Shouldn't Say"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          {latest ? <span className="dd-feature-badge">New episode</span> : null}
        </motion.div>

        {/* ── Что это и куда идти ───────────────────────────────────── */}
        <div className="dd-feature-copy">
          <motion.p {...appear(0.05)} className="dd-feature-eyebrow">
            The original series
          </motion.p>

          <motion.h2 {...appear(0.1)} className="dd-feature-title">
            Things I Shouldn&apos;t Say
          </motion.h2>

          <motion.p {...appear(0.12)} className="dd-feature-byline">
            {SERIES_BLURB.byline}
          </motion.p>

          <motion.p {...appear(0.15)} className="dd-feature-text">
            {SERIES_BLURB.description}
          </motion.p>

          <motion.p {...appear(0.18)} className="dd-feature-tagline">
            {SERIES_BLURB.tagline}
          </motion.p>

          {latest ? (
            <motion.div {...appear(0.2)} className="dd-feature-latest">
              <span className="dd-feature-latest-label">Latest chapter</span>
              <span className="dd-feature-latest-title">{latest.title}</span>
              {latest.availability ? (
                <span className="dd-feature-latest-meta">{latest.availability}</span>
              ) : null}
            </motion.div>
          ) : null}

          <motion.div {...appear(0.25)} className="dd-feature-actions">
            {latest?.watchHref ? (
              <a
                href={latest.watchHref}
                target="_blank"
                rel="noopener noreferrer"
                className="dd-btn dd-btn--gold"
              >
                Watch now
              </a>
            ) : (
              <Link to={SERIES_ROUTE} className="dd-btn dd-btn--gold">
                Watch now
              </Link>
            )}
            <Link to={SERIES_ROUTE} className="dd-btn">
              View all episodes
            </Link>
          </motion.div>

          <motion.p {...appear(0.3)} className="dd-feature-free">
            {freeCount === 1
              ? "One chapter is free to watch in full."
              : `${freeCount} chapters are free to watch in full.`}
          </motion.p>

          {/* Приглашение к членству — по делу, рядом с той главой, что
              пока закрыта, а не общим баннером. */}
          {earlyAccess ? (
            <motion.aside {...appear(0.35)} className="dd-feature-member">
              <Lock className="dd-feature-lock" strokeWidth={1.4} aria-hidden />
              <span>
                <span className="dd-feature-member-line">
                  The story continues behind the curtain.
                </span>
                <span className="dd-feature-member-note">
                  Members watch {earlyAccess.title ?? `Episode ${earlyAccess.number}`} first
                  — {MEMBERSHIP.price} {MEMBERSHIP.priceInterval}.
                </span>
              </span>
              <a
                href={SERIES_LINKS.membership}
                target="_blank"
                rel="noopener noreferrer"
                className="dd-feature-member-cta"
              >
                Join
              </a>
            </motion.aside>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default FeaturedSeries;
