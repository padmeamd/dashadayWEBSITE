import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import SiteHeader from "@/components/SiteHeader";
import MobileActionBar from "@/components/MobileActionBar";
import Seo from "@/components/Seo";
import Index from "./pages/Index";
import Listen from "./pages/Listen";
import AiFilmmaking from "./pages/AiFilmmaking";
import AlbumDetail from "./pages/AlbumDetail";
import DAYDMedia from "./pages/DAYDMedia";
import Videos from "./pages/Videos";
import Contact from "./pages/Contact";
import Predictions from "./pages/Predictions";
import SimpleCinematicPage from "./pages/SimpleCinematicPage";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";
import Links from "./pages/Links";
import LiveShows from "./pages/LiveShows";
import SparklesCursor from "./components/SparklesCursor";
import Lyrics from "./pages/Lyrics";
import SeriesPage from "./pages/SeriesPage";
import SocietyPage from "./pages/SocietyPage";
import SocietyQuizPage from "./pages/SocietyQuizPage";

const queryClient = new QueryClient();

function AppRoutes() {
  return (
    <>
      <Seo />
      {/* The header stays on every page, the homepage included: the
          site navigation is not decoration to be hidden behind a
          theatre curtain. */}
      <SiteHeader variant="page" />
      <MobileActionBar />
      <div
        className="pt-[max(4.25rem,calc(3.5rem+env(safe-area-inset-top,0px)))] md:pt-[max(5rem,calc(4rem+env(safe-area-inset-top,0px)))]"
      >
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/listen" element={<Listen />} />
          <Route path="/album/:slug" element={<AlbumDetail />} />
          <Route path="/dayd-media" element={<DAYDMedia />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/music" element={<Listen />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/predictions" element={<Predictions />} />
          <Route
            path="/about"
            element={<SimpleCinematicPage title="About" subtitle="The story behind the sound—coming soon." />}
          />
          <Route path="/lyrics" element={<Lyrics />} />
          <Route
            path="/merch"
            element={<SimpleCinematicPage title="Merch" subtitle="Wear the velvet night—coming soon." />}
          />
          {/* Public-facing series URL — lands on the homepage section. */}
          <Route path="/ai-filmmaking" element={<AiFilmmaking />} />
          <Route path="/things-i-shouldnt-say" element={<SeriesPage />} />
          <Route path="/things-i-shouldnt-say/societies/:slug" element={<SocietyPage />} />
          <Route path="/things-i-shouldnt-say/discover-your-society" element={<SocietyQuizPage />} />
          <Route path="/links" element={<Links />} />
          <Route path="/privacy" element={<Legal />} />
          <Route path="/terms" element={<Legal />} />
          <Route path="/live" element={<LiveShows />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <SparklesCursor />
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
