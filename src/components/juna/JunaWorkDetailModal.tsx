import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CaretLeft, CaretRight, Check, X } from '@phosphor-icons/react';
import type { Lang, PortfolioCopy } from '../../data/junaI18n';
import {
  AL_AKBAR_MOBILE_SCREENS,
  XENTRA_MOCKUP_SCREENS,
  type FeaturedWorkItem,
  type GallerySiteItem,
} from '../../data/junaPortfolio';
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
  const [screenIdx, setScreenIdx] = useState(0);
  const open = Boolean(work || site);
  const isId = lang === 'id';

  const hasXentraGallery =
    work?.id === 'xentra' || site?.id === 'g-xentra-saas' || site?.id === 'g-xentra-studio';
  const hasAlAkbarMobileGallery =
    work?.id === 'alquran-akbar' || site?.id === 'g-alquran-akbar';

  useEffect(() => {
    setScreenIdx(site?.id === 'g-xentra-studio' ? 1 : 0);
  }, [work?.id, site?.id]);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (hasXentraGallery && e.key === 'ArrowRight') {
        setScreenIdx((p) => (p + 1) % XENTRA_MOCKUP_SCREENS.length);
      }
      if (hasXentraGallery && e.key === 'ArrowLeft') {
        setScreenIdx((p) => (p - 1 + XENTRA_MOCKUP_SCREENS.length) % XENTRA_MOCKUP_SCREENS.length);
      }
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose, hasXentraGallery]);

  if (!open) return null;

  const activeScreen = XENTRA_MOCKUP_SCREENS[screenIdx] ?? XENTRA_MOCKUP_SCREENS[0];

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
        className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[var(--line)] p-6 shadow-2xl sm:p-8"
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

        {/* Preview Stage: Full 9-Screen Interactive Scrollable Mockup Gallery for Xentra */}
        {hasXentraGallery ? (
          <div className="mt-6">
            <div className="overflow-hidden rounded-xl border border-[var(--line)] bg-[#f8f9fb] shadow-lg">
              {/* Browser Header Bar with Prev/Next & Open Full PNG */}
              <div
                className="flex items-center justify-between gap-2 border-b border-[var(--line)] px-3.5 py-2.5"
                style={{ background: 'var(--bar)' }}
              >
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setScreenIdx(
                        (p) => (p - 1 + XENTRA_MOCKUP_SCREENS.length) % XENTRA_MOCKUP_SCREENS.length
                      )
                    }
                    aria-label={isId ? 'Layar sebelumnya' : 'Previous screen'}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--line)] text-[var(--ink)] hover:border-[var(--accent)]"
                  >
                    <CaretLeft size={14} weight="bold" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreenIdx((p) => (p + 1) % XENTRA_MOCKUP_SCREENS.length)}
                    aria-label={isId ? 'Layar berikutnya' : 'Next screen'}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--line)] text-[var(--ink)] hover:border-[var(--accent)]"
                  >
                    <CaretRight size={14} weight="bold" aria-hidden="true" />
                  </button>
                  <span className="font-mono text-[11.5px] text-[var(--ink)]">
                    {isId ? activeScreen.labelId : activeScreen.labelEn}{' '}
                    <span className="text-[var(--muted)]">
                      ({screenIdx + 1}/{XENTRA_MOCKUP_SCREENS.length})
                    </span>
                  </span>
                </div>

                <a
                  href={activeScreen.src}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-md border border-[var(--line)] px-2.5 py-1 text-[11px] font-medium text-[var(--ink)] hover:border-[var(--accent)]"
                >
                  <span>{isId ? 'Buka Full HD' : 'Open Full HD'}</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </div>

              {/* Scrollable High-Resolution Mockup Viewport */}
              <div className="max-h-[430px] w-full overflow-y-auto bg-[#f8f9fb]">
                <img
                  src={activeScreen.src}
                  alt={`Xentra — ${isId ? activeScreen.labelId : activeScreen.labelEn}`}
                  className="block w-full"
                />
              </div>
            </div>

            {/* Clickable 2-Screen Thumbnail Strip (Dashboard & Login) */}
            <div className="mt-3 grid grid-cols-2 gap-3 sm:max-w-md">
              {XENTRA_MOCKUP_SCREENS.map((scr, idx) => {
                const selected = idx === screenIdx;
                return (
                  <button
                    key={scr.id}
                    type="button"
                    onClick={() => setScreenIdx(idx)}
                    className="group overflow-hidden rounded-lg border text-left transition-all"
                    style={{
                      borderColor: selected ? 'var(--accent)' : 'var(--line)',
                      boxShadow: selected ? '0 0 0 1px var(--accent)' : 'none',
                      opacity: selected ? 1 : 0.72,
                    }}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#f8f9fb]">
                      <img
                        src={scr.src}
                        alt={isId ? scr.labelId : scr.labelEn}
                        className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
                      />
                    </div>
                    <p className="truncate bg-[var(--glass-surface)] px-1.5 py-1 text-center text-[10px] font-medium text-[var(--ink)]">
                      {isId ? scr.labelId : scr.labelEn}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        ) : hasAlAkbarMobileGallery ? (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {AL_AKBAR_MOBILE_SCREENS.map((scr) => (
              <a
                key={scr.id}
                href={scr.src}
                target="_blank"
                rel="noreferrer"
                className="group block rounded-[24px] p-[5px] transition-transform duration-300 hover:-translate-y-1"
                style={{
                  background: 'var(--phone-bezel)',
                  boxShadow:
                    '0 18px 38px rgba(24, 4, 15, 0.36), inset 0 0 0 1px rgba(255, 214, 232, 0.18)',
                }}
              >
                <div className="aspect-[9/19.2] w-full overflow-hidden rounded-[20px] bg-[#0f241d]">
                  <img
                    src={scr.src}
                    alt={isId ? scr.labelId : scr.labelEn}
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="py-1.5 text-center font-mono text-[10px] text-white/80">
                  {isId ? scr.labelId : scr.labelEn}
                </p>
              </a>
            ))}
          </div>
        ) : (
          <div className="mt-6 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--line)]">
            {work ? (
              <DesktopWorkPreview work={work} lang={lang} />
            ) : site ? (
              <GalleryCardSurface site={site} lang={lang} />
            ) : null}
          </div>
        )}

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
