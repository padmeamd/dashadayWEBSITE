import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { LANDMARKS, modelSrcSet, plaqueSrcSet } from "@/data/universe";

/**
 * EXPLORE THE UNIVERSE.
 *
 * The same five doors as the hero, now as objects you can look at: the
 * isolated models stand on a dark table, each beside its plaque and a
 * single line saying what is inside.
 *
 * It reads from the same LANDMARKS list the hero does, so the two can
 * never disagree about where a door leads. The fountain has no model of
 * its own — none was supplied — so its row is composed differently rather
 * than filled with a stand-in.
 */

const ExploreUniverse = () => (
  <section id="explore" className="dd-ux" aria-labelledby="dd-ux-heading">
    <div className="dd-ux-inner">
      <header>
        <p className="dd-ux-eyebrow">Five doors</p>
        <h2 id="dd-ux-heading" className="dd-ux-title">
          Explore the Universe
        </h2>
        <div className="dd-ux-rule" aria-hidden />
      </header>

      <div className="dd-ux-list">
        {LANDMARKS.map((m) => {
          const cta = (
            <>
              {m.action}
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden />
            </>
          );

          return (
            <article
              key={m.id}
              className={`dd-ux-room${m.model ? "" : " dd-ux-room--plain"}`}
            >
              {m.model && (
                <div className="dd-ux-model">
                  <img
                    src={m.model}
                    srcSet={modelSrcSet(m.model)}
                    sizes="(max-width: 859px) 100vw, 50vw"
                    alt={m.modelAlt ?? ""}
                    loading="lazy"
                    decoding="async"
                    width={1100}
                    height={733}
                  />
                </div>
              )}

              <div className="dd-ux-words">
                {/* Плашка — и есть заголовок. Текст на ней уже набран
                    гравировкой, поэтому в разметке он живёт скрытым
                    заголовком: экранный диктор прочтёт, глаз увидит медь. */}
                <h3>
                  <span className="sr-only">
                    {m.house} — {m.action}
                  </span>
                  <img
                    className="dd-ux-plaque"
                    src={m.plaque}
                    srcSet={plaqueSrcSet(m.plaque)}
                    sizes="min(21rem, 86vw)"
                    alt=""
                    aria-hidden
                    loading="lazy"
                    decoding="async"
                  />
                </h3>

                <p className="dd-ux-blurb">{m.blurb}</p>

                {m.external ? (
                  <a
                    href={m.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="dd-ux-cta"
                  >
                    {cta}
                  </a>
                ) : (
                  <Link to={m.href} className="dd-ux-cta">
                    {cta}
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default ExploreUniverse;
