import type { CSSProperties, MouseEvent } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

import {
  COURSE,
  MEMBERSHIP,
  RELEASE_RHYTHM,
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
  /* Левая колонка, сверху вниз. */
  {
    id: "quiz",
    zone: "left" as const,
    to: "/things-i-shouldnt-say/discover-your-society",
    kind: "route" as const,
    img: "/image/home/crystal.webp",
    w: 584,
    h: 578,
    label: "Find your society",
    motion: "dd-anim-glow",
    size: "w-[58%]",
  },
  {
    id: "music",
    zone: "left" as const,
    to: "#music",
    kind: "section" as const,
    img: "/image/home/vinyl.webp",
    w: 700,
    h: 712,
    label: "Listen to music",
    motion: "dd-anim-spin",
    size: "w-[66%]",
  },

  /* Правая колонка, сверху вниз. */
  {
    id: "series",
    zone: "right" as const,
    to: SERIES_ROUTE,
    kind: "route" as const,
    img: "/image/home/eye.webp",
    w: 580,
    h: 476,
    label: "Enter the series",
    motion: "dd-anim-blink",
    size: "w-[72%]",
  },
  {
    id: "about",
    zone: "right" as const,
    to: "#about",
    kind: "section" as const,
    img: "/image/home/sun-moon.webp",
    w: 587,
    h: 477,
    label: "About Dasha",
    motion: "dd-anim-float",
    size: "w-[70%]",
  },
  {
    id: "videos",
    zone: "right" as const,
    to: "#videos",
    kind: "section" as const,
    img: "/image/home/camera.webp",
    w: 700,
    h: 706,
    label: "Watch my films",
    motion: "dd-anim-tilt",
    size: "w-[66%]",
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

  /** Один предмет: картинка, подпись и золотой плюс — одно нажатие.
      Плашек под подписями больше нет, текст лежит прямо на сцене. */
  const Prop = ({ p }: { p: (typeof PROPS)[number] }) => {
    const inner = (
      <>
        <span className={`dd-prop-art ${p.motion} ${p.size}`}>
          <img src={p.img} width={p.w} height={p.h} alt="" aria-hidden className="w-full" />
        </span>
        <span className="dd-prop-label">
          <span className="dd-prop-plus" aria-hidden>+</span>
          {p.label}
        </span>
      </>
    );

    return p.kind === "section" ? (
      <a href={p.to} onClick={toSection(p.to)} aria-label={p.label} className="dd-prop">
        {inner}
      </a>
    ) : (
      <Link to={p.to} aria-label={p.label} className="dd-prop">
        {inner}
      </Link>
    );
  };

  const left = PROPS.filter((p) => p.zone === "left");
  const right = PROPS.filter((p) => p.zone === "right");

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

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-8 pt-3 sm:px-8 sm:pb-16 sm:pt-6">
        <div className="grid items-center gap-3 lg:grid-cols-[43fr_57fr] lg:gap-8">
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

            <motion.p {...rise(0.15)} className="dd-hero-kicker mt-3.5">
              Artist · Musician · Filmmaker
            </motion.p>
            </div>

            {/* Название сериала — самостоятельный заголовок, а не
                строчка внутри фразы: ради него сюда и приходят. */}
            <div className="order-2 lg:contents">
            <motion.p {...rise(0.2)} className="dd-hero-eyebrow">
              The original series
            </motion.p>

            <motion.p {...rise(0.24)} className="dd-hero-series">
              Things I Shouldn&apos;t Say
            </motion.p>

            <motion.p {...rise(0.28)} className="dd-hero-line">
              A dark academia mystery at Alderwick University.
            </motion.p>

            </div>

            {/* order-3: на телефоне кнопка «смотреть» стоит перед сценой, а
                не под ней. Сцена высокая, и под ней кнопку приходилось
                искать прокруткой — первое, зачем сюда приходят, не должно
                быть ниже картинки. */}
            <div className="order-3 lg:contents">
            {/* Что именно вышло — названием, а не «новым эпизодом»:
                пришедшему из Instagram это и нужно прочесть. */}
            {latest && (
              <motion.p {...rise(0.3)} className="dd-hero-now">
                <span className="dd-hero-now-badge">Out now</span>
                {latest.title}
              </motion.p>
            )}

            <motion.div
              {...rise(0.32)}
              className="dd-hero-actions mt-4 flex flex-col items-stretch gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 sm:justify-center lg:justify-start"
            >
              {/* Ведёт на страницу сериала, а не на канал: там и последняя
                  часть, и расписание, и то, где смотреть остальное. */}
              <Link to={SERIES_ROUTE} className="dd-btn dd-btn--gold">
                Watch the latest part
              </Link>
              <a
                href={SERIES_LINKS.membershipJoin}
                target="_blank"
                rel="noopener noreferrer"
                className="dd-btn"
              >
                Become a member — {MEMBERSHIP.price}/month
              </a>
            </motion.div>

            <motion.p {...rise(0.34)} className="dd-hero-secondary">
              <Link to={SERIES_ROUTE} className="dd-hero-learn">
                Explore the series →
              </Link>
            </motion.p>

            {/* Ритм выхода — одной строкой, из тех же данных, что и на
                странице сериала. */}
            <motion.p {...rise(0.35)} className="dd-hero-rhythm">
              {RELEASE_RHYTHM.heading}:{" "}
              {RELEASE_RHYTHM.parts.map((p) => `${p.part} on ${p.day}`).join(", ")}.
            </motion.p>

            {/* Коротко о трёх дверях — чтобы не искать, где смотреть. */}
            <motion.p {...rise(0.36)} className="dd-hero-where">
              The first two episodes are free on YouTube, everything released
              since is on Telegram, and members see each new part first for{" "}
              {MEMBERSHIP.price} {MEMBERSHIP.priceInterval}.
            </motion.p>

            <motion.p {...rise(0.37)}>
              <a
                href="#where-to-watch"
                onClick={toSection("#where-to-watch")}
                className="dd-hero-quiet"
              >
                Where to watch ↓
              </a>
            </motion.p>
            </div>

            <div className="order-5 lg:contents">
            {/* Курс и гайд — отдельная дверь для тех, кто пришёл учиться. */}
            <motion.div {...rise(0.38)} className="dd-hero-creators">
              <span className="dd-hero-guide-eyebrow">For creators</span>
              <a href="#ai-course" onClick={toSection("#ai-course")} className="dd-hero-guide-title">
                Explore the AI course and guide →
              </a>
              <span className="dd-hero-creators-note">
                {COURSE.title} · AI Filmmaking Guide
              </span>
            </motion.div>
            {/* На узком экране у портрета остаются двое; остальные
                двери — рядом под кнопками, чтобы ни одна не пропала. */}
            <div className="dd-props-row">
              {PROPS.filter((p) => !["quiz", "series"].includes(p.id)).map((p) =>
                p.kind === "section" ? (
                  <a key={p.id} href={p.to} onClick={toSection(p.to)} aria-label={p.label}>
                    <img src={p.img} width={p.w} height={p.h} alt="" aria-hidden />
                    {p.label.split(" ").slice(-1)[0]}
                  </a>
                ) : (
                  <Link key={p.id} to={p.to} aria-label={p.label}>
                    <img src={p.img} width={p.w} height={p.h} alt="" aria-hidden />
                    {p.label.split(" ").slice(-1)[0]}
                  </Link>
                )
              )}
            </div>
            </div>
          </div>

          {/* ── Right: the diorama ──────────────────────────────────── */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: reduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="dd-stage order-4"
          >
            {/* Три полосы: слева предметы, посередине только она,
                справа предметы. Середина ничем не занята, поэтому
                наложений быть не может — геометрия, а не z-index. */}
            <div className="dd-zone dd-zone--left">
              {left.map((p) => (
                <Prop key={p.id} p={p} />
              ))}
            </div>

            <div className="dd-zone dd-zone--centre">
              <span aria-hidden className="dd-spotlight" />
              {/* Подошвы: в файле под ними 12px пустоты, отступ снизу это
                  учитывает, иначе она висит над полом. */}
              <img
                src="/image/home/stance.webp"
                width={900}
                height={1435}
                alt="Dasha Day on stage in a rhinestone dress, holding a microphone stand"
                className="dd-stage-figure"
              />
            </div>

            <div className="dd-zone dd-zone--right">
              {right.map((p) => (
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
