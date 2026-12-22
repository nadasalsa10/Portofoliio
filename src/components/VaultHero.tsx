import { useState } from 'react';
import { ArrowDown, ArrowUpRight, FileText, Sparkle } from '@phosphor-icons/react';
import { CORE_DISCIPLINES, PORTFOLIO_TICKER, STUDENT_PROFILE } from '../data/vault';
import { HeroLivingBackdrop } from './HeroLivingBackdrop';
import { Magnetic, RevealWords } from './MotionPrimitives';
import { ThreeCardStage } from './ThreeCardStage';

interface VaultHeroProps {
  onOpenCv: () => void;
  theme: 'light' | 'dark';
}

export function VaultHero({ onOpenCv, theme }: VaultHeroProps) {
  const [focusedCard, setFocusedCard] = useState<number>(0);

  return (
    <div id="beranda" className="relative overflow-hidden bg-canvas pt-[70px]">
      {/* Soft Silk-Aurora & Watercolor Mist WebGL Backdrop (Adapts to Light & Dark Mode) */}
      <HeroLivingBackdrop theme={theme} />

      {/* Main Official Student Portfolio Hero */}
      <section className="studio-wrap relative z-10 flex min-h-[calc(100vh-70px)] flex-col justify-between py-10 lg:py-12">
        <div className="my-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Nada Salsabilah Verified Identity */}
          <div className="lg:col-span-5">
            <div className="studio-eyebrow">
              <span>
                S1 Sistem Informasi · Semester 5 · {STUDENT_PROFILE.universityShort}
              </span>
            </div>

            <div className="mt-5">
              <RevealWords
                as="h1"
                text="Nada"
                italicWord="Salsabilah"
                className="studio-h1 text-[3.2rem] sm:text-[4.1rem] xl:text-[4.6rem]"
              />
              <p className="mt-3 text-lg font-medium text-ink sm:text-xl">
                {STUDENT_PROFILE.headline}
              </p>
              <div className="mt-2.5 inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-surface/85 px-3.5 py-1.5 text-xs font-medium text-ink-muted backdrop-blur-sm">
                <Sparkle size={13} weight="fill" className="text-rosebrand" aria-hidden="true" />
                <span>{STUDENT_PROFILE.university}</span>
                <span aria-hidden="true" className="text-ink-subtle">·</span>
                <span className="font-semibold text-rosebrand">IPK {STUDENT_PROFILE.gpa}</span>
              </div>
            </div>

            <p className="mt-5 max-w-[46ch] text-[15.5px] leading-[1.72] text-ink-muted">
              {STUDENT_PROFILE.objective}
            </p>

            {/* Primary CTA + View CV + Scroll cue */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Magnetic>
                <a href="#portofolio" className="btn-studio-primary">
                  <span>Lihat Portofolio</span>
                  <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={onOpenCv}
                className="btn-studio-secondary"
              >
                <FileText size={15} aria-hidden="true" />
                <span>Lihat CV</span>
              </button>

              <a
                href="#tentang"
                className="group inline-flex items-center gap-1.5 px-2 py-2 text-xs font-semibold text-ink-muted transition-colors hover:text-rosebrand"
              >
                <span>Tentang Saya</span>
                <ArrowDown
                  size={13}
                  className="transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Column: Clean Editorial Three.js 3D Competency Cards (No Fantasy Characters) */}
          <div className="relative lg:col-span-7">
            <ThreeCardStage
              activeIndex={focusedCard}
              onSelectIndex={setFocusedCard}
              theme={theme}
            />
          </div>
        </div>

        {/* Bottom 4-Column Competency Index Dock synced to Three.js 3D Cards */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_DISCIPLINES.map((disc, idx) => {
            const isActive = focusedCard === idx;
            return (
              <button
                key={disc.id}
                type="button"
                onMouseEnter={() => setFocusedCard(idx)}
                onClick={() => setFocusedCard(idx)}
                aria-pressed={isActive}
                className={`group relative rounded-2xl border p-4 text-left backdrop-blur-md transition-all duration-300 ${
                  isActive
                    ? 'border-[var(--color-border-strong)] bg-surface shadow-[var(--card-shadow)]'
                    : 'border-line/10 bg-surface/65 hover:border-[var(--color-border-strong)] hover:bg-surface/90'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-rosebrand">
                    {disc.code} · {disc.tag}
                  </span>
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: disc.color }}
                    aria-hidden="true"
                  />
                </div>

                <p className="mt-2 font-display text-[17px] font-medium text-ink transition-colors group-hover:text-rosebrand">
                  {disc.title}
                </p>
                <p className="mt-0.5 text-xs text-ink-muted">{disc.subtitle}</p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Seamless Editorial Marquee */}
      <div className="relative z-10 overflow-hidden border-y border-line/10 bg-surface/75 py-3.5 backdrop-blur-sm">
        <div className="marquee-track">
          {[...PORTFOLIO_TICKER, ...PORTFOLIO_TICKER].map((item, idx) => (
            <span
              key={idx}
              className="mx-7 inline-flex items-center gap-7 text-xs font-medium tracking-[0.04em] text-ink-muted"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-rosebrand/60" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
