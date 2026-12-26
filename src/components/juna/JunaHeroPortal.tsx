import { useEffect, useRef, useState } from 'react';
import type { Lang, PortfolioCopy } from '../../data/junaI18n';
import type { FeaturedWorkItem } from '../../data/junaPortfolio';
import { HeroThreeProps } from './HeroThreeProps';
import { InteractiveFolderDeck } from './InteractiveFolderDeck';
import { JunaAvatarRig } from './JunaAvatarRig';
import { DesktopWorkPreview, MobileWorkPreview } from './ProjectMockupCanvas';
import { VariableHoverText } from './VariableHoverText';

interface JunaHeroPortalProps {
  lang: Lang;
  copy: PortfolioCopy;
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
export function JunaHeroPortal({ lang, copy, onInspectWork }: JunaHeroPortalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [manualWorkIdx, setManualWorkIdx] = useState<number | null>(null);
  const works = copy.featuredWorks;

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
    works.length - 1,
    Math.floor(workPhaseP * works.length)
  );
  const activeWorkIdx = manualWorkIdx !== null ? manualWorkIdx : autoWorkIdx;
  const activeWork = works[activeWorkIdx];

  // Clear manual override once user scrolls significantly within Act 3
  const lastAutoRef = useRef(autoWorkIdx);
  useEffect(() => {
    if (lastAutoRef.current !== autoWorkIdx) {
      lastAutoRef.current = autoWorkIdx;
      setManualWorkIdx(null);
    }
  }, [autoWorkIdx]);

  // Smooth intra-project desktop screen scroll
  const perProjectSpan = 1 / works.length;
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
          className="absolute inset-0 flex flex-col justify-between px-5 pb-8 pt-16 sm:px-8"
          style={{
            opacity: 1 - mapRange(progress, 0.22, 0.29),
            pointerEvents: progress < 0.24 ? 'auto' : 'none',
          }}
        >
          {/* Exact Juna Split Geist Mono Headline (~8.7vw, letter-spacing -0.07em, variable weight/width hover!) */}
          <div
            className="pointer-events-none absolute inset-x-0 top-[36%] z-30 flex -translate-y-1/2 items-center justify-between px-[4.5vw] sm:px-[5vw]"
            style={{
              opacity: act1Fade,
              transform: `translateY(calc(-50% - ${zoomP * 40}px))`,
            }}
          >
            <h1 className="jk-mono pointer-events-auto cursor-default whitespace-nowrap text-[clamp(46px,8.7vw,130px)] leading-none tracking-[-0.07em] text-[var(--ink)]">
              <VariableHoverText text={copy.hero.left} radius={260} maxWeight={760} maxScaleX={1.08} />
            </h1>
            <span className="jk-mono pointer-events-auto cursor-default whitespace-nowrap text-[clamp(46px,8.7vw,130px)] leading-none tracking-[-0.07em] text-[var(--ink)]">
              <VariableHoverText text={copy.hero.right} radius={260} maxWeight={760} maxScaleX={1.08} />
            </span>
          </div>

          {/* True Three.js WebGL Studio-Lit 3D Floating Pink Cursor & White </> Brackets */}
          <HeroThreeProps opacity={act1Fade} />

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
                <span className="jk-mono whitespace-pre-line text-[clamp(10px,1.15vw,15px)] leading-[1.16] text-[var(--ink)]">
                  {copy.hero.phoneHeadline}
                </span>
              }
            />
          </div>

          {/* Top spacer */}
          <div />

          {/* Bottom-Right .go Slide CTA */}
          <div
            className="relative z-30 flex items-end justify-end"
            style={{ opacity: act1Fade }}
          >
            <button type="button" onClick={jumpToWork} className="jk-go">
              <span className="jk-go-track">
                <span>{copy.hero.cta}</span>
                <span aria-hidden="true">{copy.hero.cta}</span>
              </span>
            </button>
          </div>
        </div>

        {/* ================= ACT 2: INSIDE THE SCREEN + 3D PEEKING FOLDER DECK ================= */}
        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden px-5 pt-14 sm:px-8"
          style={{
            opacity: act2Opacity,
            pointerEvents: act2Opacity > 0.2 ? 'auto' : 'none',
          }}
        >
          <div
            className="relative z-10 flex w-full max-w-[1120px] flex-col items-center text-center"
            style={{
              transform: `scale(${(0.94 + act2In * 0.06).toFixed(3)})`,
            }}
          >
            <h2 className="jk-mono text-[clamp(34px,5.4vw,82px)] leading-[1.04] text-[var(--ink)]">
              <VariableHoverText text={copy.hero.phoneHeadline} radius={230} maxWeight={700} maxScaleX={1.06} />
            </h2>

            {/* 3 Interactive Floating 3D Peeking Glassmorphic Folder Cards */}
            <InteractiveFolderDeck copy={copy.folders} onJumpToWork={jumpToWork} />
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
                  <DesktopWorkPreview work={activeWork} lang={lang} scrollOffset={localScroll} />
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
                  <MobileWorkPreview work={activeWork} lang={lang} />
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
                  <span>{copy.hero.readCaseStudy}</span>
                  <span aria-hidden="true">↗</span>
                </button>
              </div>

              {/* Exact Juna 4-Item Vertical Switcher */}
              <div className="mt-10 flex flex-col items-start gap-2.5">
                {works.map((item, idx) => {
                  const selected = idx === activeWorkIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setManualWorkIdx(idx)}
                      className={`text-left text-[15.5px] transition-all duration-200 ${selected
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
