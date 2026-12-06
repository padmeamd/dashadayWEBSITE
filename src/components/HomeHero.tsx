import type { CSSProperties, MouseEvent } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  SERIES_LINKS,
  SERIES_ROUTE,
  getLatestPublicRelease,
} from "@/data/series";

/**
 * THE OPENING STAGE.
 *
 * Navigation across the top, her name and the ways in on the left, Dasha on
 * the right inside the paper theatre. The series is an aside, not the
 * headline: the homepage belongs to the artist and Alderwick is one of her
 * rooms.
 *
 * The right-hand half is one diorama, not a scatter of stickers. Everything
 * — Dasha, the eye, the sun and crescent, the vinyl, the camera — lives
 * inside `.dd-stage`, a single wrapper with a fixed aspect ratio. Each prop
 * is placed in percentages of that wrapper, so when the window moves they
 * all move together and keep their arrangement around her. Nothing is
 * positioned against the viewport.
 *
 * Four of the props are doors rather than ornament, each one a real link to
 * somewhere that already exists. Positioning and animation are kept on
 * separate elements: the outer one holds the place, the inner one moves, so
 * a keyframe can never knock a prop out of its spot.
 */

/** Props that are doors. Routes and anchors that already exist.
 *  `x`/`y` are percentages of the stage wrapper — her coordinate system,
 *  not the viewport's. `motion` names the small life each one has. */
const PROPS = [
  {
    id: "series",
    to: SERIES_ROUTE,
    kind: "route" as const,
    img: "/image/home/eye.webp",
    w: 580,
    h: 476,
    label: "Enter the series",
    motion: "dd-anim-blink",
    /* Угол на орбите: ноль наверху, дальше по часовой. */
    angle: 312,
    size: "w-[16%]",
  },
  {
    id: "about",
    to: "#about",
    kind: "section" as const,
    img: "/image/home/sun-moon.webp",
    w: 587,
    h: 477,
    label: "About Dasha",
    motion: "dd-anim-float",
    angle: 48,
    size: "w-[16%]",
  },
  {
    id: "music",
    to: "#music",
    kind: "section" as const,
    img: "/image/home/vinyl.webp",
    w: 700,
    h: 712,
    label: "Listen to my music",
    motion: "dd-anim-spin",
    angle: 230,
    size: "w-[14%]",
  },
  {
    id: "quiz",
    to: "/things-i-shouldnt-say/discover-your-society",
    kind: "route" as const,
    img: "/image/home/crystal.webp",
    w: 584,
    h: 578,
    label: "Find your society",
    motion: "dd-anim-glow",
    angle: 180,
    size: "w-[12%]",
  },
  {
    id: "videos",
    to: "#videos",
    kind: "section" as const,
    img: "/image/home/camera.webp",
    w: 700,
    h: 706,
    label: "Watch my films",
    motion: "dd-anim-tilt",
    angle: 130,
    size: "w-[15%]",
  },
] as const;

const HomeHero = () => {
  const reduced = useReducedMotion();
  /* Берётся из данных серий, а не вписывается руками: выйдет новая
     глава — кнопка поедет за ней сама. */
  const latest = getLatestPublicRelease();

  const rise = (delay: number) => ({
    initial: reduced ? false : { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay: reduced ? 0 : delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  /* The same behaviour the header uses for its section links: the anchor
     stays a real anchor, and the click scrolls rather than jumping. */
  const toSection = (hash: string) => (e: MouseEvent) => {
    const target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  /** Один предмет. Три вложенных слоя, и у каждого своя работа:
      внешний держит угол на орбите, средний крутится вместе со всей
      каруселью, внутренний отыгрывает поворот назад — иначе предмет
      ехал бы вверх ногами. Собственная анимация живёт ещё глубже. */
  const Prop = ({ p }: { p: (typeof PROPS)[number] }) => {
    const inner = (
      <span className="dd-prop-spin">
        <span className={`dd-prop-art ${p.motion} ${p.size}`}>
          <img src={p.img} width={p.w} height={p.h} alt="" aria-hidden className="w-full" />
        </span>
        {/* Подпись видна всегда, а не только под курсором: про предмет
            должно быть понятно сразу, без наведения. */}
        <span className="dd-prop-label">{p.label}</span>
      </span>
    );
    const cls = "dd-prop";
    const style = { "--angle": `${p.angle}deg` } as CSSProperties;

    return p.kind === "section" ? (
      <a href={p.to} onClick={toSection(p.to)} aria-label={p.label} className={cls} style={style}>
        {inner}
      </a>
    ) : (
      <Link to={p.to} aria-label={p.label} className={cls} style={style}>
        {inner}
      </Link>
    );
  };

  return (
    <section className="dd-hero relative isolate overflow-hidden">
      {/* ── The painted stage ─────────────────────────────────────────── */}
      <div aria-hidden className="absolute inset-0">
        <img
          src="/image/home/stage.webp"
          width={1600}
          height={900}
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="dd-hero-scrim" />
      </div>

      <img
        src="/image/home/clouds.webp"
        width={1600}
        height={500}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 w-full opacity-55"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-16 pt-6 sm:px-8 sm:pb-20 sm:pt-8">
        <div className="grid items-center gap-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
          {/* ── Left: who she is, and the ways in ─────────────────────
              `contents` lets the two halves take their own places in the
              grid on a phone — name first, then the stage, then the ways
              in — while on a wide screen they rejoin as one column. */}
          <div className="contents text-center lg:order-1 lg:block lg:text-left">
            <div className="order-1 lg:contents">
            <h1 className="sr-only">Dasha Day — artist, musician and filmmaker</h1>
            <motion.img
              {...rise(0)}
              src="/image/home/wordmark.webp"
              width={1100}
              height={562}
              alt=""
              aria-hidden
              className="mx-auto w-[min(16rem,62vw)] lg:mx-0 lg:w-[21rem]"
            />

            <motion.p {...rise(0.15)} className="dd-hero-kicker mt-4">
              Artist · Musician · Filmmaker
            </motion.p>

            <motion.p {...rise(0.22)} className="dd-hero-line">
              Enter the world of <em>Things I Shouldn&apos;t Say</em>.
            </motion.p>
            </div>

            <div className="order-3 lg:contents">
            <motion.div
              {...rise(0.3)}
              className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:gap-4 sm:justify-center lg:justify-start"
            >
              {/* Люди приходят из соцсетей за новой главой — она и стоит
                  первой кнопкой, а не музыка. */}
              {latest?.watchHref ? (
                <a
                  href={latest.watchHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="dd-btn dd-btn--gold"
                >
                  Watch latest episode
                </a>
              ) : (
                <Link to={SERIES_ROUTE} className="dd-btn dd-btn--gold">
                  Watch latest episode
                </Link>
              )}
              <a
                href={SERIES_LINKS.membership}
                target="_blank"
                rel="noopener noreferrer"
                className="dd-btn"
              >
                Become a member
              </a>
            </motion.div>

            <motion.p {...rise(0.45)} className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 lg:justify-start">
              <a href="#ai-guide" onClick={toSection("#ai-guide")} className="dd-hero-quiet">
                Get the AI filmmaking guide →
              </a>
              <a href="#music" onClick={toSection("#music")} className="dd-hero-quiet">
                Discover my music →
              </a>
            </motion.p>
            </div>
          </div>

          {/* ── Right: the diorama ──────────────────────────────────── */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: reduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="dd-stage order-2"
          >
            {/* Her feet sit on the floor: the asset carries 12px of empty
                pixels below the soles, so the bottom offset allows for it. */}
            <img
              src="/image/home/stance.webp"
              width={900}
              height={1435}
              alt="Dasha Day on stage in a rhinestone dress, holding a microphone stand"
              className="dd-stage-figure"
            />

            {/* Кольцо вращается целиком — предметы обходят её по кругу. */}
            <div className="dd-orbit" aria-hidden={false}>
              {PROPS.map((p) => (
                <Prop key={p.id} p={p} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <img
        src="/image/home/stage-edge.webp"
        width={1600}
        height={508}
        alt=""
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 w-full"
      />
    </section>
  );
};

export default HomeHero;
