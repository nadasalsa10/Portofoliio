import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import type { FeaturedWorkItem, GallerySiteItem } from './data/junaPortfolio';
import { JunaAboutAndServices } from './components/juna/JunaAboutAndServices';
import { JunaFooter } from './components/juna/JunaFooter';
import { JunaHeroPortal } from './components/juna/JunaHeroPortal';
import { JunaMoreSitesWall } from './components/juna/JunaMoreSitesWall';
import { JunaNav } from './components/juna/JunaNav';
import { JunaProcessSection } from './components/juna/JunaProcessSection';
import { JunaVoicesAndAwards } from './components/juna/JunaVoicesAndAwards';
import { JunaWorkDetailModal } from './components/juna/JunaWorkDetailModal';
import { JunaWriteView } from './components/juna/JunaWriteView';

const TONE_KEY = 'nada-juna-tone-v1';

export function App() {
  const [tone, setTone] = useState<'pink' | 'light'>(() => {
    try {
      const saved = window.localStorage.getItem(TONE_KEY);
      if (saved === 'light' || saved === 'pink') return saved;
    } catch {
      // ignore storage errors
    }
    return 'pink';
  });

  const [view, setView] = useState<'home' | 'write'>('home');
  const [selectedWork, setSelectedWork] = useState<FeaturedWorkItem | null>(null);
  const [selectedSite, setSelectedSite] = useState<GallerySiteItem | null>(null);

  // Apply pink-gradient or light-pink theme attribute to <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-tone', tone);
    try {
      window.localStorage.setItem(TONE_KEY, tone);
    } catch {
      // ignore storage errors
    }
  }, [tone]);

  // Lenis silky smooth scroll (matching Juna's tactile scroll choreography)
  useEffect(() => {
    if (view !== 'home') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [view]);

  const toggleTone = () => {
    setTone((prev) => (prev === 'pink' ? 'light' : 'pink'));
  };

  const openWrite = () => {
    setSelectedWork(null);
    setSelectedSite(null);
    setView('write');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const backHome = (hash?: string) => {
    setView('home');
    if (hash && hash !== '#top') {
      window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  return (
    <div className="relative min-h-screen text-[var(--ink)]">
      {/* Exact Juna Architectural Vertical Hairline Grid Lines (.rules) */}
      <div aria-hidden="true" className="jk-rules">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      {/* Exact Juna Subtle Tactile Film Grain Overlay (.grain) */}
      <div aria-hidden="true" className="jk-grain" />

      {/* Fixed 64px Top Navigation Bar */}
      <JunaNav
        tone={tone}
        onToggleTone={toggleTone}
        view={view}
        onOpenWrite={openWrite}
        onBackHome={backHome}
      />

      {view === 'write' ? (
        <JunaWriteView onBackHome={() => backHome('#top')} />
      ) : (
        <main className="relative z-10">
          {/* Acts 1, 2 & 3 (#top -> Zoom into Phone -> #work Featured Showcase) */}
          <JunaHeroPortal onInspectWork={(w) => setSelectedWork(w)} />

          {/* 3-Column Parallax Gallery Wall (#more) with Circular "View" Cursor */}
          <JunaMoreSitesWall onSelectSite={(s) => setSelectedSite(s)} />

          {/* Curved Dome Arch + Word-Reveal About (#about) + Split-Word Glass Services (#services) */}
          <JunaAboutAndServices />

          {/* S-Curve SVG Spline Process Timeline (#goes) */}
          <JunaProcessSection />

          {/* 3-Portrait Expanding Accordion Testimonials + Swiss Awards Table (#awards) */}
          <JunaVoicesAndAwards />

          {/* Bookend 3D Avatar Footer (#contact) */}
          <JunaFooter
            tone={tone}
            onToggleTone={toggleTone}
            onOpenWrite={openWrite}
          />
        </main>
      )}

      {/* Clean Case Study Detail Modal */}
      <JunaWorkDetailModal
        work={selectedWork}
        site={selectedSite}
        onClose={() => {
          setSelectedWork(null);
          setSelectedSite(null);
        }}
        onContact={openWrite}
      />
    </div>
  );
}

export default App;
