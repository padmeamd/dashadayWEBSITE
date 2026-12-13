import { motion, useReducedMotion } from "framer-motion";
import { Check, ArrowUpRight } from "lucide-react";

import { COURSE } from "@/data/series";

/**
 * THE COURSE, in full, on the page.
 *
 * Everything a buyer needs to choose is here — what it teaches, what is in
 * the box, who it suits, and the two ways to buy — because the brief asks
 * for the whole thing on the homepage rather than behind a popup.
 *
 * Copy comes from COURSE in data/series.ts. The two Buy Me a Coffee links
 * are the only destinations; prices are deliberately absent, since each
 * product page sets its own and a number repeated here would go stale.
 *
 * The two option cards are a grid, not a carousel: a buyer comparing two
 * things wants them side by side, and on a phone they stack in the order
 * that reads best — the cheaper, simpler one first.
 */
const CourseSection = () => {
  const reduced = useReducedMotion();

  const appear = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: {
      duration: 0.7,
      delay: reduced ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  });

  return (
    <section id="ai-course" className="dd-course" aria-labelledby="dd-course-heading">
      <div className="dd-course-inner">
        <header className="dd-course-head">
          <motion.p {...appear(0)} className="dd-course-eyebrow">
            {COURSE.eyebrow}
          </motion.p>

          <motion.h2 {...appear(0.05)} id="dd-course-heading" className="dd-course-headline">
            {COURSE.headline}
          </motion.h2>

          <motion.p {...appear(0.1)} className="dd-course-standfirst">
            {COURSE.standfirst}
          </motion.p>

          <motion.p {...appear(0.15)} className="dd-course-name">
            {COURSE.title}
          </motion.p>
        </header>

        <motion.div {...appear(0.2)} className="dd-course-art">
          <img
            src={COURSE.art.src}
            width={1280}
            height={720}
            alt={COURSE.art.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <motion.p {...appear(0.25)} className="dd-course-summary">
          {COURSE.summary}
        </motion.p>

        <div className="dd-course-cols">
          <motion.div {...appear(0.3)}>
            <h3 className="dd-course-subhead">What you will learn</h3>
            <ul className="dd-course-list">
              {COURSE.teaches.map((item) => (
                <li key={item}>
                  <Check className="dd-course-tick" strokeWidth={1.5} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div {...appear(0.35)}>
            <h3 className="dd-course-subhead">What is included</h3>
            <ul className="dd-course-list">
              {COURSE.includes.map((item) => (
                <li key={item}>
                  <Check className="dd-course-tick" strokeWidth={1.5} aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        <motion.div {...appear(0.4)} className="dd-course-audience">
          <h3 className="dd-course-subhead">Who this course is for</h3>
          <ul className="dd-course-audience-list">
            {COURSE.audience.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="dd-course-note">{COURSE.audienceNote}</p>
        </motion.div>

        <div className="dd-course-options">
          {COURSE.options.map((opt, n) => (
            <motion.article
              key={opt.id}
              {...appear(0.45 + n * 0.05)}
              className={`dd-course-card${opt.featured ? " dd-course-card--featured" : ""}`}
            >
              <p className="dd-course-kicker">{opt.kicker}</p>
              <h3 className="dd-course-card-name">{opt.name}</h3>
              <p className="dd-course-card-blurb">{opt.blurb}</p>

              {opt.extras.length > 0 && (
                <ul className="dd-course-extras">
                  {opt.extras.map((e) => (
                    <li key={e}>
                      <Check className="dd-course-tick" strokeWidth={1.5} aria-hidden />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              )}

              <a
                href={opt.cta.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`dd-btn${opt.featured ? " dd-btn--gold" : ""} dd-course-cta`}
              >
                {opt.cta.label}
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
              </a>

              {opt.featured && <p className="dd-course-fineprint">{COURSE.callNote}</p>}
            </motion.article>
          ))}
        </div>

        <motion.p {...appear(0.6)} className="dd-course-access">
          {COURSE.accessNote}
        </motion.p>
      </div>
    </section>
  );
};

export default CourseSection;
