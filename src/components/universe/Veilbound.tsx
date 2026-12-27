import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { VEILBOUND } from "@/data/series";

/**
 * THE SECOND SERIES.
 *
 * Shown on the homepage and on the series page, so it is styled with the
 * shared palette rather than either page's local variables: both sit on a
 * dark ground, and a card that borrows one page's tokens looks borrowed on
 * the other.
 *
 * It is deliberately not a sixth door in Explore the Universe. That list is
 * paired one-to-one with the five buildings in the artwork and calls itself
 * so; a sixth row with no plaque and no model would describe a door that
 * is not drawn.
 */
const Veilbound = () => {
  const reduced = useReducedMotion();

  return (
    <section
      className="bg-night px-4 py-14 sm:px-8 sm:py-16"
      aria-labelledby="dd-veilbound"
    >
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        className="mx-auto max-w-2xl border border-gold/25 bg-ivory/[0.04] px-6 py-9 sm:px-9 sm:py-10"
      >
        <p className="text-[0.7rem] uppercase tracking-[0.22em] text-gold/80">
          {VEILBOUND.eyebrow}
        </p>

        <h2
          id="dd-veilbound"
          className="text-editorial mt-4 text-3xl uppercase tracking-[0.12em] text-ivory sm:text-4xl"
        >
          {VEILBOUND.title}
        </h2>

        <p className="mt-2 font-serif text-lg italic text-gold/90">
          {VEILBOUND.tagline}
        </p>

        <p className="mt-5 text-[0.98rem] leading-[1.8] text-ivory/70">
          {VEILBOUND.description}
        </p>

        <p className="mt-4 text-[0.95rem] leading-[1.75] text-ivory/55">
          {VEILBOUND.connection}
        </p>

        <p className="mt-6 text-[0.72rem] uppercase tracking-[0.18em] text-ivory/45">
          {VEILBOUND.availability}
          {" · "}
          <time dateTime={VEILBOUND.date}>25 December 2026</time>
        </p>

        <a
          href={VEILBOUND.cta.href}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-7 inline-flex items-center gap-2 border border-gold/50 px-6 py-3 text-[0.72rem] uppercase tracking-[0.18em] text-gold transition-colors duration-300 hover:bg-gold/10"
        >
          {VEILBOUND.cta.label}
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden />
        </a>
      </motion.div>
    </section>
  );
};

export default Veilbound;
