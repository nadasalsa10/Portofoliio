import { useEffect, useRef } from 'react';
import { ArrowUpRight, Printer, X } from '@phosphor-icons/react';
import {
  EDUCATION_LIST,
  EXPERIENCE_LIST,
  PORTFOLIO_PROJECTS,
  PUBLICATIONS,
  SKILL_GROUPS,
  STUDENT_PROFILE,
} from '../data/vault';

interface CvPreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvPreviewModal({ open, onClose }: CvPreviewModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
    >
      <div
        className="fixed inset-0 bg-[var(--modal-scrim)] backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-3xl border border-[var(--color-border-strong)] bg-surface shadow-2xl">
        <div className="max-h-[86vh] overflow-y-auto p-6 sm:p-10">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-line/10 pb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-rosebrand">
                Curriculum Vitae · Resmi
              </p>
              <h2
                id="cv-modal-title"
                className="mt-1.5 font-display text-2xl font-medium text-ink sm:text-3xl"
              >
                {STUDENT_PROFILE.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-rosebrand">
                {STUDENT_PROFILE.headline}
              </p>
              <p className="mt-2 text-xs text-ink-subtle">
                {STUDENT_PROFILE.email} · {STUDENT_PROFILE.phone} · {STUDENT_PROFILE.location}
              </p>
            </div>

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau CV"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line/15 bg-surface-soft text-ink-muted transition-colors hover:border-rosebrand hover:text-rosebrand"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>

          {/* Objective */}
          <div className="mt-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-rosebrand">
              Ringkasan Profil
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {STUDENT_PROFILE.objective}
            </p>
          </div>

          {/* Education */}
          <div className="mt-6 border-t border-line/10 pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-rosebrand">
              Pendidikan
            </h3>
            {EDUCATION_LIST.map((edu) => (
              <div
                key={edu.institution}
                className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2"
              >
                <div>
                  <p className="font-display text-base font-medium text-ink">{edu.degree}</p>
                  <p className="text-sm text-ink-muted">
                    {edu.institution} — {edu.location}
                  </p>
                </div>
                <div className="text-right text-xs font-medium text-rosebrand">
                  <p>{edu.period}</p>
                  <p>{edu.gpa}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Experience & Projects */}
          <div className="mt-6 border-t border-line/10 pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-rosebrand">
              Pengalaman &amp; Proyek
            </h3>
            <div className="mt-3 space-y-4">
              {PORTFOLIO_PROJECTS.map((proj) => (
                <div key={proj.id} className="border-l-2 border-rosebrand/35 pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-base font-medium text-ink">{proj.title}</p>
                    <span className="text-xs font-medium text-rosebrand">{proj.period}</span>
                  </div>
                  <p className="text-xs text-ink-subtle">
                    {proj.role} · {proj.context}
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">{proj.summary}</p>
                </div>
              ))}
              {EXPERIENCE_LIST.filter((e) => e.type === 'Organisasi').map((org) => (
                <div key={org.organization} className="border-l-2 border-sage/50 pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-base font-medium text-ink">
                      {org.role} — {org.organization}
                    </p>
                    <span className="text-xs font-medium text-sage">{org.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-ink-muted">{org.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Publications */}
          <div className="mt-6 border-t border-line/10 pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-rosebrand">
              Publikasi Ilmiah
            </h3>
            {PUBLICATIONS.map((pub) => (
              <div key={pub.doiUrl} className="mt-2.5">
                <p className="text-sm leading-relaxed text-ink-muted">
                  {pub.authors} ({pub.year}). <em className="text-ink">{pub.title}</em>.{' '}
                  {pub.venue}.
                </p>
                <a
                  href={pub.doiUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-rosebrand hover:underline"
                >
                  <span>{pub.doiLabel}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="mt-6 border-t border-line/10 pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-rosebrand">
              Keahlian Teknis &amp; Bahasa
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SKILL_GROUPS.map((g) => (
                <div key={g.code} className="rounded-xl border border-line/10 bg-surface-soft p-3.5">
                  <p className="text-xs font-semibold text-rosebrand">{g.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {g.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line/10 pt-5">
            <div className="flex flex-wrap gap-3">
              <a
                href={STUDENT_PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-studio-primary"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-studio-secondary"
              >
                <Printer size={15} aria-hidden="true" />
                <span>Cetak / PDF</span>
              </button>
            </div>
            <button type="button" onClick={onClose} className="btn-studio-secondary">
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
