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
import { MediaPlaceholder } from './MediaPlaceholder';
import { CandleCard, RevealBlock, RevealWords } from './MotionPrimitives';

interface PortfolioShowcaseSectionProps {
  activeTab: PortfolioTabKey;
  onChangeTab: (tab: PortfolioTabKey) => void;
  onInspectProject: (project: PortfolioProject) => void;
}

/**
 * Editorial Portfolio Showcase:
 * 1. Clean Monumental `Portofolio` header
 * 2. 3-Tab Switcher (`Proyek` · `Publikasi & Organisasi` · `Keahlian & Tools`)
 * 3. Labeled Activity & Project Documentation Gallery Slots (zero character imagery)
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
      className="border-b border-line/10 bg-surface-soft/55 py-24 lg:py-32"
    >
      <div className="studio-wrap">
        {/* Clean Editorial Statement Banner */}
        <div className="border-b border-line/10 pb-10 text-center">
          <div className="studio-eyebrow justify-center">
            <span>Karya Terverifikasi · Nada Salsabilah</span>
          </div>
          <RevealWords
            text="Portofolio"
            italicWord="pilihan"
            className="studio-h1 mt-3.5 text-4xl sm:text-5xl lg:text-6xl"
          />

          {/* 3-Tab Pill Switcher */}
          <div
            role="tablist"
            aria-label="Kategori isi portofolio"
            className="mt-8 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-line/15 bg-surface p-1.5 shadow-sm"
          >
            {[
              { id: 'proyek' as const, label: `Proyek (${PORTFOLIO_PROJECTS.length})` },
              { id: 'publikasi' as const, label: 'Publikasi & Organisasi' },
              { id: 'keahlian' as const, label: 'Keahlian & Tools' },
            ].map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onChangeTab(tab.id)}
                  className={`min-h-[38px] rounded-full px-5 text-xs font-semibold transition-all ${
                    selected
                      ? 'bg-rosebrand text-[var(--color-accent-foreground)] shadow-sm'
                      : 'text-ink-muted hover:text-rosebrand'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* TAB 1: PROJECTS SHOWCASE CARDS WITH LABELED MEDIA SLOTS */}
        {activeTab === 'proyek' && (
          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {PORTFOLIO_PROJECTS.map((project, idx) => (
              <RevealBlock key={project.id} delayMs={idx * 80} className="flex">
                <CandleCard
                  glowColor={`${project.accent}1f`}
                  className="studio-card group flex w-full flex-col justify-between p-5"
                >
                  <div>
                    {/* Labeled Visual Mockup Slot (Replaces Fantasy Character Art) */}
                    <MediaPlaceholder
                      src={project.imageUrl}
                      alt={project.title}
                      positionLabel={project.slotPosition}
                      description={project.slotDescription}
                      ratioHint="Rasio 16:10"
                      variant="landscape"
                      className="aspect-[16/10] w-full"
                    />

                    <div className="mt-5 px-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-rosebrand-soft px-3 py-0.5 text-[11px] font-semibold text-rosebrand">
                          {project.category}
                        </span>
                        <span className="text-xs font-medium text-ink-subtle">
                          {project.period}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-xl font-medium leading-snug text-ink transition-colors group-hover:text-rosebrand">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-ink-subtle">
                        {project.role} · {project.context}
                      </p>
                      <p className="mt-3.5 text-sm leading-relaxed text-ink-muted">
                        {project.summary}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-line/10 bg-surface-soft px-2.5 py-1 text-[11px] font-medium text-ink-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-line/10 pt-4">
                    <button
                      type="button"
                      onClick={() => onInspectProject(project)}
                      className="btn-studio-secondary w-full"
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
          <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-2">
            {PUBLICATIONS.map((pub) => (
              <CandleCard key={pub.doiUrl} className="studio-card p-8 sm:p-10">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-rosebrand">
                  <BookOpenText size={17} weight="duotone" aria-hidden="true" />
                  <span>Publikasi Ilmiah Terbit · {pub.year}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-medium leading-snug text-ink">
                  {pub.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">{pub.authors}</p>
                <p className="mt-2 text-xs font-semibold text-sage">{pub.venue}</p>
                <div className="mt-7 border-t border-line/10 pt-5">
                  <a
                    href={pub.doiUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-studio-primary"
                  >
                    <span>Buka Publikasi DOI</span>
                    <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                  </a>
                </div>
              </CandleCard>
            ))}

            {leadership && (
              <CandleCard
                glowColor="rgba(103, 130, 118, 0.14)"
                className="studio-card p-8 sm:p-10"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-sage">
                  <UsersThree size={17} weight="duotone" aria-hidden="true" />
                  <span>Kepemimpinan Organisasi · UMDP</span>
                </div>
                <h3 className="mt-4 font-display text-2xl font-medium text-ink">
                  {leadership.role}
                </h3>
                <p className="mt-1.5 font-display text-base italic text-rosebrand">
                  {leadership.organization}
                </p>
                <p className="mt-1 text-xs font-medium text-ink-subtle">{leadership.period}</p>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {leadership.summary}
                </p>
                <div className="mt-6 rounded-xl border border-dashed border-[var(--color-placeholder-border)] bg-surface-soft px-4 py-3 text-xs text-ink-muted">
                  <strong className="font-semibold text-rosebrand">Slot Sertifikat &amp; SK:</strong>{' '}
                  Siap menampilkan piagam atau sertifikat organisasi saat file dikirim.
                </div>
              </CandleCard>
            )}
          </div>
        )}

        {/* TAB 3: TECHNICAL SKILLS & TOOLS (EXACT FROM CV) */}
        {activeTab === 'keahlian' && (
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <CandleCard key={group.code} className="studio-card p-7">
                <span className="text-xs font-semibold text-rosebrand">{group.code}</span>
                <h3 className="mt-2.5 font-display text-xl font-medium text-ink">
                  {group.title}
                </h3>
                <p className="mt-1 text-xs text-ink-subtle">{group.subtitle}</p>
                <ul className="mt-5 space-y-2.5 border-t border-line/10 pt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ink-muted"
                    >
                      <Check
                        size={15}
                        weight="bold"
                        className="mt-0.5 shrink-0 text-rosebrand"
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

        {/* Activity & Project Documentation Gallery Strip (Clean Labeled Slots) */}
        <div className="mt-24 border-t border-line/10 pt-14">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="studio-eyebrow">
                <span>Galeri Dokumentasi &amp; Aktivitas</span>
              </div>
              <h3 className="studio-h2 mt-3 text-2xl sm:text-3xl">
                Cuplikan Proyek &amp; <span className="studio-italic-accent">kegiatan</span>
              </h3>
            </div>
            <p className="text-xs font-medium text-ink-subtle">
              Setiap bingkai diberi keterangan posisi — siap diisi foto asli
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_SLOTS.map((slot) => (
              <figure key={slot.id} className="studio-card flex flex-col p-4">
                <MediaPlaceholder
                  src={slot.imageUrl}
                  alt={slot.title}
                  positionLabel={slot.positionLabel}
                  description={slot.title}
                  ratioHint="4:3"
                  variant="compact"
                  className="aspect-[4/3] w-full"
                />
                <figcaption className="mt-3.5 px-1">
                  <p className="text-[11px] font-semibold text-rosebrand">{slot.period}</p>
                  <p className="mt-1 font-display text-base font-medium text-ink">
                    {slot.title}
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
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
