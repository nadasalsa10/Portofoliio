import { useEffect, useRef, useState } from 'react';
import { FEATURED_WORKS, NADA_INFO, type FeaturedWorkItem } from '../../data/junaPortfolio';
import { JunaAvatarRig } from './JunaAvatarRig';
import { DesktopWorkPreview, MobileWorkPreview } from './ProjectMockupCanvas';

interface JunaHeroPortalProps {
  onInspectWork: (work: FeaturedWorkItem) => void;
}

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function mapRange(v: number, inMin: number, inMax: number) {
  return clamp((v - inMin) / (inMax - inMin), 0, 1);
}

/**
 * Exact 3-Act Sticky Scroll Portal mirroring Juna Kortüm's `.intro` stage:
 * - Act 1: 3D Avatar holding phone (`Hello,` | `I'm Nada`) + floating 3D props + bottom CTA
 * - Act 2: Smooth zoom straight into the smartphone screen → centered statement + 5 floating preview cards
 * - Act 3 (#work): Sticky 2-column Featured Work Showcase (macOS browser + overlapping iPhone + 4-item switcher)
 */
export function JunaHeroPortal({ onInspectWork }: JunaHeroPortalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [manualWorkIdx, setManualWorkIdx] = useState<number | null>(null);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = containerRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const p = clamp(-rect.top / scrollable, 0, 1);
        setProgress(p);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Derive scroll-driven phases
  const zoomP = mapRange(progress, 0.04, 0.25); // Avatar zooms into phone screen
  const act1Fade = 1 - mapRange(progress, 0.03, 0.16);
  const act2In = mapRange(progress, 0.20, 0.30);
  const act2Out = 1 - mapRange(progress, 0.44, 0.54);
  const act2Opacity = Math.min(act2In, act2Out);

  const act3In = mapRange(progress, 0.50, 0.60);
  const workPhaseP = mapRange(progress, 0.56, 0.98);
  const autoWorkIdx = Math.min(
    FEATURED_WORKS.length - 1,
    Math.floor(workPhaseP * FEATURED_WORKS.length)
  );
  const activeWorkIdx = manualWorkIdx !== null ? manualWorkIdx : autoWorkIdx;
  const activeWork = FEATURED_WORKS[activeWorkIdx];

  // Clear manual override once user scrolls significantly within Act 3
  const lastAutoRef = useRef(autoWorkIdx);
  useEffect(() => {
    if (lastAutoRef.current !== autoWorkIdx) {
      lastAutoRef.current = autoWorkIdx;
      setManualWorkIdx(null);
    }
  }, [autoWorkIdx]);

  // Smooth intra-project desktop screen scroll
  const perProjectSpan = 1 / FEATURED_WORKS.length;
  const localScroll = clamp(
    (workPhaseP - activeWorkIdx * perProjectSpan) / perProjectSpan,
    0,
    1
  );

  const jumpToWork = () => {
    const el = containerRef.current;
    if (!el) return;
    const targetY = el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.60;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative z-10 h-[520vh] w-full"
    >
      {/* Anchor target for #work navbar link positioned right at Act 3 */}
      <div id="work" className="pointer-events-none absolute left-0 top-[56%] h-1 w-1" />

      {/* Sticky Full-Viewport Stage */}
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
        {/* ================= ACT 1: 3D AVATAR HERO ================= */}
        <div
          className="absolute inset-0 flex flex-col justify-between px-5 pb-7 pt-16 sm:px-8"
          style={{
            opacity: 1 - mapRange(progress, 0.22, 0.29),
            pointerEvents: progress < 0.24 ? 'auto' : 'none',
          }}
        >
          {/* Giant Split Geist Mono Headline behind/across her shoulders */}
          <div
            className="pointer-events-none absolute inset-x-0 top-[35%] z-10 flex -translate-y-1/2 items-center justify-between px-[4vw] sm:px-[5.5vw]"
            style={{
              opacity: act1Fade,
              transform: `translateY(calc(-50% - ${zoomP * 40}px))`,
            }}
          >
            <h1 className="jk-mono text-[clamp(44px,7.8vw,122px)] text-[var(--ink)]">
              {NADA_INFO.heroLeft}
            </h1>
            <span className="jk-mono text-[clamp(44px,7.8vw,122px)] text-[var(--ink)]">
              {NADA_INFO.heroRight}
            </span>
          </div>

          {/* Viewport-Positioned Floating 3D Props — Cleanly Flanking Below "Hello," and "I'm Nada" */}
          <div
            aria-hidden="true"
            className="jk-float-left pointer-events-none absolute left-[10vw] top-[56%] z-10 hidden w-[clamp(80px,8vw,118px)] md:block"
            style={{
              opacity: act1Fade,
              filter: 'drop-shadow(0 22px 30px rgba(45, 8, 28, 0.36))',
            }}
          >
            <svg viewBox="0 0 120 130" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="heroCursorPinkFace" x1="18" y1="10" x2="96" y2="112" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffd4ea" />
                  <stop offset="48%" stopColor="#ff8ec4" />
                  <stop offset="100%" stopColor="#d83f87" />
                </linearGradient>
                <linearGradient id="heroCursorPinkEdge" x1="10" y1="12" x2="88" y2="118" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ff5ea8" />
                  <stop offset="100%" stopColor="#8f1d53" />
                </linearGradient>
              </defs>
              <path
                d="M27 17C23.5 14 18 16.5 18.6 21.1L30.2 104.2C30.8 108.6 36.2 110.5 39.4 107.3L58.4 88.2L73.5 113.5C75.3 116.5 79.2 117.4 82.1 115.6L92.5 109.2C95.4 107.4 96.3 103.5 94.5 100.6L79.6 75.7L104.2 69.2C108.6 68 109.6 62.2 106 59.3L27 17Z"
                fill="url(#heroCursorPinkEdge)"
                transform="translate(-4, 6)"
              />
              <path
                d="M27 17C23.5 14 18 16.5 18.6 21.1L30.2 104.2C30.8 108.6 36.2 110.5 39.4 107.3L58.4 88.2L73.5 113.5C75.3 116.5 79.2 117.4 82.1 115.6L92.5 109.2C95.4 107.4 96.3 103.5 94.5 100.6L79.6 75.7L104.2 69.2C108.6 68 109.6 62.2 106 59.3L27 17Z"
                fill="url(#heroCursorPinkFace)"
                stroke="rgba(255,245,250,0.65)"
                strokeWidth="2"
              />
            </svg>
          </div>

          <div
            aria-hidden="true"
            className="jk-float-right pointer-events-none absolute right-[8.5vw] top-[56%] z-10 hidden w-[clamp(108px,10.5vw,154px)] md:block"
            style={{
              opacity: act1Fade,
              filter: 'drop-shadow(0 22px 30px rgba(45, 8, 28, 0.32))',
            }}
          >
            <svg viewBox="0 0 180 110" fill="none" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="heroCodeWhite" x1="16" y1="12" x2="164" y2="96" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="65%" stopColor="#f8ebf2" />
                  <stop offset="100%" stopColor="#dfc2d4" />
                </linearGradient>
                <linearGradient id="heroCodeDepth" x1="16" y1="20" x2="164" y2="104" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#d7b2c7" />
                  <stop offset="100%" stopColor="#9c6886" />
                </linearGradient>
              </defs>
              <g transform="translate(0, 5)" stroke="url(#heroCodeDepth)" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round">
                <path d="M54 30L22 55L54 80" />
                <path d="M104 20L76 90" />
                <path d="M126 30L158 55L126 80" />
              </g>
              <g stroke="url(#heroCodeWhite)" strokeWidth="13.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M54 30L22 55L54 80" />
                <path d="M104 20L76 90" />
                <path d="M126 30L158 55L126 80" />
              </g>
            </svg>
          </div>

          {/* Centered 3D Avatar + Zoom-Into-Laptop Transform */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center"
            style={{
              transformOrigin: '50% 72%',
              transform: `scale(${(1 + zoomP * 2.85).toFixed(3)}) translate3d(0, ${(zoomP * 8).toFixed(2)}%, 0)`,
            }}
          >
            <JunaAvatarRig
              sizeClassName="w-[min(96vw,88vh)] max-w-[780px]"
              screenContent={
                <span className="jk-mono whitespace-pre-line text-[clamp(9px,1.05vw,14px)] leading-[1.15] text-[var(--ink)]">
                  {NADA_INFO.phoneHeadline}
                </span>
              }
            />
          </div>

          {/* Top spacer */}
          <div />

          {/* Bottom-left metadata & Bottom-right CTA (Exact Juna Hero Footer Bar) */}
          <div
            className="relative z-30 flex flex-wrap items-end justify-between gap-4"
            style={{ opacity: act1Fade }}
          >
            <div className="text-[14.5px] leading-[1.45]">
              <p className="font-medium text-[var(--ink)]">{NADA_INFO.heroNoteLine1}</p>
              <p className="text-[var(--muted)]">{NADA_INFO.heroNoteLine2}</p>
            </div>

            <button type="button" onClick={jumpToWork} className="jk-cta">
              <span>See the work</span>
            </button>
          </div>
        </div>

        {/* ================= ACT 2: INSIDE THE SCREEN & FLOATING WORK COLLAGE ================= */}
        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden px-6"
          style={{
            opacity: act2Opacity,
            pointerEvents: act2Opacity > 0.2 ? 'auto' : 'none',
          }}
        >
          {/* 5 Parallax Floating Website Preview Cards (Mirrors Juna's steps/46 collage!) */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {/* Top-left floating card */}
            <div
              className="absolute left-[4%] top-[18%] hidden aspect-[16/10] w-[clamp(170px,19vw,270px)] overflow-hidden rounded-xl border border-white/15 shadow-2xl md:block"
              style={{
                transform: `translate3d(0, ${(1 - act2In) * 60 - (1 - act2Out) * 70}px, 0)`,
              }}
            >
              <DesktopWorkPreview work={FEATURED_WORKS[0]} />
            </div>

            {/* Top-right floating card */}
            <div
              className="absolute right-[10%] top-[16%] hidden aspect-[16/10] w-[clamp(170px,18vw,255px)] overflow-hidden rounded-xl border border-white/15 shadow-2xl md:block"
              style={{
                transform: `translate3d(0, ${(1 - act2In) * 85 - (1 - act2Out) * 55}px, 0)`,
              }}
            >
              <DesktopWorkPreview work={FEATURED_WORKS[1]} />
            </div>

            {/* Bottom-left floating card */}
            <div
              className="absolute bottom-[14%] left-[15%] hidden aspect-[16/10] w-[clamp(160px,16vw,230px)] overflow-hidden rounded-xl border border-white/15 shadow-2xl lg:block"
              style={{
                transform: `translate3d(0, ${(1 - act2In) * 95 - (1 - act2Out) * 85}px, 0)`,
              }}
            >
              <DesktopWorkPreview work={FEATURED_WORKS[2]} />
            </div>

            {/* Bottom-right floating vertical mobile card */}
            <div
              className="absolute bottom-[10%] right-[13%] hidden aspect-[9/17] w-[clamp(100px,9.5vw,138px)] overflow-hidden rounded-2xl border border-white/20 shadow-2xl md:block"
              style={{
                transform: `translate3d(0, ${(1 - act2In) * 110 - (1 - act2Out) * 95}px, 0)`,
              }}
            >
              <MobileWorkPreview work={FEATURED_WORKS[3]} />
            </div>
          </div>

          {/* Center Statement */}
          <div
            className="relative z-10 max-w-4xl text-center"
            style={{
              transform: `scale(${(0.92 + act2In * 0.08).toFixed(3)})`,
            }}
          >
            <h2 className="jk-mono whitespace-pre-line text-[clamp(38px,6.4vw,96px)] text-[var(--ink)]">
              {NADA_INFO.phoneHeadline}
            </h2>
            <p className="mt-5 text-[15px] text-[var(--muted)] sm:text-[17px]">
              {NADA_INFO.phoneSubline}
            </p>
          </div>
        </div>

        {/* ================= ACT 3 (#work): STICKY 2-COLUMN FEATURED WORK SHOWCASE ================= */}
        <div
          className="absolute inset-0 flex items-center px-5 pt-16 sm:px-8 lg:px-14"
          style={{
            opacity: act3In,
            transform: `translateY(${(1 - act3In) * 38}px)`,
            pointerEvents: act3In > 0.35 ? 'auto' : 'none',
          }}
        >
          <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: macOS Browser Window + Overlapping iPhone Mockup */}
            <div className="relative lg:col-span-8">
              <div
                onClick={() => onInspectWork(activeWork)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onInspectWork(activeWork);
                  }
                }}
                className="group relative overflow-hidden rounded-xl border border-[var(--line)] shadow-[0_32px_70px_rgba(32,5,19,0.42)] transition-transform duration-500 hover:-translate-y-0.5"
                style={{ background: 'var(--chrome)' }}
              >
                {/* macOS Window Chrome Bar */}
                <div
                  className="flex h-9 items-center justify-between px-4"
                  style={{ background: 'var(--bar)' }}
                >
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: 'var(--dot)' }} />
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: 'var(--dot)' }} />
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: 'var(--dot)' }} />
                  </div>
                  <span className="font-mono text-[11.5px] text-[var(--muted)]">
                    {activeWork.url}
                  </span>
                  <span className="w-10" />
                </div>

                {/* Live Desktop Preview Viewport */}
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <DesktopWorkPreview work={activeWork} scrollOffset={localScroll} />
                </div>
              </div>

              {/* Overlapping Realistic Dark-Bezel iPhone Mockup (.hand) */}
              <div
                onClick={() => onInspectWork(activeWork)}
                className="absolute -bottom-6 right-3 z-20 hidden w-[190px] cursor-pointer rounded-[32px] p-[6px] shadow-[0_26px_60px_rgba(24,4,15,0.58)] transition-transform duration-500 hover:-translate-y-1 sm:block md:w-[215px]"
                style={{
                  background: 'var(--phone-bezel)',
                  boxShadow:
                    '0 28px 60px rgba(24,4,15,0.55), inset 0 0 0 1px rgba(255,214,232,0.2)',
                }}
              >
                <div className="aspect-[9/18.2] w-full overflow-hidden rounded-[26px]">
                  <MobileWorkPreview work={activeWork} />
                </div>
              </div>
            </div>

            {/* Right: Project Title, Metadata & 4-Item Vertical Switcher */}
            <div className="flex flex-col justify-between lg:col-span-4 lg:min-h-[420px] lg:pl-4">
              <div>
                <h3 className="jk-mono text-[clamp(32px,3.6vw,52px)] text-[var(--ink)]">
                  {activeWork.name}
                </h3>
                <p className="mt-3 text-[16px] font-medium text-[var(--ink)]">
                  {activeWork.tagline}
                </p>
                <p className="mt-1 text-[14.5px] text-[var(--muted)]">{activeWork.meta}</p>

                <button
                  type="button"
                  onClick={() => onInspectWork(activeWork)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] underline-offset-4 hover:underline"
                >
                  <span>Read case study</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>

              {/* Exact Juna 4-Item Vertical Switcher */}
              <div className="mt-10 flex flex-col items-start gap-2.5">
                {FEATURED_WORKS.map((item, idx) => {
                  const selected = idx === activeWorkIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setManualWorkIdx(idx)}
                      className={`text-left text-[15.5px] transition-all duration-200 ${
                        selected
                          ? 'translate-x-1 font-medium text-[var(--ink)]'
                          : 'font-normal text-[var(--subtle)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {item.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
