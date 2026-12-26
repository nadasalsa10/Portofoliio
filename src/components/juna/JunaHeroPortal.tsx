import { useEffect, useRef, useState } from 'react';
import type { PortfolioCopy } from '../../data/junaI18n';
import { HeroThreeProps } from './HeroThreeProps';
import { InteractiveFolderDeck } from './InteractiveFolderDeck';
import { JunaAvatarRig } from './JunaAvatarRig';
import { VariableHoverText } from './VariableHoverText';

interface JunaHeroPortalProps {
  copy: PortfolioCopy;
}

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function mapRange(v: number, inMin: number, inMax: number) {
  return clamp((v - inMin) / (inMax - inMin), 0, 1);
}

/**
 * 2-Act Sticky Intro Scroll Portal:
 * - Act 1: 3D Eye-Tracking Avatar Hero (`Hello,` | `I'm Nada`) + 3D floating props + "See the work" CTA
 * - Act 2: Smooth zoom into the screen → centered statement + 3 Floating 3D Glassmorphic Folders
 * Followed directly by the dedicated About Me section (#about) and Featured Work (#work).
 */
export function JunaHeroPortal({ copy }: JunaHeroPortalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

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

  // Derive scroll-driven phases across Act 1 (Hero) -> Act 2 (Folders)
  const zoomP = mapRange(progress, 0.08, 0.54);
  const act1Fade = 1 - mapRange(progress, 0.06, 0.34);
  const act1Opacity = 1 - mapRange(progress, 0.44, 0.60);
  const act2In = mapRange(progress, 0.44, 0.68);

  const jumpToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative z-10 h-[230vh] w-full"
    >
      {/* Sticky Full-Viewport Stage */}
      <div className="sticky top-0 flex h-[100svh] w-full items-center justify-center overflow-hidden">
        {/* ================= ACT 1: 3D AVATAR HERO ================= */}
        <div
          className="absolute inset-0 flex flex-col justify-between px-5 pb-8 pt-16 sm:px-8"
          style={{
            opacity: act1Opacity,
            pointerEvents: progress < 0.48 ? 'auto' : 'none',
          }}
        >
          {/* Split Geist Mono Headline (~8.7vw, letter-spacing -0.07em, variable weight/width hover) */}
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
            opacity: act2In,
            pointerEvents: act2In > 0.2 ? 'auto' : 'none',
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
      </div>
    </section>
  );
}
