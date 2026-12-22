import { useState } from 'react';
import { BookGate } from './components/BookGate';
import { ProjectModal } from './components/ProjectModal';
import { VaultAnatomy } from './components/VaultAnatomy';
import { VaultAtmosphere } from './components/VaultAtmosphere';
import { VaultCharters } from './components/VaultCharters';
import { VaultDescent } from './components/VaultDescent';
import { VaultHero } from './components/VaultHero';
import { VaultHouses } from './components/VaultHouses';
import { VaultLedger } from './components/VaultLedger';
import { VaultNav } from './components/VaultNav';
import { VaultOathFooter } from './components/VaultOathFooter';
import type { PortfolioProject } from './data/vault';

export function App() {
  const [enteredVault, setEnteredVault] = useState(false);
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const handleUnlock = () => {
    setEnteredVault(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleReturnToCodex = () => {
    setSelectedProject(null);
    setEnteredVault(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  if (!enteredVault) {
    return <BookGate onUnlock={handleUnlock} />;
  }

  return (
    <div className="custom-cursor-scope animate-vault-enter relative min-h-screen bg-[var(--soot)] text-[var(--vellum)]">
      <VaultAtmosphere />
      <VaultNav onReturnToCodex={handleReturnToCodex} />

      <main className="relative z-10">
        <VaultHero />
        <VaultDescent />
        <VaultAnatomy />
        <VaultHouses />
        <VaultLedger onInspectProject={setSelectedProject} />
        <VaultCharters />
        <VaultOathFooter onReturnToCodex={handleReturnToCodex} />
      </main>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}

export default App;
