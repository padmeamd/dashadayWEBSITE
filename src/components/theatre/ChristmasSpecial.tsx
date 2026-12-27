import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { CHRISTMAS_SPECIAL } from "@/data/series";

/**
 * The special that sits outside the numbering.
 *
 * It follows the chapter list rather than joining it: it has no episode
 * number, and the list is also what feeds the structured data, where a
 * non-numeric number would read as NaN.
 *
 * The members-only line comes before the button, not after. Someone who
 * cannot watch it should learn that from the card, not from the checkout.
 */
const ChristmasSpecial = () => {
  const reduced = useReducedMotion();

  return (
    <section className="px-4 pb-16 sm:px-8" aria-labelledby="tf-special">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        className="mx-auto max-w-2xl border px-6 py-9 sm:px-9 sm:py-10"
        style={{
          borderColor: "var(--tf-gold-faint)",
          background: "linear-gradient(rgba(233,221,198,0.05), rgba(87,33,45,0.09))",
        }}
      >
        <p className="tf-label">{CHRISTMAS_SPECIAL.eyebrow}</p>

        <h3
          id="tf-special"
          className="tf-display mt-4 text-2xl uppercase tracking-[0.1em] sm:text-3xl"
        >
          {CHRISTMAS_SPECIAL.title}
        </h3>

        <p
          className="mt-5 text-[0.98rem] leading-[1.8]"
          style={{ color: "var(--tf-ivory-soft)" }}
        >
          {CHRISTMAS_SPECIAL.description}
        </p>

        <p
          className="mt-6 text-[0.72rem] uppercase tracking-[0.18em]"
          style={{ color: "var(--tf-ivory-faint)" }}
        >
          {CHRISTMAS_SPECIAL.availability}
          {" · "}
          <time dateTime={CHRISTMAS_SPECIAL.date}>
            {CHRISTMAS_SPECIAL.dateLabel}
          </time>
        </p>

        <a
          href={CHRISTMAS_SPECIAL.cta.href}
          target="_blank"
          rel="noreferrer noopener"
          className="tf-button mt-7 inline-flex"
        >
          {CHRISTMAS_SPECIAL.cta.label}
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </a>
      </motion.div>
    </section>
  );
};

export default ChristmasSpecial;
