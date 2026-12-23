import { useState, useEffect } from "react";
import { Sparkles } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { DisciplineMarquee } from "./components/DisciplineMarquee";
import { Vision } from "./components/Vision";
import { Services } from "./components/Services";
import { Portfolio } from "./components/Portfolio";
import { OurClients } from "./components/OurClients";
import { Process } from "./components/Process";
import { BrandTransformationCTA } from "./components/BrandTransformationCTA";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Preloader } from "./components/Preloader";
import { ScrollZoomBackground } from "./components/ScrollZoomBackground";
import { LegalModal, type LegalTab } from "./components/LegalModal";
import { CookieBanner } from "./components/CookieBanner";

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [loading, setLoading] = useState(true);
  const [legalModalOpen, setLegalModalOpen] = useState(false);
  const [activeLegalTab, setActiveLegalTab] = useState<LegalTab>("privacy");
  const [selectedServices, setSelectedServices] = useState<string[]>(["Brand Identity"]);

  const handleToggleService = (label: string) => {
    setSelectedServices((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleSelectDiscipline = (label: string) => {
    setSelectedServices((prev) => (prev.includes(label) ? prev : [...prev, label]));
  };

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (loading) {
      html.style.overflow = "hidden";
      html.style.overscrollBehavior = "none";
      body.style.overflow = "hidden";
      body.style.overscrollBehavior = "none";
      body.style.position = "fixed";
      body.style.inset = "0";
      body.style.width = "100%";
      window.scrollTo(0, 0);
    } else {
      html.style.overflow = "";
      html.style.overscrollBehavior = "";
      body.style.overflow = "";
      body.style.overscrollBehavior = "";
      body.style.position = "";
      body.style.inset = "";
      body.style.width = "";
      window.scrollTo(0, 0);
    }

    return () => {
      html.style.overflow = "";
      html.style.overscrollBehavior = "";
      body.style.overflow = "";
      body.style.overscrollBehavior = "";
      body.style.position = "";
      body.style.inset = "";
      body.style.width = "";
    };
  }, [loading]);

  const toggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleOpenLegal = (tab: LegalTab) => {
    setActiveLegalTab(tab);
    setLegalModalOpen(true);
  };

  return (
    <>
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <div
        aria-hidden={loading ? true : undefined}
        className={
          loading
            ? "fixed inset-0 h-[100dvh] overflow-hidden opacity-0 pointer-events-none select-none"
            : "min-h-screen relative transition-colors duration-300 selection:bg-[#C3E41D] selection:text-black"
        }
        style={{
          backgroundColor: isDark ? "#050608" : "#fbfbfb",
          color: isDark ? "#ffffff" : "#0d0e12",
        }}
      >
        {!loading && <ScrollZoomBackground isDark={isDark} />}
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />
        <main className="relative z-10">
          <Hero isDark={isDark} />
          <DisciplineMarquee isDark={isDark} />
          <Vision isDark={isDark} />
          <Services isDark={isDark} />
          <Portfolio isDark={isDark} />
          <OurClients isDark={isDark} />
          <Process isDark={isDark} />
          <BrandTransformationCTA isDark={isDark} />
          <Contact
            isDark={isDark}
            selectedServices={selectedServices}
            onToggleService={handleToggleService}
            onOpenLegal={(tab) => handleOpenLegal(tab === "privacy" ? "privacy" : "terms")}
          />
        </main>
        <Footer
          isDark={isDark}
          onOpenLegal={handleOpenLegal}
          onSelectDiscipline={handleSelectDiscipline}
        />

        {/* Legal Compliance Modal (DPDP Act, Terms, Cookie & Refund) */}
        <LegalModal
          isOpen={legalModalOpen}
          onClose={() => setLegalModalOpen(false)}
          initialTab={activeLegalTab}
          isDark={isDark}
        />

        {/* Transparent Non-intrusive Cookie & Privacy Notice */}
        <CookieBanner
          isDark={isDark}
          onOpenPolicy={() => handleOpenLegal("cookie")}
        />

        {/* Quick Replay 3D Intro Button */}
        {!loading && (
          <button
            type="button"
            onClick={() => setLoading(true)}
            aria-label="Replay 3D Intro"
            className="fixed bottom-4 right-4 z-40 p-2.5 sm:px-3.5 sm:py-1.5 rounded-full bg-zinc-950/90 border border-zinc-800 text-[11px] font-mono text-[#C3E41D] hover:border-[#C3E41D] hover:scale-105 active:scale-95 transition-all shadow-xl backdrop-blur-md flex items-center gap-1.5 cursor-pointer"
            title="Replay 3D Loading Animation"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C3E41D]" aria-hidden="true" />
            <span className="hidden sm:inline">Replay 3D Intro</span>
          </button>
        )}
      </div>
    </>
  );
}


