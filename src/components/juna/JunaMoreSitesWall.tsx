import { useEffect, useRef, useState } from 'react';
import type { Lang, PortfolioCopy } from '../../data/junaI18n';
import type { GallerySiteItem } from '../../data/junaPortfolio';
import { GalleryCardSurface } from './ProjectMockupCanvas';
import { VariableHoverText } from './VariableHoverText';

interface JunaMoreSitesWallProps {
  lang: Lang;
  copy: PortfolioCopy['more'];
  onSelectSite: (site: GallerySiteItem) => void;
}

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

/**
 * Exact 1:1 Juna `#more` / `.wall[data-hung]` 4-Stage Sticky Zoom-Out 3x3 Gallery Wall:
 * - Stage 1 (p=0.00): Center card (#5 — Al-Qur'an Akbar) fills 100vw x 100svh full-bleed!
 * - Stage 2 (p=0.25): Smoothly zooms out around center card; 8 surrounding website panes glide in from edges.
 * - Stage 3 (p=0.55): Outer columns (0 & 2) stagger gently below center column (1); captions fade in smoothly.
 * - Stage 4 (p=0.72..1.00): Settled edge-to-edge 3x3 wall holds stationary while `#about` sweeps UP over it
 *   with its curved convex dome arch (`margin-top: -100svh`).
 * - Hovering any pane hides OS cursor and scales in Juna's 132px circular "View" follower.
 */
export function JunaMoreSitesWall({ lang, copy, onSelectSite }: JunaMoreSitesWallProps) {
  const wallRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [vp, setVp] = useState({ w: 1440, h: 900 });
  const [cursor, setCursor] = useState({ x: -200, y: -200, active: false });

  useEffect(() => {
    const updateSize = () => {
      setVp({ w: window.innerWidth, h: window.innerHeight });
    };
    updateSize();

    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = wallRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        setProgress(clamp(-rect.top / scrollable, 0, 1));
      });
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateSize);
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateSize);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const isMobile = vp.w < 768;

  // Desktop 3x3 zoom-out mathematical projection matching Juna's exact settled geometry
  const padX = 16;
  const gapX = 18;
  const cardW = (vp.w - padX * 2 - gapX * 2) / 3;
  const paneH = cardW * (5 / 8); // Exact 8:5 aspect ratio
  const capH = 34;
  const gapY = 20;
  const rowStep = paneH + capH + gapY;

  // Zoom finishes at progress = 0.72 so final 28% (~100svh) holds steady as #about dome sweeps up
  const zoomRaw = clamp(progress / 0.72, 0, 1);
  const ease = 1 - Math.pow(1 - zoomRaw, 2.2);

  // Start scale makes center pane (#5) fill 100vw x 100svh completely edge-to-edge
  const startScale = Math.max(vp.w / Math.max(1, cardW), vp.h / Math.max(1, paneH));
  const scale = startScale + (1 - startScale) * ease;
  const radiusPx = 12 * clamp((ease - 0.04) / 0.25, 0, 1);
  const captionOpacity = clamp((ease - 0.42) / 0.28, 0, 1);

  return (
    <section id="more" className="relative z-10 pt-[120px]">
      {/* Exact Juna Left-Aligned Heading ("More sites I built" -> "More works I built") */}
      <div className="px-5 sm:px-8">
        <h2 className="jk-mono text-[clamp(36px,5vw,84px)] leading-[1.06] tracking-[-0.065em] text-[var(--ink)]">
          <VariableHoverText text={copy.heading} radius={220} maxWeight={700} maxScaleX={1.06} />
        </h2>
      </div>

      {/* Mobile clean stacked fallback */}
      {isMobile ? (
        <div className="mt-10 grid grid-cols-1 gap-7 px-5 pb-28">
          {copy.sites.map((site) => (
            <figure key={site.id}>
              <button
                type="button"
                onClick={() => onSelectSite(site)}
                className="block aspect-[8/5] w-full overflow-hidden rounded-[12px] text-left shadow-xl"
              >
                <GalleryCardSurface site={site} lang={lang} />
              </button>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4 text-sm text-[var(--muted)]">
                <b className="font-medium text-[var(--ink)]">{site.title}</b>
                <span>
                  {site.role}, {site.year}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        /* Desktop Exact Juna `.wall[data-hung]` (height: 460svh) + Sticky 100svh Zoom-Out 3x3 Stage */
        <div ref={wallRef} className="relative mt-16 h-[460svh] w-full">
          <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
            {copy.sites.map((site, idx) => {
              const row = Math.floor(idx / 3); // 0, 1, 2
              const col = idx % 3; // 0, 1, 2

              // Offset relative to center card (col=1, row=1)
              const dxUnits = col - 1;
              const dyUnits = row - 1;

              // Subtle Juna column stagger: center column sits slightly higher than outer columns
              const colStagger = col === 1 ? -22 * ease : 22 * ease;

              // Settled center-origin coordinates, scaled smoothly from 100vw -> 3x3 wall
              const centerX = vp.w / 2 + dxUnits * (cardW + gapX) * scale;
              const centerY = vp.h / 2 + (dyUnits * rowStep + colStagger) * scale;

              const left = centerX - (cardW * scale) / 2;
              const top = centerY - (paneH * scale) / 2;

              return (
                <figure
                  key={site.id}
                  className="absolute left-0 top-0 m-0 will-change-transform"
                  style={{
                    width: `${cardW}px`,
                    transformOrigin: '0 0',
                    transform: `translate3d(${left.toFixed(2)}px, ${top.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => onSelectSite(site)}
                    onPointerEnter={(e) => setCursor({ x: e.clientX, y: e.clientY, active: true })}
                    onPointerMove={(e) => setCursor({ x: e.clientX, y: e.clientY, active: true })}
                    onPointerLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
                    className="jk-wall-pane-hover block aspect-[8/5] w-full overflow-hidden text-left shadow-[0_24px_60px_rgba(24,4,15,0.34)]"
                    style={{
                      borderRadius: `${(radiusPx / Math.max(1, scale)).toFixed(2)}px`,
                    }}
                  >
                    <GalleryCardSurface site={site} lang={lang} />
                  </button>

                  <figcaption
                    className="mt-3 flex items-baseline justify-between gap-4 whitespace-nowrap text-[12.5px] text-[var(--muted)] transition-opacity duration-200"
                    style={{ opacity: captionOpacity }}
                  >
                    <b className="font-medium text-[var(--ink)]">{site.title}</b>
                    <span>
                      {site.role}, {site.year}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      )}

      {/* Exact Juna 132px Circular "View" Cursor Follower (.dot) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden place-items-center rounded-full shadow-2xl transition-transform duration-200 ease-out md:grid"
        style={{
          width: 132,
          height: 132,
          background: 'var(--cursor-bg)',
          color: 'var(--cursor-ink)',
          transform: `translate3d(${cursor.x - 66}px, ${cursor.y - 66}px, 0) scale(${
            cursor.active ? 1 : 0
          })`,
          opacity: cursor.active ? 1 : 0,
        }}
      >
        <span className="text-[21px] font-medium tracking-[-0.01em]">{copy.viewCursor}</span>
      </div>
    </section>
  );
}
