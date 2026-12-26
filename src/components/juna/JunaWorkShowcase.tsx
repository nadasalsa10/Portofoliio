import { useEffect, useRef, useState } from 'react';
import type { Lang, PortfolioCopy } from '../../data/junaI18n';
import { AL_AKBAR_MOBILE_SCREENS, type FeaturedWorkItem } from '../../data/junaPortfolio';
import { DesktopWorkPreview, MobileWorkPreview } from './ProjectMockupCanvas';

interface JunaWorkShowcaseProps {
  lang: Lang;
  copy: PortfolioCopy;
  onInspectWork: (work: FeaturedWorkItem) => void;
}

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

/**
 * Sticky 2-column Featured Work Showcase (#work):
 * - Mobile-only 4-iPhone showcase for Museum Al-Qur'an Akbar Palembang
 * - Static macOS browser + overlapping iPhone mockup for desktop/web projects
 * - Right column: clean title, tagline, metadata & 4-item vertical switcher
 */
export function JunaWorkShowcase({ lang, copy, onInspectWork }: JunaWorkShowcaseProps) {
  const containerRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [manualWorkIdx, setManualWorkIdx] = useState<number | null>(null);
  const works = copy.featuredWorks;
  const isId = lang === 'id';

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

  const autoWorkIdx = Math.min(works.length - 1, Math.floor(progress * works.length));
  const activeWorkIdx = manualWorkIdx !== null ? manualWorkIdx : autoWorkIdx;
  const activeWork = works[activeWorkIdx];

  const lastAutoRef = useRef(autoWorkIdx);
  useEffect(() => {
    if (lastAutoRef.current !== autoWorkIdx) {
      lastAutoRef.current = autoWorkIdx;
      setManualWorkIdx(null);
    }
  }, [autoWorkIdx]);

  const isAlAkbarMobileOnly = activeWork.id === 'alquran-akbar';

  return (
    <section
      id="work"
      ref={containerRef}
      className="relative z-10 h-[280vh] w-full"
    >
      <div className="sticky top-0 flex h-[100svh] w-full items-center px-5 pt-16 sm:px-8 lg:px-14">
        <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: 4-Phone Mobile Showcase (Al-Akbar) OR Desktop + Phone Showcase */}
          <div className="relative lg:col-span-8">
            {isAlAkbarMobileOnly ? (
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
                className="grid cursor-pointer grid-cols-2 items-center gap-3.5 py-2 sm:grid-cols-4 sm:gap-4"
              >
                {AL_AKBAR_MOBILE_SCREENS.map((screen, idx) => (
                  <div
                    key={screen.id}
                    className={`group relative rounded-[28px] p-[5.5px] transition-transform duration-500 hover:-translate-y-2 sm:rounded-[30px] sm:p-[6px] ${
                      idx % 2 === 1 ? 'sm:-translate-y-4' : 'sm:translate-y-3'
                    }`}
                    style={{
                      background: 'var(--phone-bezel)',
                      boxShadow:
                        '0 28px 56px rgba(24, 4, 15, 0.42), inset 0 0 0 1px rgba(255, 214, 232, 0.2)',
                    }}
                  >
                    <div className="aspect-[9/19.2] w-full overflow-hidden rounded-[23px] bg-[#0f241d] sm:rounded-[24px]">
                      <img
                        src={screen.src}
                        alt={`Museum Al-Qur'an Akbar Palembang — ${isId ? screen.labelId : screen.labelEn}`}
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <>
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

                  {/* Static High-Resolution Desktop Preview Viewport */}
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <DesktopWorkPreview work={activeWork} lang={lang} />
                  </div>
                </div>

                {/* Overlapping Realistic Dark-Bezel iPhone Mockup */}
                <div
                  onClick={() => onInspectWork(activeWork)}
                  className="absolute -bottom-6 right-3 z-20 hidden w-[186px] cursor-pointer rounded-[32px] p-[6px] shadow-[0_26px_60px_rgba(24,4,15,0.58)] transition-transform duration-500 hover:-translate-y-1 sm:block md:w-[208px]"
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
              </>
            )}
          </div>

          {/* Right: Project Title, Metadata & 4-Item Vertical Switcher */}
          <div className="flex flex-col justify-between lg:col-span-4 lg:min-h-[420px] lg:pl-4">
            <div>
              <h3 className="jk-mono text-[clamp(26px,2.9vw,42px)] leading-[1.12] text-[var(--ink)]">
                {activeWork.name}
              </h3>
              <p className="mt-3 text-[16px] font-medium leading-snug text-[var(--ink)]">
                {activeWork.tagline}
              </p>
              <p className="mt-1.5 text-[14.5px] text-[var(--muted)]">{activeWork.meta}</p>
            </div>

            {/* 4-Item Vertical Switcher */}
            <div className="mt-10 flex flex-col items-start gap-2.5">
              {works.map((item, idx) => {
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
    </section>
  );
}
