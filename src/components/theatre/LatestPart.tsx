import { ArrowUpRight } from "lucide-react";

import {
  LATEST_PART,
  MEMBERSHIP,
  RELEASE_RHYTHM,
  SERIES_LINKS,
  WHERE_TO_WATCH,
} from "@/data/series";

/**
 * WHAT IS OUT NOW — the first thing on the series page.
 *
 * Someone arriving from Instagram has one question, and it is not what the
 * series is about: it is which part is out and where to press. Everything
 * that answered it used to sit below a tall scroll-driven theatre, which on
 * a phone meant a long way down. This panel goes above all of it.
 *
 * The watch button leads to the Telegram channel rather than to the part
 * itself, and says so in its own label, because no direct link to this part
 * exists in the project and inventing one would strand whoever pressed it.
 *
 * Copy comes from LATEST_PART, RELEASE_RHYTHM and WHERE_TO_WATCH, so the
 * homepage and this page can never disagree about what is out.
 */
const LatestPart = () => (
  <section
    className="tf-latest"
    aria-labelledby="tf-latest-heading"
    style={{ background: "var(--tf-black)" }}
  >
    <div className="tf-latest-inner">
      <p className="tf-label tf-latest-eyebrow">Out now</p>

      <h2 id="tf-latest-heading" className="tf-display tf-latest-title">
        {LATEST_PART.episode}, {LATEST_PART.part}
        {/* Not every part is announced with a name. An empty span still
            takes its margin, so the line is left off entirely instead. */}
        {LATEST_PART.partTitle ? (
          <span className="tf-latest-name">{LATEST_PART.partTitle}</span>
        ) : null}
      </h2>

      <div className="tf-latest-actions">
        <a
          href={LATEST_PART.watchHref}
          target="_blank"
          rel="noopener noreferrer"
          className="tf-action tf-action--primary tf-latest-cta"
        >
          {LATEST_PART.watchLabel}
          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden />
        </a>
        <a
          href={SERIES_LINKS.youtubeEpisodeOne}
          target="_blank"
          rel="noopener noreferrer"
          className="tf-action tf-latest-cta"
        >
          Start from Episode 1
        </a>
      </div>

      <p className="tf-latest-note">
        The button opens the official Telegram channel, where the newest parts
        are posted.
      </p>

      {/* Ритм выхода — то, ради чего возвращаются. */}
      <dl className="tf-latest-rhythm">
        <dt className="tf-label">{RELEASE_RHYTHM.heading}</dt>
        {RELEASE_RHYTHM.parts.map((p) => (
          <dd key={p.part}>
            <span className="tf-latest-part">{p.part}</span>
            <span className="tf-latest-day">{p.day}</span>
          </dd>
        ))}
      </dl>

      <p className="tf-latest-members">
        {RELEASE_RHYTHM.membersNote}{" "}
        <a
          href={SERIES_LINKS.membershipJoin}
          target="_blank"
          rel="noopener noreferrer"
          className="tf-latest-link"
        >
          Join for {MEMBERSHIP.price} {MEMBERSHIP.priceInterval}
        </a>
      </p>

      {/* Где что лежит — одной фразой, из тех же данных, что и секция ниже. */}
      <p className="tf-latest-where">{WHERE_TO_WATCH.intro}</p>

      <a href="#where-to-watch" className="tf-latest-quiet">
        Where to watch, in full ↓
      </a>
    </div>
  </section>
);

export default LatestPart;
