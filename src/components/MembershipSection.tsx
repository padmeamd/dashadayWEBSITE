import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";

import { MEMBERSHIP, SERIES_LINKS } from "@/data/series";

/**
 * BEHIND THE CURTAIN.
 *
 * An invitation, not a pricing table. Everything here — the price, the
 * benefits, the destination — comes from MEMBERSHIP in data/series.ts, so
 * the figure in this section and the one in the series page can never
 * drift apart.
 *
 * Existing members get their own quiet line: they already paid, and
 * being sold to again is a poor welcome. The private channel link is not
 * printed here — members reach it through their own receipt.
 */
const MembershipSection = () => {
  const reduced = useReducedMotion();

  const appear = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-80px" },
    transition: { duration: 0.7, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section id="membership" className="dd-member-sec">
      {/* Занавес: две половины расходятся от краёв, как в театре. */}
      <span aria-hidden className="dd-curtain dd-curtain--left" />
      <span aria-hidden className="dd-curtain dd-curtain--right" />

      <div className="dd-member-inner">
        <motion.p {...appear(0)} className="dd-member-eyebrow">
          {MEMBERSHIP.eyebrow}
        </motion.p>

        <motion.h2 {...appear(0.05)} className="dd-member-title">
          Behind the curtain
        </motion.h2>

        <motion.p {...appear(0.1)} className="dd-member-quote">
          {MEMBERSHIP.quote}
        </motion.p>

        <motion.p {...appear(0.15)} className="dd-member-desc">
          {MEMBERSHIP.description}
        </motion.p>

        <motion.ul {...appear(0.2)} className="dd-member-list">
          {MEMBERSHIP.benefits.map((b) => (
            <li key={b}>
              <Check className="dd-member-tick" strokeWidth={1.6} aria-hidden />
              {b}
            </li>
          ))}
        </motion.ul>

        <motion.p {...appear(0.25)} className="dd-member-price">
          <span className="dd-member-figure">{MEMBERSHIP.price}</span>
          <span className="dd-member-interval">{MEMBERSHIP.priceInterval}</span>
        </motion.p>

        <motion.div {...appear(0.3)} className="dd-member-actions">
          <a
            href={SERIES_LINKS.membershipJoin}
            target="_blank"
            rel="noopener noreferrer"
            className="dd-btn dd-btn--gold"
          >
            {MEMBERSHIP.cta.label}
          </a>
        </motion.div>

        <motion.p {...appear(0.35)} className="dd-member-already">
          Already a member? Your access arrives with your Buy Me a Coffee
          receipt — open it to reach the private channel.
        </motion.p>
      </div>
    </section>
  );
};

export default MembershipSection;
