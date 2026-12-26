import { useEffect, useRef, useState } from 'react';
import { MORE_SITES, type GallerySiteItem } from '../../data/junaPortfolio';
import { GalleryCardSurface } from './ProjectMockupCanvas';
import { VariableHoverText } from './VariableHoverText';

interface JunaMoreSitesWallProps {
  onSelectSite: (site: GallerySiteItem) => void;
}

/**
 * Exact Juna `#more` 3-Column Parallax Gallery Wall:
 * - 9 project panes (8:5 aspect ratio, 12px radius) split across 3 columns moving at offset scroll speeds
 * - Hovering any pane hides OS cursor and scales in a 124px circular "View" cursor follower
 */
export function JunaMoreSitesWall({ onSelectSite }: JunaMoreSitesWallProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollP, setScrollP] = useState(0);
  const [cursor, setCursor] = useState({ x: -200, y: -200, active: false });

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const total = el.offsetHeight + window.innerHeight;
        const p = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / Math.max(1, total)));
        setScrollP(p);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const col1 = [MORE_SITES[0], MORE_SITES[3], MORE_SITES[6]];
  const col2 = [MORE_SITES[1], MORE_SITES[4], MORE_SITES[7]];
  const col3 = [MORE_SITES[2], MORE_SITES[5], MORE_SITES[8]];

  const shiftOuter = (scrollP - 0.5) * -90;
  const shiftMid = (scrollP - 0.5) * 70;

  const renderColumn = (items: GallerySiteItem[], shiftY: number, colIdx: number) => (
    <div
      key={colIdx}
      className="flex flex-col gap-7 sm:gap-9"
      style={{
        transform: `translate3d(0, ${shiftY.toFixed(1)}px, 0)`,
        transition: 'transform 120ms linear',
      }}
    >
      {items.map((site) => (
        <article key={site.id} className="group">
          <button
            type="button"
            onClick={() => onSelectSite(site)}
            onPointerEnter={(e) => setCursor({ x: e.clientX, y: e.clientY, active: true })}
            onPointerMove={(e) => setCursor({ x: e.clientX, y: e.clientY, active: true })}
            onPointerLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
            className="jk-wall-pane-hover block aspect-[8/5] w-full overflow-hidden rounded-[12px] border border-[var(--line)] text-left shadow-[0_22px_50px_rgba(32,5,19,0.28)] transition-transform duration-500 ease-out group-hover:scale-[1.015]"
          >
            <GalleryCardSurface site={site} />
          </button>
          <div className="mt-3 flex items-baseline justify-between gap-2 px-0.5 text-[13.5px]">
            <span className="font-medium text-[var(--ink)]">{site.title}</span>
            <span className="text-[var(--muted)]">
              {site.role}, {site.year}
            </span>
          </div>
        </article>
      ))}
    </div>
  );

  return (
    <section
      id="more"
      ref={sectionRef}
      className="relative z-10 overflow-hidden px-5 pb-40 pt-24 sm:px-8 lg:px-14 lg:pb-48 lg:pt-32"
    >
      <div className="mx-auto max-w-[1380px]">
        <h2 className="jk-mono mb-14 text-[clamp(36px,5vw,76px)] text-[var(--ink)] sm:mb-20">
          <VariableHoverText text="More works I built" radius={220} maxWeight={700} maxScaleX={1.06} />
        </h2>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-3 md:gap-9">
          {renderColumn(col1, shiftOuter, 0)}
          {renderColumn(col2, shiftMid, 1)}
          {renderColumn(col3, shiftOuter * 0.85, 2)}
        </div>
      </div>

      {/* Exact Juna 124px Circular "View" Cursor Follower */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] hidden items-center justify-center rounded-full text-sm font-medium tracking-tight shadow-2xl transition-transform duration-200 ease-out md:flex"
        style={{
          width: 124,
          height: 124,
          background: 'var(--cursor-bg)',
          color: 'var(--cursor-ink)',
          transform: `translate3d(${cursor.x - 62}px, ${cursor.y - 62}px, 0) scale(${
            cursor.active ? 1 : 0
          })`,
          opacity: cursor.active ? 1 : 0,
        }}
      >
        View
      </div>
    </section>
  );
}
