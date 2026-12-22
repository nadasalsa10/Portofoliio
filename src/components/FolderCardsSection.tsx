import { ArrowUpRight, BookOpenText, Code, Layout } from '@phosphor-icons/react';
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
  peeks: [
    { badge: string; title: string; ratio: string },
    { badge: string; title: string; ratio: string },
  ];
}> = [
  {
    tab: 'proyek',
    count: `${PORTFOLIO_PROJECTS.length} Proyek`,
    label: 'Proyek & Kerja Praktik',
    subtitle: 'CV Xentra · Museum Al-Qur’an Akbar · NUSALEKA',
    accent: '#9D5C63',
    peeks: [
      { badge: 'Slot 01', title: 'Dashboard Stok', ratio: 'Figma UI' },
      { badge: 'Slot 02', title: 'Booking QRIS', ratio: 'Mobile Flow' },
    ],
  },
  {
    tab: 'publikasi',
    count: `${PUBLICATIONS.length} Publikasi`,
    label: 'Publikasi & Organisasi',
    subtitle: 'MDP Student Conference 2026 · UKM Sendrata UMDP',
    accent: '#678276',
    peeks: [
      { badge: 'Jurnal', title: 'DOI Vol. 5(2)', ratio: 'MDP 2026' },
      { badge: 'Kampus', title: 'Creative Lead', ratio: 'Sendrata' },
    ],
  },
  {
    tab: 'keahlian',
    count: `${SKILL_GROUPS.length} Bidang`,
    label: 'Keahlian & Tech Stack',
    subtitle: 'Figma · Dashboard · RESTful API · NoSQL · Postman',
    accent: '#B8926A',
    peeks: [
      { badge: 'Design', title: 'Figma & Wireframe', ratio: 'UI/UX' },
      { badge: 'Web API', title: 'REST · NoSQL · JWT', ratio: 'Postman' },
    ],
  },
];

/**
 * 3 Interactive 3D Peeking Editorial Folder Cards (NO fantasy characters):
 * Hovering smoothly fans & lifts the miniature labeled preview cards out of each folder.
 * Clicking jumps straight to that tab in #portofolio.
 */
export function FolderCardsSection({ onSelectFolder }: FolderCardsSectionProps) {
  const handlePick = (tab: PortfolioTabKey) => {
    onSelectFolder(tab);
    document.getElementById('portofolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const renderIcon = (tab: PortfolioTabKey) => {
    if (tab === 'proyek') return <Layout size={15} weight="duotone" aria-hidden="true" />;
    if (tab === 'publikasi') return <BookOpenText size={15} weight="duotone" aria-hidden="true" />;
    return <Code size={15} weight="duotone" aria-hidden="true" />;
  };

  return (
    <section className="border-b border-line/10 bg-canvas py-20 lg:py-28">
      <div className="studio-wrap">
        <div className="mb-14 text-center">
          <div className="studio-eyebrow justify-center">
            <span>Arsip Karya · Akses Cepat</span>
          </div>
          <RevealWords
            text="Jelajahi Folder"
            italicWord="portofolio"
            className="studio-h2 mt-3.5 text-3xl sm:text-4xl"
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
                  className="ml-5 h-7 w-28 rounded-t-xl border border-b-0 border-[var(--color-border-strong)] bg-surface-soft transition-colors group-hover:border-rosebrand"
                />

                {/* Folder Body + Peeking Miniature Labeled Cards */}
                <div className="studio-card relative overflow-visible p-6 pt-16 transition-transform duration-300 group-hover:-translate-y-1.5">
                  {/* Left Peeking Editorial Mini-Card */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-9 left-6 flex h-24 w-32 -rotate-6 flex-col justify-between rounded-xl border border-dashed border-[var(--color-placeholder-border)] bg-surface p-3 shadow-md transition-all duration-500 ease-out group-hover:-translate-y-4 group-hover:-rotate-12"
                  >
                    <span
                      className="text-[10px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: folder.accent }}
                    >
                      {folder.peeks[0].badge}
                    </span>
                    <div>
                      <p className="font-display text-xs font-medium text-ink">
                        {folder.peeks[0].title}
                      </p>
                      <p className="text-[10px] text-ink-subtle">{folder.peeks[0].ratio}</p>
                    </div>
                  </div>

                  {/* Right Peeking Editorial Mini-Card */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-11 right-6 flex h-24 w-32 rotate-6 flex-col justify-between rounded-xl border border-dashed border-[var(--color-placeholder-border)] bg-surface-soft p-3 shadow-md transition-all duration-500 ease-out group-hover:-translate-y-5 group-hover:rotate-12"
                  >
                    <span
                      className="text-[10px] font-semibold uppercase tracking-[0.06em]"
                      style={{ color: folder.accent }}
                    >
                      {folder.peeks[1].badge}
                    </span>
                    <div>
                      <p className="font-display text-xs font-medium text-ink">
                        {folder.peeks[1].title}
                      </p>
                      <p className="text-[10px] text-ink-subtle">{folder.peeks[1].ratio}</p>
                    </div>
                  </div>

                  {/* Front Pocket Lip */}
                  <div className="relative z-10 border-t border-line/10 pt-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="inline-flex items-center gap-1.5 text-xs font-semibold"
                        style={{ color: folder.accent }}
                      >
                        {renderIcon(folder.tab)}
                        <span>{folder.count}</span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="text-rosebrand transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-2 font-display text-xl font-medium text-ink group-hover:text-rosebrand">
                      {folder.label}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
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
