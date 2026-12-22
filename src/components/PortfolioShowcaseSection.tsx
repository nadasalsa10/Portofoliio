import { ArrowUpRight, BookOpenText, Check, UsersThree } from '@phosphor-icons/react';
import {
  EXPERIENCE_LIST,
  GALLERY_SLOTS,
  PORTFOLIO_PROJECTS,
  PUBLICATIONS,
  SKILL_GROUPS,
  type PortfolioProject,
} from '../data/vault';
import type { PortfolioTabKey } from './FolderCardsSection';
import { CandleCard, RevealBlock, RevealWords } from './MotionPrimitives';

interface PortfolioShowcaseSectionProps {
  activeTab: PortfolioTabKey;
  onChangeTab: (tab: PortfolioTabKey) => void;
  onInspectProject: (project: PortfolioProject) => void;
}

/**
 * Site-2 Signature Showcase Flow:
 * 1. Monumental `PORTOFOLIO` editorial divider
 * 2. 3-Tab Switcher (`Proyek` · `Publikasi & Akademik` · `Keahlian & Tools`)
 * 3. Activity & Project Documentation Gallery Strip
 */
export function PortfolioShowcaseSection({
  activeTab,
  onChangeTab,
  onInspectProject,
}: PortfolioShowcaseSectionProps) {
  const leadership = EXPERIENCE_LIST.find((e) => e.type === 'Organisasi');

  return (
    <section
      id="portofolio"
      className="border-b border-[var(--hair)] bg-[var(--pitch)] py-24 lg:py-32"
    >
      <div className="vault-wrap">
        {/* Dramatic Architectural PORTOFOLIO Statement Banner (Inspired by Site 2's portal divider) */}
        <div className="border-b border-[var(--hair)] pb-12 text-center">
          <div className="vault-eyebrow justify-center">
            <span>KARYA TERVERIFIKASI · NADA SALSABILAH</span>
          </div>
          <RevealWords
            text="PORTOFOLIO"
            className="vault-h1 mt-4 text-5xl tracking-[0.14em] sm:text-6xl lg:text-7xl"
          />

          {/* 3-Tab Switcher (Matches Site 2's Projects / Certificates / Awards tabs) */}
          <div
            role="tablist"
            aria-label="Kategori isi portofolio"
            className="mt-9 inline-flex flex-wrap items-center justify-center gap-2 border border-[var(--hair)] bg-soot/90 p-1.5"
          >
            {[
              { id: 'proyek' as const, label: `Proyek (${PORTFOLIO_PROJECTS.length})` },
              { id: 'publikasi' as const, label: `Publikasi & Organisasi` },
              { id: 'keahlian' as const, label: `Keahlian & Tools` },
            ].map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onChangeTab(tab.id)}
                  className={`min-h-[38px] px-5 font-mono text-[10.5px] uppercase tracking-[0.22em] transition-colors ${
                    selected
                      ? 'bg-[var(--gold)] font-medium text-[var(--pitch)]'
                      : 'text-[var(--vellum-2)] hover:text-[var(--gold-2)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: PROJECTS SHOWCASE CARDS */}
        {activeTab === 'proyek' && (
          <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {PORTFOLIO_PROJECTS.map((project, idx) => (
              <RevealBlock key={project.id} delayMs={idx * 80} className="flex">
                <CandleCard
                  glowColor={`${project.accent}2e`}
                  className="gb group flex w-full flex-col justify-between bg-crypt/90"
                >
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--hair)] bg-[var(--soot)]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover object-top opacity-80 saturate-[0.8] contrast-115 transition-all duration-500 group-hover:scale-105 group-hover:opacity-100 group-hover:saturate-100"
                      />
                      <div className="absolute left-3 top-3 border border-gold/50 bg-pitch/85 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--gold-2)]">
                        {project.category}
                      </div>
                      <div className="absolute bottom-3 right-3 border border-[var(--hair)] bg-pitch/85 px-2.5 py-1 font-mono text-[9.5px] text-[var(--vellum)]">
                        {project.metricValue}
                      </div>
                    </div>

                    <div className="p-6">
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[var(--gold)]">
                        {project.period}
                      </p>
                      <h3 className="mt-2 font-display text-xl leading-snug tracking-[0.03em] text-[var(--vellum)] transition-colors group-hover:text-[var(--gold-2)]">
                        {project.title}
                      </h3>
                      <p className="mt-1 font-serif text-sm italic text-[var(--mute)]">
                        {project.role} · {project.context}
                      </p>
                      <p className="mt-4 font-serif text-[15px] leading-relaxed text-[var(--vellum-2)]">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-[var(--hair)] bg-[var(--soot)] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--mute)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[var(--hair)] p-6 pt-4">
                    <button
                      type="button"
                      onClick={() => onInspectProject(project)}
                      className="btn-vault-ghost gb w-full"
                    >
                      <span>Lihat Studi Kasus</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </button>
                  </div>
                </CandleCard>
              </RevealBlock>
            ))}
          </div>
        )}

        {/* TAB 2: PUBLICATIONS & LEADERSHIP */}
        {activeTab === 'publikasi' && (
          <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {PUBLICATIONS.map((pub) => (
              <CandleCard key={pub.doiUrl} className="gb bg-crypt/90 p-8 sm:p-10">
                <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--gold)]">
                  <BookOpenText size={16} aria-hidden="true" />
                  <span>PUBLIKASI ILMIAH TERBIT · {pub.year}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl leading-snug text-[var(--vellum)]">
                  {pub.title}
                </h3>
                <p className="mt-3 font-serif text-base italic text-[var(--vellum-2)]">
                  {pub.authors}
                </p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--gold-2)]">
                  {pub.venue}
                </p>
                <div className="mt-7 border-t border-[var(--hair)] pt-5">
                  <a
                    href={pub.doiUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-vault-gold"
                  >
                    <span>Buka Publikasi DOI</span>
                    <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                  </a>
                </div>
              </CandleCard>
            ))}

            {leadership && (
              <CandleCard
                glowColor="rgba(82, 122, 106, 0.22)"
                className="gb bg-crypt/90 p-8 sm:p-10"
              >
                <div className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--gold)]">
                  <UsersThree size={16} aria-hidden="true" />
                  <span>KEPEMIMPINAN ORGANISASI · UMDP</span>
                </div>
                <h3 className="mt-4 font-display text-2xl text-[var(--vellum)]">
                  {leadership.role}
                </h3>
                <p className="mt-2 font-serif text-base italic text-[var(--gold-2)]">
                  {leadership.organization}
                </p>
                <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[var(--mute)]">
                  {leadership.period}
                </p>
                <p className="mt-4 font-serif text-base leading-relaxed text-[var(--vellum-2)]">
                  {leadership.summary}
                </p>
                <p className="mt-6 border-t border-[var(--hair)] pt-4 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[var(--mute)]">
                  Slot sertifikat &amp; penghargaan tambahan siap ditambahkan saat file dikirim.
                </p>
              </CandleCard>
            )}
          </div>
        )}

        {/* TAB 3: TECHNICAL SKILLS & TOOLS (EXACT FROM CV) */}
        {activeTab === 'keahlian' && (
          <div className="mt-14 grid grid-cols-1 border-l border-t border-[var(--hair)] sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <CandleCard
                key={group.code}
                className="border-b border-r border-[var(--hair)] bg-crypt/80 p-7"
              >
                <span className="font-mono text-xs text-[var(--gold)]">{group.code}</span>
                <h3 className="mt-3 font-display text-xl text-[var(--vellum)]">{group.title}</h3>
                <p className="mt-1 font-serif text-sm italic text-[var(--mute)]">
                  {group.subtitle}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-[var(--hair)] pt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 font-serif text-[15px] text-[var(--vellum-2)]"
                    >
                      <Check
                        size={14}
                        weight="bold"
                        className="mt-1 shrink-0 text-[var(--gold)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CandleCard>
            ))}
          </div>
        )}

        {/* Site-2 Style Activity & Documentation Gallery Strip */}
        <div className="mt-24 border-t border-[var(--hair)] pt-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="vault-eyebrow">
                <span>GALERI DOKUMENTASI &amp; AKTIVITAS</span>
              </div>
              <h3 className="vault-h2 mt-3 text-2xl sm:text-3xl">
                Cuplikan Proyek &amp; <span className="vault-italic-gold">kegiatan</span>
              </h3>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--mute)]">
              Siap diganti foto dokumentasi asli
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_SLOTS.map((slot) => (
              <figure
                key={slot.id}
                className="group relative overflow-hidden border border-[var(--hair)] bg-[var(--crypt)]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={slot.image}
                    alt={slot.title}
                    className="h-full w-full object-cover object-top opacity-75 saturate-[0.75] transition-all duration-500 group-hover:scale-105 group-hover:opacity-95 group-hover:saturate-100"
                  />
                </div>
                <figcaption className="border-t border-[var(--hair)] p-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--gold)]">
                    {slot.period}
                  </p>
                  <p className="mt-1 font-display text-sm text-[var(--vellum)]">{slot.title}</p>
                  <p className="mt-0.5 font-serif text-xs italic text-[var(--mute)]">
                    {slot.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
