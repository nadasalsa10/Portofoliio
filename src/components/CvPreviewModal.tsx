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

      <div className="gb relative z-10 w-full max-w-3xl overflow-hidden bg-[var(--modal-bg)] shadow-[0_40px_110px_rgba(0,0,0,0.95)]">
        <div className="max-h-[86vh] overflow-y-auto p-6 sm:p-10">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[var(--hair)] pb-6">
            <div>
              <p className="font-mono text-[10px] font-light uppercase tracking-[0.28em] text-[var(--gold)]">
                CURRICULUM VITAE · OFFICIAL DOSSIER
              </p>
              <h2
                id="cv-modal-title"
                className="mt-2 font-display text-2xl tracking-[0.06em] text-[var(--vellum)] sm:text-3xl"
              >
                {STUDENT_PROFILE.name}
              </h2>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--gold-2)]">
                {STUDENT_PROFILE.headline}
              </p>
              <p className="mt-2 font-mono text-[10px] text-[var(--mute)]">
                {STUDENT_PROFILE.email} · {STUDENT_PROFILE.phone} · {STUDENT_PROFILE.location}
              </p>
            </div>

            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau CV"
              className="flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--hair)] bg-[var(--pitch)] text-[var(--vellum-2)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold-2)]"
            >
              <X size={16} aria-hidden="true" />
            </button>
          </div>

          {/* Objective */}
          <div className="mt-6">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--gold)]">
              PROFESSIONAL OBJECTIVE
            </h3>
            <p className="mt-2 font-serif text-base leading-relaxed text-[var(--vellum-2)]">
              {STUDENT_PROFILE.objective}
            </p>
          </div>

          {/* Education */}
          <div className="mt-6 border-t border-[var(--hair)] pt-6">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--gold)]">
              EDUCATION
            </h3>
            {EDUCATION_LIST.map((edu) => (
              <div key={edu.institution} className="mt-2.5 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="font-display text-base text-[var(--vellum)]">{edu.degree}</p>
                  <p className="font-serif text-sm text-[var(--vellum-2)]">
                    {edu.institution} — {edu.location}
                  </p>
                </div>
                <div className="text-right font-mono text-[10px] text-[var(--gold-2)]">
                  <p>{edu.period}</p>
                  <p>{edu.gpa}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Experience & Projects */}
          <div className="mt-6 border-t border-[var(--hair)] pt-6">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--gold)]">
              EXPERIENCE &amp; PROJECTS
            </h3>
            <div className="mt-3 space-y-4">
              {PORTFOLIO_PROJECTS.map((proj) => (
                <div key={proj.id} className="border-l border-gold/40 pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-sm text-[var(--vellum)]">{proj.title}</p>
                    <span className="font-mono text-[9.5px] text-[var(--gold-2)]">{proj.period}</span>
                  </div>
                  <p className="font-serif text-xs italic text-[var(--mute)]">
                    {proj.role} · {proj.context}
                  </p>
                  <p className="mt-1 font-serif text-sm text-[var(--vellum-2)]">{proj.summary}</p>
                </div>
              ))}
              {EXPERIENCE_LIST.filter((e) => e.type === 'Organisasi').map((org) => (
                <div key={org.organization} className="border-l border-gold/40 pl-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-sm text-[var(--vellum)]">
                      {org.role} — {org.organization}
                    </p>
                    <span className="font-mono text-[9.5px] text-[var(--gold-2)]">{org.period}</span>
                  </div>
                  <p className="mt-1 font-serif text-sm text-[var(--vellum-2)]">{org.summary}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Publications */}
          <div className="mt-6 border-t border-[var(--hair)] pt-6">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--gold)]">
              PUBLICATIONS
            </h3>
            {PUBLICATIONS.map((pub) => (
              <div key={pub.doiUrl} className="mt-2.5">
                <p className="font-serif text-sm leading-relaxed text-[var(--vellum-2)]">
                  {pub.authors} ({pub.year}). <em className="text-[var(--vellum)]">{pub.title}</em>.{' '}
                  {pub.venue}.
                </p>
                <a
                  href={pub.doiUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center gap-1 font-mono text-[10px] text-[var(--gold-2)] hover:underline"
                >
                  <span>{pub.doiLabel}</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </div>
            ))}
          </div>

          {/* Skills */}
          <div className="mt-6 border-t border-[var(--hair)] pt-6">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--gold)]">
              TECHNICAL SKILLS &amp; LANGUAGES
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SKILL_GROUPS.map((g) => (
                <div key={g.code} className="border border-[var(--hair)] bg-pitch/70 p-3">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.2em] text-[var(--gold-2)]">
                    {g.title}
                  </p>
                  <p className="mt-1.5 font-serif text-sm text-[var(--vellum-2)]">
                    {g.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hair)] pt-5">
            <div className="flex flex-wrap gap-3">
              <a
                href={STUDENT_PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-vault-gold"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="btn-vault-ghost gb"
              >
                <Printer size={14} aria-hidden="true" />
                <span>Cetak / PDF</span>
              </button>
            </div>
            <button type="button" onClick={onClose} className="btn-vault-ghost gb">
              Tutup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
