import { useEffect, useRef } from 'react';
import { ArrowUpRight, Check, X } from '@phosphor-icons/react';
import type { Lang, PortfolioCopy } from '../../data/junaI18n';
import type { FeaturedWorkItem, GallerySiteItem } from '../../data/junaPortfolio';
import { DesktopWorkPreview, GalleryCardSurface } from './ProjectMockupCanvas';

interface JunaWorkDetailModalProps {
  lang: Lang;
  work: FeaturedWorkItem | null;
  site: GallerySiteItem | null;
  copy: PortfolioCopy['modal'];
  onClose: () => void;
  onContact: () => void;
}

export function JunaWorkDetailModal({
  lang,
  work,
  site,
  copy,
  onClose,
  onContact,
}: JunaWorkDetailModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = Boolean(work || site);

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
      className="fixed inset-0 z-[95] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="fixed inset-0 bg-[#230615]/70 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className="relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--line)] p-6 shadow-2xl sm:p-8"
        style={{ background: 'var(--bg-gradient)', color: 'var(--ink)' }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[var(--accent)]">
              {work ? `${work.category} · ${work.period}` : `${site?.role} · ${site?.year}`}
            </p>
            <h3 className="jk-mono mt-1 text-3xl text-[var(--ink)] sm:text-4xl">
              {work ? work.name : site?.title}
            </h3>
            <p className="mt-1 text-sm text-[var(--muted)]">
              {work ? work.role : site?.url}
            </p>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--line)] text-[var(--ink)] transition-colors hover:border-[var(--accent)]"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--line)]">
          {work ? (
            <DesktopWorkPreview work={work} lang={lang} />
          ) : site ? (
            <GalleryCardSurface site={site} lang={lang} />
          ) : null}
        </div>

        <p className="mt-6 text-[15.5px] leading-relaxed text-[var(--muted)]">
          {work ? work.description : site?.summary}
        </p>

        {work && (
          <>
            <ul className="mt-5 space-y-2.5">
              {work.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-[var(--ink)]">
                  <Check size={15} weight="bold" className="mt-0.5 shrink-0 text-[var(--accent)]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {work.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-[var(--line)] bg-[var(--glass-surface)] px-2.5 py-1 text-xs text-[var(--ink)]"
                >
                  {s}
                </span>
              ))}
            </div>
          </>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] pt-5">
          <div className="flex flex-wrap gap-3">
            {work?.doiUrl ? (
              <a
                href={work.doiUrl}
                target="_blank"
                rel="noreferrer"
                className="jk-cta"
              >
                <span>{copy.openDoi}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onContact();
                }}
                className="jk-cta"
              >
                <span>{copy.discuss}</span>
              </button>
            )}
          </div>

          <button type="button" onClick={onClose} className="jk-tone-btn h-11 px-5">
            {copy.close}
          </button>
        </div>
      </div>
    </div>
  );
}
