import { useEffect } from "react";

import FilmGrain from "@/components/FilmGrain";
import SeriesStructuredData from "@/components/series/SeriesStructuredData";
import UniverseHero from "@/components/universe/UniverseHero";
import ExploreUniverse from "@/components/universe/ExploreUniverse";
import Veilbound from "@/components/universe/Veilbound";
import NewSingleSection from "@/components/NewSingleSection";
import LinksStrip from "@/components/LinksStrip";
import Footer from "@/components/Footer";

/**
 * THE WAY IN.
 *
 * This page used to carry twenty sections and roughly 2,300 lines of
 * component between the header and the footer. Six of them sold the same
 * three things twice over: the series was pitched by FeaturedSeries and
 * again by WhereToWatch; the course by GuideSection and again by
 * CourseSection; the music by NewSingleSection and again by MusicSection,
 * then twice more by two video blocks. Someone arriving from Instagram
 * scrolled past all of it to find out where to watch.
 *
 * It is now a door and a corridor. The artwork is the door — five
 * buildings, five destinations, no panel laid over her face. Explore the
 * Universe is the corridor: the same five, named, for anyone who would
 * rather read than hunt. Then the current record, the socials, the end.
 *
 * Nothing was deleted. Every section that left is still a component and
 * still rendered somewhere it belongs: the course and guide have their own
 * page, the series page keeps its own world, the discography lives at
 * /listen. This page stopped repeating them.
 */
const Index = () => {
  /* Переход на /#explore с другой страницы — полная загрузка, и браузер
     ищет якорь раньше, чем React отрисует секцию. Прокручиваем сами,
     когда разметка уже на месте. */
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash.length < 2) return;
    const id = window.requestAnimationFrame(() => {
      document.querySelector(hash)?.scrollIntoView({ behavior: "auto", block: "start" });
    });
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <main className="bg-night min-h-screen overflow-x-hidden">
      <SeriesStructuredData />
      <FilmGrain />

      {/* Пять дверей в миниатюрный мир. */}
      <UniverseHero />

      {/* Те же пять, словами и моделями. */}
      <ExploreUniverse />

      {/* Второй сериал. Не шестая дверь: дверей на картинке пять. */}
      <Veilbound />

      {/* Что вышло сейчас — единственный «витринный» блок на странице. */}
      <NewSingleSection />

      <LinksStrip />
      <Footer />
    </main>
  );
};

export default Index;
