import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { SERIES_LINKS, SERIES_ROUTE } from "@/data/series";

/**
 * Две кнопки, которые всегда под большим пальцем.
 *
 * Появляется, когда герой уехал вверх: на первом экране обе кнопки и так
 * есть, и дублировать их поверх — только закрывать картинку. Прячется на
 * странице оплаты и там, где играет видео, чтобы не перекрывать органы
 * управления.
 */
const HIDE_ON = ["/contact", "/links"];

const MobileActionBar = () => {
  const [shown, setShown] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (HIDE_ON.includes(pathname)) return null;

  return (
    <div className={`dd-bar ${shown ? "dd-bar--in" : ""}`} aria-hidden={!shown}>
      <Link to={SERIES_ROUTE} className="dd-bar-btn" tabIndex={shown ? 0 : -1}>
        Watch series
      </Link>
      <a
        href={SERIES_LINKS.membership}
        target="_blank"
        rel="noopener noreferrer"
        className="dd-bar-btn dd-bar-btn--gold"
        tabIndex={shown ? 0 : -1}
      >
        Join membership
      </a>
    </div>
  );
};

export default MobileActionBar;
