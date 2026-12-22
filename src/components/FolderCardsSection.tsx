import { ArrowUpRight } from '@phosphor-icons/react';
import { PORTFOLIO_PROJECTS, PUBLICATIONS, SKILL_GROUPS } from '../data/vault';
import { RevealBlock, RevealWords } from './MotionPrimitives';

export type PortfolioTabKey = 'proyek' | 'publikasi' | 'keahlian';

interface FolderCardsSectionProps {
  onSelectFolder: (tab: PortfolioTabKey) => void;
}

const FOLDERS: Array<{
  tab: PortfolioTabKey;
  count: string;
  label: string;
  subtitle: string;
  accent: string;
  peeks: [string, string];
}> = [
  {
    tab: 'proyek',
    count: `${PORTFOLIO_PROJECTS.length} Proyek`,
    label: 'Proyek & Kerja Praktik',
    subtitle: 'CV Xentra · Museum Al-Qur’an Akbar · NUSALEKA',
    accent: '#c8a24e',
    peeks: ['/images/realm/card-architect.jpg', '/images/realm/card-runesmith.jpg'],
  },
  {
    tab: 'publikasi',
    count: `${PUBLICATIONS.length} Publikasi`,
    label: 'Publikasi & Kepemimpinan',
    subtitle: 'MDP Student Conference 2026 · UKM Sendrata UMDP',
    accent: '#527a6a',
    peeks: ['/images/realm/card-alchemist.jpg', '/images/realm/card-hero-mascot.jpg'],
  },
  {
    tab: 'keahlian',
    count: `${SKILL_GROUPS.length} Bidang`,
    label: 'Keahlian & Tech Stack',
    subtitle: 'Figma · Dashboard · RESTful API · NoSQL · Postman',
    accent: '#9e2e38',
    peeks: ['/images/realm/guardian-left.jpg', '/images/realm/card-architect.jpg'],
  },
];

/**
 * Site-2 Iconic 3 Interactive 3D Peeking Folder Cards:
 * Hovering smoothly fans & lifts the inner preview cards out of each gilded dark folder.
 * Clicking jumps straight to that tab in #portofolio.
 */
export function FolderCardsSection({ onSelectFolder }: FolderCardsSectionProps) {
  const handlePick = (tab: PortfolioTabKey) => {
    onSelectFolder(tab);
    document.getElementById('portofolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="border-b border-[var(--hair)] bg-[var(--soot)] py-20 lg:py-28">
      <div className="vault-wrap">
        <div className="mb-14 text-center">
          <div className="vault-eyebrow justify-center">
            <span>ARSIP KARYA · AKSES CEPAT</span>
          </div>
          <RevealWords
            text="JELAJAHI FOLDER"
            italicWord="portofolio"
            className="vault-h2 mt-4 text-3xl sm:text-4xl"
          />
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {FOLDERS.map((folder, idx) => (
            <RevealBlock key={folder.tab} delayMs={idx * 90}>
              <button
                type="button"
                onClick={() => handlePick(folder.tab)}
                className="group relative flex w-full flex-col items-stretch pt-12 text-left"
              >
                {/* Back Folder Tab */}
                <div
                  aria-hidden="true"
                  className="ml-4 h-7 w-28 border border-b-0 border-gold/40 bg-[var(--crypt)] transition-colors group-hover:border-[var(--gold-2)]"
                />

                {/* Folder Body + Peeking Inner Art Plates */}
                <div className="gb relative overflow-visible bg-crypt/95 p-6 pt-16 transition-transform duration-300 group-hover:-translate-y-1.5">
                  {/* Left Peeking Preview Card */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-9 left-6 h-24 w-28 -rotate-6 overflow-hidden border border-gold/55 bg-[var(--pitch)] shadow-[0_14px_28px_rgba(0,0,0,0.85)] transition-all duration-500 ease-out group-hover:-translate-y-4 group-hover:-rotate-12"
                  >
                    <img
                      src={folder.peeks[0]}
                      alt=""
                      className="h-full w-full object-cover object-top brightness-90"
                    />
                  </div>

                  {/* Right Peeking Preview Card */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-11 right-8 h-24 w-28 rotate-6 overflow-hidden border border-gold/55 bg-[var(--pitch)] shadow-[0_14px_28px_rgba(0,0,0,0.85)] transition-all duration-500 ease-out group-hover:-translate-y-5 group-hover:rotate-12"
                  >
                    <img
                      src={folder.peeks[1]}
                      alt=""
                      className="h-full w-full object-cover object-top brightness-90"
                    />
                  </div>

                  {/* Front Pocket Lip */}
                  <div className="relative z-10 border-t border-[var(--hair)] pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono text-[10px] uppercase tracking-[0.24em]"
                        style={{ color: folder.accent }}
                      >
                        {folder.count}
                      </span>
                      <ArrowUpRight
                        size={15}
                        className="text-[var(--gold)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-2 font-display text-xl tracking-[0.04em] text-[var(--vellum)] group-hover:text-[var(--gold-2)]">
                      {folder.label}
                    </h3>
                    <p className="mt-1.5 font-serif text-sm italic text-[var(--vellum-2)]">
                      {folder.subtitle}
                    </p>
                  </div>
                </div>
              </button>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
