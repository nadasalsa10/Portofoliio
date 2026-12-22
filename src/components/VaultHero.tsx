import { useState } from 'react';
import { ArrowDown, ArrowUpRight } from '@phosphor-icons/react';
import { CORE_DISCIPLINES, PORTFOLIO_TICKER, STUDENT_PROFILE } from '../data/vault';
import { HeroLivingBackdrop } from './HeroLivingBackdrop';
import { Magnetic, RevealWords } from './MotionPrimitives';
import { ThreeCardStage } from './ThreeCardStage';

export function VaultHero() {
  const [focusedCard, setFocusedCard] = useState<number>(0);

  return (
    <div id="hero" className="relative overflow-hidden bg-[var(--soot)] pt-[68px]">
      {/* Real GLSL Volumetric Smoke + Vivid Painted Turquoise/Ember Sky + Fireflies */}
      <HeroLivingBackdrop />

      {/* Main Official Student Portfolio Hero */}
      <section className="vault-wrap relative z-10 flex min-h-[calc(100vh-68px)] flex-col justify-between py-10 lg:py-12">
        <div className="my-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Formal UMDP Information Systems Student Identity */}
          <div className="lg:col-span-5">
            <div className="vault-eyebrow">
              <span>
                {STUDENT_PROFILE.major.toUpperCase()} · {STUDENT_PROFILE.semester.toUpperCase()}
              </span>
            </div>

            <div className="mt-5">
              <RevealWords
                as="h1"
                text={STUDENT_PROFILE.name}
                className="vault-h1 text-[4.25rem] tracking-[-0.03em] sm:text-[5.4rem] xl:text-[6.2rem]"
              />
              <p className="mt-2 font-serif text-2xl leading-snug text-[var(--vellum)] sm:text-3xl">
                <span className="vault-italic-gold">Mahasiswa Sistem Informasi.</span>{' '}
                <span className="block text-[var(--vellum-2)]">
                  {STUDENT_PROFILE.university}.
                </span>
              </p>
            </div>

            <p className="mt-6 max-w-[42ch] font-serif text-[17px] leading-[1.68] text-[var(--vellum-2)] drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
              {STUDENT_PROFILE.bioShort}
            </p>

            {/* Primary CTA + Quiet Secondary Link */}
            <div className="mt-9 flex flex-wrap items-center gap-7">
              <Magnetic>
                <a href="#proyek" className="btn-vault-gold">
                  <span>Lihat Proyek &amp; Karya</span>
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </a>
              </Magnetic>

              <a
                href="#perjalanan"
                className="group inline-flex items-center gap-2 font-mono text-[10.5px] font-light uppercase tracking-[0.24em] text-[var(--vellum)] transition-colors hover:text-[var(--gold-2)]"
              >
                <span>Perjalanan Studi</span>
                <ArrowDown
                  size={13}
                  weight="regular"
                  className="transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right Column: Illuminated Painted Three.js 3D Competency Card Fan */}
          <div className="relative lg:col-span-7">
            <ThreeCardStage activeIndex={focusedCard} onSelectIndex={setFocusedCard} />
          </div>
        </div>

        {/* Bottom 4-Column Competency Index Dock synced to Three.js 3D Cards */}
        <div className="mt-8 grid grid-cols-2 border-t border-[var(--hair)] bg-soot/65 backdrop-blur-md lg:grid-cols-4">
          {CORE_DISCIPLINES.map((disc, idx) => {
            const isActive = focusedCard === idx;
            return (
              <button
                key={disc.id}
                type="button"
                onMouseEnter={() => setFocusedCard(idx)}
                onClick={() => setFocusedCard(idx)}
                aria-pressed={isActive}
                className={`group relative border-b border-r border-[var(--hair)] px-5 py-4 text-left transition-colors duration-300 last:border-r-0 lg:border-b-0 ${
                  isActive ? 'bg-crypt/85' : 'hover:bg-crypt/55'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-45'
                  }`}
                  style={{ backgroundColor: disc.color }}
                />

                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[9.5px] font-light uppercase tracking-[0.24em] text-[var(--gold)]">
                    {disc.tag.split(' · ')[0]}
                  </span>
                  <span
                    className="h-2 w-2 rotate-45 border border-vellum/35"
                    style={{ backgroundColor: disc.color }}
                    aria-hidden="true"
                  />
                </div>

                <p
                  className={`mt-1.5 font-display text-sm tracking-[0.05em] transition-colors ${
                    isActive
                      ? 'text-[var(--gold-2)]'
                      : 'text-[var(--vellum)] group-hover:text-[var(--gold-2)]'
                  }`}
                >
                  {disc.title}
                </p>
                <p className="mt-0.5 font-serif text-xs italic text-[var(--vellum-2)]">
                  {disc.subtitle}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Seamless Slow Horizontal Academic & Competency Marquee */}
      <div className="relative z-10 overflow-hidden border-y border-[var(--hair)] bg-pitch/90 py-3.5">
        <div className="oath-track">
          {[...PORTFOLIO_TICKER, ...PORTFOLIO_TICKER].map((item, idx) => (
            <span
              key={idx}
              className="mx-8 inline-flex items-center gap-8 font-mono text-[10.5px] font-light uppercase tracking-[0.3em] text-[var(--mute)]"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rotate-45 bg-gold/70" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
