import { useEffect, useState } from 'react';
import { BookGate } from './components/BookGate';
import { ContactGuestbookSection } from './components/ContactGuestbookSection';
import { CvPreviewModal } from './components/CvPreviewModal';
import { EducationExperienceSection } from './components/EducationExperienceSection';
import { FolderCardsSection, type PortfolioTabKey } from './components/FolderCardsSection';
import { PortfolioShowcaseSection } from './components/PortfolioShowcaseSection';
import { ProjectModal } from './components/ProjectModal';
import { StudentAboutSection } from './components/StudentAboutSection';
import { VaultAtmosphere } from './components/VaultAtmosphere';
import { VaultHero } from './components/VaultHero';
import { VaultNav } from './components/VaultNav';
import type { PortfolioProject } from './data/vault';

const THEME_STORAGE_KEY = 'nada-portfolio-theme';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore storage errors
    }
    return 'light';
  });

  const [enteredPortfolio, setEnteredPortfolio] = useState(false);
  const [activePortfolioTab, setActivePortfolioTab] = useState<PortfolioTabKey>('proyek');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleUnlock = () => {
    setEnteredPortfolio(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleReturnToCodex = () => {
    setSelectedProject(null);
    setCvOpen(false);
    setEnteredPortfolio(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  if (!enteredPortfolio) {
    return (
      <BookGate
        onUnlock={handleUnlock}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />
    );
  }

  return (
    <div className="animate-studio-enter relative min-h-screen bg-canvas text-ink transition-colors duration-300">
      <VaultAtmosphere />
      <VaultNav
        onReturnToCodex={handleReturnToCodex}
        onOpenCv={() => setCvOpen(true)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="relative z-10">
        {/* 1. Soft Silk-Aurora Hero + Three.js Editorial 3D Cards */}
        <VaultHero onOpenCv={() => setCvOpen(true)} theme={theme} />

        {/* 2. Symmetric 3-Col Student About + Labeled Official Portrait Slot + View CV */}
        <StudentAboutSection onOpenCv={() => setCvOpen(true)} />

        {/* 3. Side-by-Side 2-Col Education (UMDP + DOI Paper) & Experience Timeline */}
        <EducationExperienceSection />

        {/* 4. 3 Interactive 3D Peeking Editorial Folder Cards (No Character Art) */}
        <FolderCardsSection onSelectFolder={setActivePortfolioTab} />

        {/* 5. Tabbed Portfolio Showcase (Proyek / Publikasi / Keahlian) + Labeled Gallery Slots */}
        <PortfolioShowcaseSection
          activeTab={activePortfolioTab}
          onChangeTab={setActivePortfolioTab}
          onInspectProject={setSelectedProject}
        />

        {/* 6. 2-Col Contact + Find Me + Interactive Buku Tamu + Official Footer */}
        <ContactGuestbookSection onReturnToCodex={handleReturnToCodex} />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <CvPreviewModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}

export default App;
