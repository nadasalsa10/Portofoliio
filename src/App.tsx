import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { getPortfolioCopy, type Lang } from './data/junaI18n';
import type { FeaturedWorkItem, GallerySiteItem } from './data/junaPortfolio';
import { JunaAboutAndServices } from './components/juna/JunaAboutAndServices';
import { JunaAboutSection } from './components/juna/JunaAboutSection';
import { JunaFooter } from './components/juna/JunaFooter';
import { JunaHeroPortal } from './components/juna/JunaHeroPortal';
import { JunaMoreSitesWall } from './components/juna/JunaMoreSitesWall';
import { JunaNav } from './components/juna/JunaNav';
import { JunaProcessSection } from './components/juna/JunaProcessSection';
import { JunaToolsSection } from './components/juna/JunaToolsSection';
import { JunaVoicesAndAwards } from './components/juna/JunaVoicesAndAwards';
import { JunaWorkDetailModal } from './components/juna/JunaWorkDetailModal';
import { JunaWorkShowcase } from './components/juna/JunaWorkShowcase';
import { JunaWriteView } from './components/juna/JunaWriteView';

const TONE_KEY = 'nada-juna-tone-v1';
const LANG_KEY = 'nada-juna-lang-v1';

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

  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'id') return saved;
    } catch {
      // ignore storage errors
    }
    return 'en';
  });

  const [view, setView] = useState<'home' | 'write'>('home');
  const [selectedWorkId, setSelectedWorkId] = useState<string | null>(null);
  const [selectedSiteId, setSelectedSiteId] = useState<string | null>(null);

  const copy = getPortfolioCopy(lang);
  const selectedWork: FeaturedWorkItem | null =
    selectedWorkId ? copy.featuredWorks.find((w) => w.id === selectedWorkId) ?? null : null;
  const selectedSite: GallerySiteItem | null =
    selectedSiteId ? copy.more.sites.find((s) => s.id === selectedSiteId) ?? null : null;

  useEffect(() => {
    document.documentElement.setAttribute('data-tone', tone);
    try {
      window.localStorage.setItem(TONE_KEY, tone);
    } catch {
      // ignore storage errors
    }
  }, [tone]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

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

  const toggleTone = () => setTone((prev) => (prev === 'pink' ? 'light' : 'pink'));
  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'id' : 'en'));

  const openWrite = () => {
    setSelectedWorkId(null);
    setSelectedSiteId(null);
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
      {/* 4 Vertical Hairline Grid Lines at 20%, 40%, 60%, 80% (.rules) */}
      <div aria-hidden="true" className="jk-rules">
        <span />
        <span />
        <span />
        <span />
      </div>

      {/* Subtle Tactile Film Grain Overlay (.grain) */}
      <div aria-hidden="true" className="jk-grain" />

      {/* Fixed 64px Top Navigation Bar with Globe EN/ID Pill & Light/Pink Toggle */}
      <JunaNav
        tone={tone}
        onToggleTone={toggleTone}
        lang={lang}
        onToggleLang={toggleLang}
        copy={copy.nav}
        view={view}
        onOpenWrite={openWrite}
        onBackHome={backHome}
      />

      {view === 'write' ? (
        <JunaWriteView copy={copy.write} onBackHome={() => backHome('#top')} />
      ) : (
        <main className="relative z-10">
          {/* Acts 1 & 2: 3D Avatar Hero + Floating 3D Folders */}
          <JunaHeroPortal copy={copy} />

          {/* 01 / About Me (#about) — Moved BEFORE Projects, with Airmail Bio Card & 3D Flip Portrait */}
          <JunaAboutSection lang={lang} tone={tone} />

          {/* Sticky 2-Column Featured Work Showcase (#work) */}
          <JunaWorkShowcase
            lang={lang}
            copy={copy}
            onInspectWork={(w) => setSelectedWorkId(w.id)}
          />

          {/* 4-Stage Sticky Zoom-Out 3x3 Gallery Wall (#more) */}
          <JunaMoreSitesWall
            lang={lang}
            copy={copy.more}
            onSelectSite={(s) => setSelectedSiteId(s.id)}
          />

          {/* Curved Dome Arch + Split-Word Glass Services (#services) */}
          <JunaAboutAndServices services={copy.services} />

          {/* Dedicated Kinetic Tech Stack & Tools Section (#tools) */}
          <JunaToolsSection lang={lang} tone={tone} />

          {/* S-Curve SVG Spline Process Timeline (#goes) */}
          <JunaProcessSection copy={copy.process} />

          {/* 3-Portrait Expanding Accordion Testimonials + Swiss Awards Table (#awards) */}
          <JunaVoicesAndAwards voices={copy.voices} awards={copy.awards} />

          {/* Bookend 3D Avatar Footer (#contact) */}
          <JunaFooter
            tone={tone}
            onToggleTone={toggleTone}
            lang={lang}
            onToggleLang={toggleLang}
            copy={copy.footer}
            navCopy={copy.nav}
            onOpenWrite={openWrite}
          />
        </main>
      )}

      {/* Clean Case Study Detail Modal */}
      <JunaWorkDetailModal
        lang={lang}
        work={selectedWork}
        site={selectedSite}
        copy={copy.modal}
        onClose={() => {
          setSelectedWorkId(null);
          setSelectedSiteId(null);
        }}
        onContact={openWrite}
      />
    </div>
  );
}

export default App;
