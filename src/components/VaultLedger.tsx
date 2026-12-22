import { useState } from 'react';
import { ArrowUpRight } from '@phosphor-icons/react';
import {
  PORTFOLIO_PROJECTS,
  PROJECT_CATEGORIES,
  type PortfolioProject,
  type ProjectCategory,
} from '../data/vault';
import { RevealBlock, RevealWords } from './MotionPrimitives';

interface VaultLedgerProps {
  onInspectProject: (project: PortfolioProject) => void;
}

export function VaultLedger({ onInspectProject }: VaultLedgerProps) {
  const [filter, setFilter] = useState<ProjectCategory>('SEMUA');

  const visibleProjects =
    filter === 'SEMUA'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="proyek" className="border-b border-[var(--hair)] bg-[var(--soot)] py-24 lg:py-32">
      <div className="vault-wrap">
        {/* Asymmetric 2-Column Section Header */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-[var(--hair)] pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="vault-eyebrow">
              <span>DAFTAR PROYEK &amp; KARYA · SEMESTER 1—5</span>
            </div>
            <RevealWords
              text="KARYA AKADEMIK & PROYEK"
              italicWord="pilihan"
              className="vault-h2 mt-4 text-3xl sm:text-5xl"
            />
          </div>
          <RevealBlock delayMs={120} className="lg:col-span-5">
            <p className="font-serif text-lg leading-relaxed text-[var(--vellum-2)]">
              Kumpulan proyek mata kuliah dan pengembangan mandiri selama studi Sistem Informasi.
              Klik salah satu baris untuk melihat detail studi kasus.
            </p>
          </RevealBlock>
        </div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter proyek berdasarkan kategori"
          className="flex flex-wrap items-center gap-2 border-b border-[var(--hair)] py-5"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`min-h-[34px] border px-3.5 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                  active
                    ? 'border-[var(--gold-2)] bg-gold/15 text-[var(--gold-2)]'
                    : 'border-[var(--hair)] bg-crypt/50 text-[var(--mute)] hover:border-gold/40 hover:text-[var(--vellum)]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Hairline-Separated Project Rows */}
        <div className="divide-y divide-[var(--hair)] border-b border-[var(--hair)]">
          {visibleProjects.map((entry, idx) => (
            <RevealBlock key={entry.id} delayMs={idx * 65}>
              <button
                type="button"
                onClick={() => onInspectProject(entry)}
                className="group grid w-full grid-cols-1 items-center gap-6 py-8 text-left transition-colors duration-300 hover:bg-crypt/65 md:grid-cols-12 md:px-4"
              >
                {/* Left: Project Thumbnail & Identity */}
                <div className="flex items-center gap-5 md:col-span-4">
                  <span className="font-mono text-xs font-light tracking-[0.22em] text-[var(--mute)]">
                    {entry.code}
                  </span>
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden border border-[var(--hair)] bg-[var(--pitch)]">
                    <img
                      src={entry.image}
                      alt={entry.title}
                      className="h-full w-full object-cover object-top saturate-[0.72] contrast-115 transition-all duration-500 group-hover:scale-108 group-hover:saturate-100"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg tracking-[0.04em] text-[var(--vellum)] transition-colors group-hover:text-[var(--gold-2)]">
                      {entry.title}
                    </h3>
                    <p className="mt-1 font-mono text-[9.5px] font-light uppercase tracking-[0.16em] text-[var(--mute)]">
                      {entry.courseOrContext}
                    </p>
                  </div>
                </div>

                {/* Center: Project Summary & Role */}
                <div className="md:col-span-5 md:px-3">
                  <p className="font-serif text-[17px] italic leading-relaxed text-[var(--vellum-2)]">
                    {entry.quote}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-2 font-mono text-[9.5px] font-light uppercase tracking-[0.18em] text-[var(--mute)]">
                    <span className="text-[var(--gold)]">{entry.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{entry.role}</span>
                  </div>
                </div>

                {/* Right: Badge & Case Study Trigger */}
                <div className="flex items-center justify-between gap-4 md:col-span-3 md:flex-col md:items-end md:text-right">
                  <div>
                    <p className="font-display text-3xl tabular-nums tracking-tight text-[var(--gold-2)] sm:text-4xl">
                      {entry.metricValue}
                    </p>
                    <p className="mt-1 font-mono text-[9px] font-light uppercase tracking-[0.18em] text-[var(--mute)]">
                      {entry.metricUnit}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--gold)] transition-transform group-hover:translate-x-1">
                    <span>Detail Proyek · {entry.year}</span>
                    <ArrowUpRight size={13} weight="bold" aria-hidden="true" />
                  </span>
                </div>
              </button>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
