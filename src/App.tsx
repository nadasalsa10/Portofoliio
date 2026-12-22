import { useState } from 'react';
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

export function App() {
  const [enteredPortfolio, setEnteredPortfolio] = useState(false);
  const [activePortfolioTab, setActivePortfolioTab] = useState<PortfolioTabKey>('proyek');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [cvOpen, setCvOpen] = useState(false);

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
    return <BookGate onUnlock={handleUnlock} />;
  }

  return (
    <div className="custom-cursor-scope animate-vault-enter relative min-h-screen bg-[var(--soot)] text-[var(--vellum)]">
      <VaultAtmosphere />
      <VaultNav
        onReturnToCodex={handleReturnToCodex}
        onOpenCv={() => setCvOpen(true)}
      />

      <main className="relative z-10">
        {/* 1. Living Atmospheric Hero + Three.js 3D Cards */}
        <VaultHero onOpenCv={() => setCvOpen(true)} />

        {/* 2. Symmetric 3-Col Student About + Formal Photo Frame + View CV */}
        <StudentAboutSection onOpenCv={() => setCvOpen(true)} />

        {/* 3. Side-by-Side 2-Col Education (UMDP + DOI Paper) & Experience Timeline */}
        <EducationExperienceSection />

        {/* 4. 3 Interactive 3D Peeking Folder Cards */}
        <FolderCardsSection onSelectFolder={setActivePortfolioTab} />

        {/* 5. Tabbed Portfolio Showcase (Proyek / Publikasi / Keahlian) + Gallery */}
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
