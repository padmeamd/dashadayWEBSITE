import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { X } from "lucide-react";

import { SOCIAL_LINKS } from "@/config/site";
import { LATEST_PART, SERIES_LINKS, SERIES_ROUTE } from "@/data/series";
import { LANDMARKS } from "@/data/universe";

/**
 * THE DRAWER.
 *
 * Everything she sells and everything worth reaching, one thumb-reach from
 * the bottom of any page on a phone.
 *
 * It never opens by itself. She had the site's old popups taken out for
 * exactly that reason, and a panel that appears uninvited is the same thing
 * wearing a nicer coat. Closed, it is a brass handle and — away from the
 * homepage — the two buttons that used to live in the action bar, so
 * nothing that was reachable before got further away.
 *
 * Three heights: the handle, half the screen, all of it. Drag it, or press
 * the handle; the cross puts it back to the handle rather than dismissing
 * it for good, because "let me look at the site" is not "never show me
 * this again".
 *
 * The five doors are read from LANDMARKS, the same list the hero artwork
 * and Explore the Universe use, so the drawer cannot start naming
 * destinations the rest of the site has stopped believing in. Their
 * numerals match the markers painted on the artwork.
 */

type Height = "handle" | "half" | "full";

/* Главная сама состоит из пяти дверей: повторять их кнопками поверх
   картинки незачем, там ручка остаётся пустой. */
const BARE_HANDLE_ON = ["/", "/contact", "/links"];

const MobileSheet = () => {
  const [height, setHeight] = useState<Height>("handle");
  const [drag, setDrag] = useState(0);
  const startY = useRef<number | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  const open = height !== "handle";

  /* Смена страницы — всегда из шторки, так что она обязана уйти с дороги. */
  useEffect(() => setHeight("handle"), [pathname]);

  /* Пока шторка открыта, страница под ней не должна прокручиваться:
     иначе палец тянет то её, то фон, и непонятно, что именно движется. */
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setHeight("handle");
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const onPointerDown = (e: React.PointerEvent) => {
    startY.current = e.clientY;
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (startY.current === null) return;
    setDrag(e.clientY - startY.current);
  };

  const onPointerUp = useCallback(() => {
    if (startY.current === null) return;
    const dy = drag;
    startY.current = null;
    setDrag(0);
    /* Порог в 40px: меньше — это промах пальцем, а не жест. */
    if (dy < -40) setHeight(height === "handle" ? "half" : "full");
    else if (dy > 40) setHeight(height === "full" ? "half" : "handle");
    else if (height === "handle") setHeight("half");
  }, [drag, height]);

  const shift = drag === 0 ? undefined : { transform: `translateY(${Math.max(drag, -90)}px)` };

  return (
    <>
      <div
        className={`dd-sheet-veil${open ? " dd-sheet-veil--on" : ""}`}
        onClick={() => setHeight("handle")}
        aria-hidden
      />

      <div
        ref={panel}
        className={`dd-sheet dd-sheet--${height}`}
        style={shift}
        role="dialog"
        aria-modal={open}
        aria-label="Everything by DashaDay"
      >
        <div
          className="dd-sheet-grip"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <button
            type="button"
            className="dd-sheet-pull"
            onClick={() => setHeight(open ? "handle" : "half")}
            aria-expanded={open}
          >
            <span className="dd-sheet-bar" aria-hidden />
            <span className="dd-sheet-pull-label">
              {open ? "Close" : "Everything in one place"}
            </span>
          </button>

          {open && (
            <button
              type="button"
              className="dd-sheet-x"
              onClick={() => setHeight("handle")}
              aria-label="Close and look at the site"
            >
              <X className="h-4 w-4" strokeWidth={1.6} aria-hidden />
            </button>
          )}
        </div>

        {/* Закрытая шторка на внутренних страницах держит те же две
            кнопки, что раньше держала нижняя панель. */}
        {!open && !BARE_HANDLE_ON.includes(pathname) && (
          <div className="dd-sheet-quick">
            {pathname === SERIES_ROUTE ? (
              <a
                href={LATEST_PART.watchHref}
                target="_blank"
                rel="noopener noreferrer"
                className="dd-sheet-quick-btn"
              >
                {LATEST_PART.watchLabel}
              </a>
            ) : (
              <Link to={SERIES_ROUTE} className="dd-sheet-quick-btn">
                Watch the series
              </Link>
            )}
            <a
              href={SERIES_LINKS.membershipJoin}
              target="_blank"
              rel="noopener noreferrer"
              className="dd-sheet-quick-btn dd-sheet-quick-btn--gold"
            >
              Join membership
            </a>
          </div>
        )}

        <div className="dd-sheet-body" aria-hidden={!open}>
          <p className="dd-sheet-eyebrow">The five doors</p>
          <ul className="dd-sheet-doors">
            {LANDMARKS.map((m, i) => {
              const inner = (
                <>
                  <span className="dd-sheet-num" aria-hidden>
                    {i + 1}
                  </span>
                  <span className="dd-sheet-door-text">
                    <span className="dd-sheet-house">{m.house}</span>
                    <span className="dd-sheet-action">{m.action}</span>
                  </span>
                </>
              );
              return (
                <li key={m.id}>
                  {m.external ? (
                    <a
                      href={m.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dd-sheet-door"
                      tabIndex={open ? 0 : -1}
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link to={m.href} className="dd-sheet-door" tabIndex={open ? 0 : -1}>
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Второй ярус появляется только в полный рост: на половине
              экрана он бы отобрал место у главного. */}
          <div className="dd-sheet-more">
            <p className="dd-sheet-eyebrow">Straight to it</p>
            <ul className="dd-sheet-chips">
              <li>
                <a
                  href={LATEST_PART.watchHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={height === "full" ? 0 : -1}
                >
                  {LATEST_PART.episode}, {LATEST_PART.part} · Telegram
                </a>
              </li>
              <li>
                <a
                  href={SERIES_LINKS.youtubeEpisodeOne}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={height === "full" ? 0 : -1}
                >
                  Episode 1 free · YouTube
                </a>
              </li>
              <li>
                <a
                  href={SERIES_LINKS.course}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={height === "full" ? 0 : -1}
                >
                  AI filmmaking course
                </a>
              </li>
              <li>
                <a
                  href={SERIES_LINKS.guide}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={height === "full" ? 0 : -1}
                >
                  AI filmmaking guide
                </a>
              </li>
            </ul>

            <p className="dd-sheet-eyebrow">Find me</p>
            <ul className="dd-sheet-chips dd-sheet-chips--social">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={height === "full" ? 0 : -1}
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Снаружи прокручиваемой части: на половине экрана пять дверей
            занимают её целиком, и кнопка, лежащая под ними, не видна — а
            она и есть приглашение раскрыть шторку до конца. */}
        {height === "half" && (
          <button
            type="button"
            className="dd-sheet-expand"
            onClick={() => setHeight("full")}
          >
            Everything else
          </button>
        )}
      </div>
    </>
  );
};

export default MobileSheet;
