import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

import Seo from "@/components/Seo";
import FilmGrain from "@/components/FilmGrain";
import GuideSection from "@/components/GuideSection";
import CourseSection from "@/components/CourseSection";
import Footer from "@/components/Footer";

/**
 * THE CREATIVE STUDIO.
 *
 * The course and the guide used to sit on the homepage, where a visitor
 * who came to watch an episode had to scroll past the whole curriculum to
 * reach the music. They are a shop, and a shop deserves its own room:
 * everything a buyer needs is here, and the homepage keeps one door to it.
 *
 * Both sections are the existing components, unchanged — the same copy,
 * the same Buy Me a Coffee checkouts. Only the address is new.
 */
const AiFilmmaking = () => (
  <main className="bg-night min-h-screen">
    <Seo />
    <FilmGrain />

    <header className="mx-auto max-w-6xl px-5 pb-2 pt-28 sm:px-8 sm:pt-32">
      <Link
        to="/"
        className="inline-flex min-h-11 items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-ivory/45 transition-colors hover:text-ivory/80"
      >
        <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden />
        The Universe
      </Link>

      <p className="mt-6 font-sans text-[11px] uppercase tracking-[0.38em] text-gold/70">
        The Creative Studio
      </p>
      <h1 className="mt-3 font-serif text-[clamp(2.1rem,6vw,3.4rem)] font-light leading-[1.05] text-ivory">
        Learn AI Filmmaking
      </h1>
      <p className="mt-4 max-w-[46ch] text-[1.02rem] leading-[1.75] text-ivory/60">
        The workflow behind the series, taught step by step — from a written
        idea to characters who stay themselves from one shot to the next.
      </p>
    </header>

    {/* Гайд идёт первым: он дешевле и короче, с него начинают. */}
    <GuideSection />
    <CourseSection />
    <Footer />
  </main>
);

export default AiFilmmaking;
