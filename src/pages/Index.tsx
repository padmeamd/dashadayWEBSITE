import { useEffect } from "react";
import FilmGrain from "@/components/FilmGrain";
import LightLeaksOverlay from "@/components/LightLeaksOverlay";
import HomeHero from "@/components/HomeHero";
import FeaturedSeries from "@/components/FeaturedSeries";
import WhereToWatchSection from "@/components/WhereToWatchSection";
import MembershipSection from "@/components/MembershipSection";
import GuideSection from "@/components/GuideSection";
import CourseSection from "@/components/CourseSection";
import HeroRoomIndex from "@/components/HeroRoomIndex";
import NewSingleSection from "@/components/NewSingleSection";
import SeriesStructuredData from "@/components/series/SeriesStructuredData";
import AboutStrip from "@/components/AboutStrip";
import FeaturedVideoSection from "@/components/FeaturedVideoSection";
import MusicSection from "@/components/MusicSection";
import MusicVideosSection from "@/components/MusicVideosSection";
import VisualsSection from "@/components/VisualsSection";
import ExploreWorld from "@/components/ExploreWorld";
import LinksStrip from "@/components/LinksStrip";
import CollaborateSection from "@/components/CollaborateSection";
import Footer from "@/components/Footer";

const SectionBlend = ({ from = "night", to = "night" }: { from?: string; to?: string }) => (
  <div
    className="h-16 sm:h-24 -mt-8 sm:-mt-12 relative z-[1]"
    style={{
      background: `linear-gradient(to bottom, hsl(var(--${from})) 0%, hsl(var(--${to})) 100%)`,
    }}
  />
);

const Index = () => {
  /* Переход на /#ai-course с другой страницы — полная загрузка, и браузер
     пытается прокрутить к якорю раньше, чем React отрисует секцию: она ещё
     не существует, и человек остаётся наверху. Прокручиваем сами, когда
     разметка уже на месте. */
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
      {/* Ни приветственного экрана, ни окна о новом эпизоде: на телефоне
          они перехватывали первое касание. Всё, что они говорили, теперь
          стоит прямо в герое — название вышедшей части и кнопка под ним.
          Сами компоненты лежат на месте, если понадобятся снова. */}
      <FilmGrain />
      <LightLeaksOverlay />
      {/* Who she is ───────────────────────────────────────────────── */}
      <HomeHero />
      <FeaturedSeries />
      <WhereToWatchSection />
      <MembershipSection />
      <GuideSection />
      <CourseSection />
      <HeroRoomIndex />

      {/* What she has made, newest first ───────────────────────────── */}
      <NewSingleSection />
      <SectionBlend from="night" to="night" />
      {/* The standalone album block stood here: the same cover and the same
          spinning-record device as the new single above it, 820px of it, for a
          record that is no longer the latest release. It now leads the
          discography below, as a real link. The component is untouched should
          it be wanted back. */}
      <MusicSection />
      <SectionBlend from="night" to="night" />
      <FeaturedVideoSection />
      <SectionBlend from="night" to="night-soft" />
      <MusicVideosSection />

      {/* Who is behind it ──────────────────────────────────────────── */}
      <SectionBlend from="night-soft" to="night" />
      <AboutStrip />
      <VisualsSection />

      {/* Where to go next ──────────────────────────────────────────── */}
      <ExploreWorld />
      <LinksStrip />
      <CollaborateSection />
      <Footer />
    </main>
  );
};

export default Index;
