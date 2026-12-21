import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Lock } from "lucide-react";

import {
  MEMBERSHIP,
  RELEASE_RHYTHM,
  SERIES_BLURB,
  SERIES_LINKS,
  SERIES_ROUTE,
  WHERE_TO_WATCH,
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

          {/* Обе двери ведут на страницу сериала, а не на канал: там и
              последняя часть, и расписание, и то, где лежит остальное.
              Кнопка, уводившая прямо в Telegram, бросала человека в ленту
              канала, не объяснив ни порядка, ни того, что он там увидит. */}
          <motion.div {...appear(0.25)} className="dd-feature-actions">
            <Link to={SERIES_ROUTE} className="dd-btn dd-btn--gold">
              Watch the latest part
            </Link>
            <Link to={SERIES_ROUTE} className="dd-btn">
              Explore the series
            </Link>
          </motion.div>

          {/* Считать «главы со статусом streaming» было нельзя: шестая
              выходит частями, и счётчик обещал целую главу там, где её
              ещё нет. Теперь здесь то же, что и на странице сериала —
              по площадкам, а не по числу. */}
          <motion.p {...appear(0.3)} className="dd-feature-free">
            {WHERE_TO_WATCH.intro}
          </motion.p>

          {/* Приглашение к членству стояло на том, что какая-то глава
              закрыта. Закрытых глав больше нет — вперёд идут части, и
              ранний доступ теперь к ним. */}
          <motion.aside {...appear(0.35)} className="dd-feature-member">
            <Lock className="dd-feature-lock" strokeWidth={1.4} aria-hidden />
            <span>
              <span className="dd-feature-member-line">
                {RELEASE_RHYTHM.heading}.
              </span>
              <span className="dd-feature-member-note">
                {RELEASE_RHYTHM.membersNote} {MEMBERSHIP.price}{" "}
                {MEMBERSHIP.priceInterval}.
              </span>
            </span>
            <a
              href={SERIES_LINKS.membershipJoin}
              target="_blank"
              rel="noopener noreferrer"
              className="dd-feature-member-cta"
            >
              Join
            </a>
          </motion.aside>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSeries;
