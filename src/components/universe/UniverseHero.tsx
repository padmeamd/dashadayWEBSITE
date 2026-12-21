import { Link } from "react-router-dom";

import {
  HERO_ART,
  LANDMARKS,
  plaqueSrcSet,
  type Landmark,
} from "@/data/universe";

/**
 * THE DIORAMA — the way in.
 *
 * One painting, five doors cut into it. The artwork is the page: no panel
 * is laid over it, no heading sits on her face, and the only words on the
 * picture are the brass plaques that belong to the world already.
 *
 * How it holds together at every width: the picture keeps its own aspect
 * ratio, and every hotspot is positioned in percentages of that picture
 * rather than of the window. The hotspots therefore ride on the buildings
 * — the scene can be 1920px or 360px wide and the plaque for the theatre
 * is still over the theatre.
 *
 * Desktop and mobile are two different paintings, not one picture cropped
 * twice, so each has its own coordinates and `<picture>` chooses between
 * them by media query. Only the one that will be shown is fetched.
 *
 * Mobile does not get five plaques on the artwork. At 375px a plaque wide
 * enough to read is wide enough to cover the building it names, and five
 * of them cover the scene. It gets small numbered markers instead, and the
 * plaques themselves — full width, unmistakable — sit directly underneath.
 */

type Props = { className?: string };

const pct = (n: number) => `${n}%`;

/** One door on the desktop artwork: the lit building plus its plaque. */
const DesktopDoor = ({ mark, n }: { mark: Landmark; n: number }) => {
  const a = mark.area.desktop;
  const p = mark.plaqueAt;

  const inner = (
    <>
      {/* Светится здание, а не плашка: указатель наводят на дом. */}
      <span
        aria-hidden
        className="dd-u-glow"
        style={{ left: pct(a.x), top: pct(a.y), width: pct(a.w), height: pct(a.h) }}
      />
      <span
        className="dd-u-plaque"
        style={{ left: pct(p.x), top: pct(p.y), width: pct(p.w) }}
      >
        <img
          src={mark.plaque}
          srcSet={plaqueSrcSet(mark.plaque)}
          sizes="24vw"
          alt=""
          aria-hidden
          loading="eager"
          decoding="async"
        />
      </span>
    </>
  );

  /* Доступное имя читается как указатель в мире: дом, потом что он даёт. */
  const label = `${mark.house} — ${mark.action}`;

  return mark.external ? (
    <a
      href={mark.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="dd-u-door"
      data-n={n}
    >
      {inner}
    </a>
  ) : (
    <Link to={mark.href} aria-label={label} className="dd-u-door" data-n={n}>
      {inner}
    </Link>
  );
};

/** One marker on the mobile artwork: a small brass disc on the building. */
const MobileMarker = ({ mark, n }: { mark: Landmark; n: number }) => {
  const m = mark.markerAt;
  const label = `${mark.house} — ${mark.action}`;
  const inner = (
    <span className="dd-u-dot" aria-hidden>
      {n}
    </span>
  );
  const style = { left: pct(m.x), top: pct(m.y) };

  return mark.external ? (
    <a
      href={mark.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="dd-u-marker"
      style={style}
    >
      {inner}
    </a>
  ) : (
    <Link to={mark.href} aria-label={label} className="dd-u-marker" style={style}>
      {inner}
    </Link>
  );
};

const UniverseHero = ({ className = "" }: Props) => (
  <section className={`dd-u ${className}`} aria-label="Enter the DashaDay universe">
    {/* Страница обязана представиться — и диктору, и поисковику. Видимого
        заголовка здесь нет намеренно: брать её лицо под текстовый блок
        значит испортить кадр, ради которого сюда и приходят. */}
    <h1 className="sr-only">
      DashaDay — a world of stories, music and imagination
    </h1>

    {/* ── The painting ──────────────────────────────────────────────── */}
    <div className="dd-u-stage">
      <picture>
        <source
          media="(max-width: 767px)"
          srcSet={HERO_ART.mobile.srcSet}
          sizes="100vw"
          width={HERO_ART.mobile.width}
          height={HERO_ART.mobile.height}
        />
        <img
          src={HERO_ART.desktop.src}
          srcSet={HERO_ART.desktop.srcSet}
          sizes="100vw"
          width={HERO_ART.desktop.width}
          height={HERO_ART.desktop.height}
          alt={HERO_ART.alt}
          /* Первое, что видит пришедший: грузится сразу и вперёд всего. */
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="dd-u-art"
        />
      </picture>

      {/* Пять дверей — на широком экране плашками, на узком дисками. */}
      <div className="dd-u-doors" aria-hidden={false}>
        {LANDMARKS.map((m, i) => (
          <DesktopDoor key={m.id} mark={m} n={i + 1} />
        ))}
      </div>
      <div className="dd-u-markers">
        {LANDMARKS.map((m, i) => (
          <MobileMarker key={m.id} mark={m} n={i + 1} />
        ))}
      </div>
    </div>

    {/* ── The same five doors, written out ──────────────────────────────
        On a phone this is the navigation; on a wide screen the plaques on
        the artwork already carry it, so this list stands down. */}
    <nav className="dd-u-index" aria-label="Five destinations">
      {LANDMARKS.map((m, i) => {
        const body = (
          <>
            <img
              src={m.plaque}
              srcSet={plaqueSrcSet(m.plaque)}
              sizes="(max-width: 1023px) min(100vw - 2rem, 34rem), 24vw"
              alt=""
              aria-hidden
              loading={i < 2 ? "eager" : "lazy"}
              decoding="async"
            />
            <span className="sr-only">
              {m.house} — {m.action}
            </span>
          </>
        );
        return m.external ? (
          <a
            key={m.id}
            href={m.href}
            target="_blank"
            rel="noopener noreferrer"
            className="dd-u-index-item"
          >
            {body}
          </a>
        ) : (
          <Link key={m.id} to={m.href} className="dd-u-index-item">
            {body}
          </Link>
        );
      })}
    </nav>
  </section>
);

export default UniverseHero;
