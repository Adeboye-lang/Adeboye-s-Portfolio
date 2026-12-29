import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import FloatingNav from "./Components/portfolio/FloatingNav";
import Hero from "./Components/portfolio/Hero";
import About from "./Components/portfolio/About";
import ExperienceTimeline from "./Components/portfolio/ExperienceTimeline";
import FlagshipSpotlights from "./Components/portfolio/FlagshipSpotlights";
import EditorialSpotlights from "./Components/portfolio/EditorialSpotlights";
import ClientAccordion from "./Components/portfolio/ClientAccordion";
import AIProjects from "./Components/portfolio/AIProjects";
import StackImpact from "./Components/portfolio/StackImpact";
import ContactTakeover from "./Components/portfolio/ContactTakeover";
import Footer from "./Components/portfolio/Footer";
import { ACCENTS } from "./constants";

const ACCENT_STORAGE_KEY = "adeboye-portfolio-accent";

function loadAccentIndex() {
  try {
    const saved = window.localStorage.getItem(ACCENT_STORAGE_KEY);
    if (!saved) return 0;
    const idx = ACCENTS.findIndex((a) => a.hex.toLowerCase() === saved.toLowerCase());
    return idx >= 0 ? idx : 0;
  } catch {
    return 0;
  }
}

export default function App() {
  const [accentIndex, setAccentIndex] = useState(loadAccentIndex);
  const accent = ACCENTS[accentIndex];

  useLayoutEffect(() => {
    document.documentElement.style.setProperty("--color-pop", accent.hex);
    try {
      window.localStorage.setItem(ACCENT_STORAGE_KEY, accent.hex);
    } catch {
      // ignore storage errors
    }
  }, [accent]);

  useEffect(() => {
    document.title = "Adeboye Bello | Software & AI Engineer";
  }, []);

  const cycleAccent = useCallback(() => {
    setAccentIndex((prev) => (prev + 1) % ACCENTS.length);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-paper text-ink">
        <FloatingNav accent={accent} onCycleAccent={cycleAccent} />
        <main>
          <Hero />
          <About />
          <ExperienceTimeline />
          <FlagshipSpotlights />
          <EditorialSpotlights />
          <ClientAccordion />
          <AIProjects />
          <StackImpact />
          <ContactTakeover />
        </main>
        <Footer />
        <span className="sr-only" aria-live="polite">
          Accent colour set to {accent.name}
        </span>
      </div>
    </MotionConfig>
  );
}
