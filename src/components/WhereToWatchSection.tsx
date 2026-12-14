import { motion, useReducedMotion } from "framer-motion";
import { KeyRound } from "lucide-react";

import { MEMBERSHIP, RELEASE_RHYTHM, WHERE_TO_WATCH } from "@/data/series";

/**
 * WHERE TO WATCH.
 *
 * Three doors in one place: the free opening on YouTube, the public
 * continuation on Telegram, and early access for members. Copy and
 * destinations come from WHERE_TO_WATCH in data/series.ts, so the
 * homepage and the series page always tell the same story.
 *
 * The membership door is the one being sold, so it carries the key, the
 * price and a warmer frame — without becoming a pricing card.
 */
const WhereToWatchSection = () => {
  const reduced = useReducedMotion();

  const appear = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-70px" },
    transition: { duration: 0.65, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="where-to-watch" className="dd-watch">
      <div className="dd-watch-inner">
        <motion.p {...appear(0)} className="dd-watch-eyebrow">
          {WHERE_TO_WATCH.heading}
        </motion.p>

        <motion.h2 {...appear(0.05)} className="dd-watch-lead">
          {WHERE_TO_WATCH.lead}
        </motion.h2>

        <motion.p {...appear(0.1)} className="dd-watch-intro">
          {WHERE_TO_WATCH.intro} {WHERE_TO_WATCH.clipsNote}
        </motion.p>

        {/* Ритм выхода — из тех же данных, что и страница сериала. */}
        <motion.p {...appear(0.12)} className="dd-watch-rhythm">
          {RELEASE_RHYTHM.heading} ·{" "}
          {RELEASE_RHYTHM.parts.map((part) => `${part.part} ${part.day}`).join(" · ")}
        </motion.p>

        <div className="dd-watch-grid">
          {WHERE_TO_WATCH.options.map((o, i) => (
            <motion.a
              key={o.id}
              {...appear(0.15 + i * 0.07)}
              href={o.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`dd-door ${o.featured ? "dd-door--featured" : ""}`}
            >
              {o.featured ? (
                <KeyRound className="dd-door-key" strokeWidth={1.3} aria-hidden />
              ) : null}

              <span className="dd-door-eyebrow">{o.eyebrow}</span>
              <span className="dd-door-heading">{o.heading}</span>
              <span className="dd-door-body">{o.body}</span>

              {o.featured ? (
                <span className="dd-door-price">
                  <span className="dd-door-figure">{MEMBERSHIP.price}</span>
                  <span className="dd-door-interval">{MEMBERSHIP.priceInterval}</span>
                </span>
              ) : null}

              <span className="dd-door-cta">{o.cta}</span>
            </motion.a>
          ))}
        </div>

        <motion.p {...appear(0.4)} className="dd-watch-note">
          {WHERE_TO_WATCH.memberNote}
        </motion.p>
      </div>
    </section>
  );
};

export default WhereToWatchSection;
