import { motion, useReducedMotion } from "framer-motion";

import { GUIDE, SERIES_LINKS } from "@/data/series";

/**
 * BEHIND THE MAGIC.
 *
 * The series is the demonstration; this is the lesson. Wording and
 * destination come from GUIDE in data/series.ts — no price here, because
 * the guide's own page sets it by tier and inventing one would be worse
 * than leaving it to the checkout.
 */
const GuideSection = () => {
  const reduced = useReducedMotion();

  const appear = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.7, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="ai-guide" className="dd-guide">
      <div className="dd-guide-inner">
        <motion.div {...appear(0)} className="dd-guide-art">
          <img
            src="/image/series/alderwick-hall.jpg"
            width={1280}
            height={720}
            alt="A frame from Things I Shouldn't Say, made with AI filmmaking tools"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <div>
          <motion.p {...appear(0.05)} className="dd-guide-eyebrow">
            {GUIDE.heading}
          </motion.p>

          <motion.h2 {...appear(0.1)} className="dd-guide-title">
            {GUIDE.guideTitle}
          </motion.h2>

          <motion.p {...appear(0.15)} className="dd-guide-question">
            {GUIDE.question}
          </motion.p>

          <motion.p {...appear(0.2)} className="dd-guide-sub">
            {GUIDE.subtitle}
          </motion.p>

          <motion.div {...appear(0.25)} className="dd-guide-actions">
            <a
              href={SERIES_LINKS.guide}
              target="_blank"
              rel="noopener noreferrer"
              className="dd-btn dd-btn--gold"
            >
              {GUIDE.cta.label}
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GuideSection;
