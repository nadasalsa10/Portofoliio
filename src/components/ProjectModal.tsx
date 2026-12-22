import { useEffect, useRef } from 'react';
import { ArrowUpRight, Check, X } from '@phosphor-icons/react';
import type { PortfolioProject } from '../data/vault';
import { MediaPlaceholder } from './MediaPlaceholder';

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

      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-[var(--color-border-strong)] bg-surface shadow-2xl">
        <div
          className="h-1 w-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
          }}
        />

        <div className="max-h-[85vh] overflow-y-auto p-6 sm:p-9">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-rosebrand">
                Proyek {project.code} · {project.category} · {project.period}
              </p>
              <h3
                id="project-modal-title"
                className="mt-2 font-display text-2xl font-medium text-ink sm:text-3xl"
              >
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-ink-muted">
                {project.role} — {project.context}
              </p>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup detail proyek"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line/15 bg-surface-soft text-ink-muted transition-colors hover:border-rosebrand hover:text-rosebrand"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>

          <div className="mt-6">
            <MediaPlaceholder
              src={project.imageUrl}
              alt={project.title}
              positionLabel={project.slotPosition}
              description={project.slotDescription}
              ratioHint="Rasio 16:9"
              variant="landscape"
              className="aspect-[16/9] w-full"
            />
          </div>

          <p className="mt-6 text-[15.5px] leading-relaxed text-ink-muted">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line/10 bg-surface-soft px-5 py-4">
            <span className="text-xs font-semibold uppercase tracking-[0.1em] text-ink-subtle">
              Cakupan Utama
            </span>
            <div className="text-right">
              <span className="font-display text-xl font-medium text-rosebrand">
                {project.metricValue}
              </span>
              <span className="ml-2 text-xs text-ink-muted">{project.metricUnit}</span>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-rosebrand">
              Kontribusi &amp; Deliverables
            </h4>
            <ul className="mt-3.5 space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted"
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
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-line/10 bg-surface-soft px-3 py-1 text-xs font-medium text-ink-muted"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line/10 pt-6">
            <div className="flex flex-wrap gap-3">
              {project.relatedDoi ? (
                <a
                  href={project.relatedDoi}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-studio-primary"
                >
                  <span>Baca Publikasi DOI</span>
                  <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                </a>
              ) : (
                <a href="#kontak" onClick={onClose} className="btn-studio-primary">
                  <span>Diskusikan Proyek Ini</span>
                  <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                </a>
              )}
            </div>
            <button type="button" onClick={onClose} className="btn-studio-secondary">
              Kembali ke Portofolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
