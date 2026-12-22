import { useEffect, useRef } from 'react';
import { ArrowUpRight, Check, X } from '@phosphor-icons/react';
import type { PortfolioProject } from '../data/vault';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div
        className="fixed inset-0 bg-[var(--modal-scrim)] backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="gb relative z-10 w-full max-w-2xl overflow-hidden bg-[var(--modal-bg)] shadow-[0_40px_110px_rgba(0,0,0,0.95)]">
        <div
          className="h-[2px] w-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
          }}
        />

        <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] font-light uppercase tracking-[0.24em] text-[var(--gold)]">
                PROYEK {project.code} · {project.category} · {project.period}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl tracking-[0.04em] text-[var(--vellum)] sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 font-serif text-base italic text-[var(--vellum-2)]">
                {project.role} — {project.context}
              </p>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup detail proyek"
              className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--hair)] bg-[var(--pitch)] text-[var(--vellum-2)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold-2)]"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          <div className="my-6 h-px bg-[var(--hair)]" />

          <p className="font-serif text-lg leading-relaxed text-[var(--vellum)]">
            {project.description}
          </p>

          <div className="mt-6 flex items-baseline justify-between gap-4 border border-[var(--hair)] bg-pitch/80 px-5 py-4">
            <span className="font-mono text-[10px] font-light uppercase tracking-[0.22em] text-[var(--mute)]">
              CAKUPAN UTAMA
            </span>
            <div className="text-right">
              <span className="font-display text-2xl text-[var(--gold-2)]">
                {project.metricValue}
              </span>
              <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--vellum-2)]">
                {project.metricUnit}
              </span>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="font-mono text-[10px] font-light uppercase tracking-[0.26em] text-[var(--gold)]">
              KONTRIBUSI &amp; DELIVERABLES
            </h4>
            <ul className="mt-3.5 space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 font-serif text-base leading-relaxed text-[var(--vellum-2)]"
                >
                  <Check
                    size={15}
                    weight="bold"
                    className="mt-1.5 shrink-0 text-[var(--gold)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="border border-[var(--hair)] bg-[var(--pitch)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--vellum-2)]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hair)] pt-6">
            <div className="flex flex-wrap gap-3">
              {project.relatedDoi ? (
                <a
                  href={project.relatedDoi}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-vault-gold"
                >
                  <span>Baca Publikasi DOI</span>
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </a>
              ) : (
                <a href="#kontak" onClick={onClose} className="btn-vault-gold">
                  <span>Diskusikan Proyek Ini</span>
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </a>
              )}
            </div>
            <button type="button" onClick={onClose} className="btn-vault-ghost gb">
              Kembali ke Portofolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
