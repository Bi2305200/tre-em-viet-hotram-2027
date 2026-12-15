import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { HighlightsBento } from './components/HighlightsBento';
import { InternalBondingSection } from './components/InternalBondingSection';
import { ItineraryTimeline } from './components/ItineraryTimeline';
import { BrochureModal } from './components/BrochureModal';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  const [brochureOpen, setBrochureOpen] = useState(false);

  // Smooth inertial scrolling via Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });
    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenBrochure={() => setBrochureOpen(true)} />

      <main className="flex-1">
        <HeroSection onOpenBrochure={() => setBrochureOpen(true)} />
        <HighlightsBento />
        <InternalBondingSection />
        <ItineraryTimeline onOpenBrochure={() => setBrochureOpen(true)} />
      </main>

      <Footer onOpenBrochure={() => setBrochureOpen(true)} />

      <BrochureModal
        open={brochureOpen}
        onClose={() => setBrochureOpen(false)}
      />
    </div>
  );
};

export default App;
