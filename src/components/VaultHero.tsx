import { useState } from 'react';
import { ArrowDown, ArrowUpRight, FileText } from '@phosphor-icons/react';
import { CORE_DISCIPLINES, PORTFOLIO_TICKER, STUDENT_PROFILE } from '../data/vault';
import { HeroLivingBackdrop } from './HeroLivingBackdrop';
import { Magnetic, RevealWords } from './MotionPrimitives';
import { ThreeCardStage } from './ThreeCardStage';

interface VaultHeroProps {
  onOpenCv: () => void;
}

export function VaultHero({ onOpenCv }: VaultHeroProps) {
  const [focusedCard, setFocusedCard] = useState<number>(0);

  return (
    <div id="beranda" className="relative overflow-hidden bg-[var(--soot)] pt-[68px]">
      {/* Real GLSL Volumetric Smoke + Vivid Painted Turquoise/Ember Sky + Fireflies */}
      <HeroLivingBackdrop />

      {/* Main Official Student Portfolio Hero */}
      <section className="vault-wrap relative z-10 flex min-h-[calc(100vh-68px)] flex-col justify-between py-10 lg:py-12">
        <div className="my-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Column: Nada Salsabilah Verified Identity */}
          <div className="lg:col-span-5">
            <div className="vault-eyebrow">
              <span>
                S1 SISTEM INFORMASI · SEMESTER 5 · {STUDENT_PROFILE.universityShort}
              </span>
            </div>

            <div className="mt-5">
              <RevealWords
                as="h1"
                text="NADA"
                className="vault-h1 text-[4rem] tracking-[-0.03em] sm:text-[5.2rem] xl:text-[5.9rem]"
              />
              <p className="mt-1 font-display text-xl tracking-[0.18em] text-[var(--gold-2)] sm:text-2xl">
                SALSABILAH
              </p>
              <p className="mt-3 font-serif text-xl leading-snug text-[var(--vellum)] sm:text-2xl">
                <span className="vault-italic-gold">UI/UX Designer</span> &amp; Web Developer
                <span className="block text-base text-[var(--vellum-2)] sm:text-lg">
                  {STUDENT_PROFILE.university} · IPK {STUDENT_PROFILE.gpa}
                </span>
              </p>
            </div>

            <p className="mt-5 max-w-[42ch] font-serif text-[16.5px] leading-[1.68] text-[var(--vellum-2)] drop-shadow-[0_1px_8px_rgba(0,0,0,0.85)]">
              {STUDENT_PROFILE.objective}
            </p>

            {/* Primary CTA + View CV + Scroll cue */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Magnetic>
                <a href="#portofolio" className="btn-vault-gold">
                  <span>Lihat Portofolio</span>
                  <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                </a>
              </Magnetic>

              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex min-h-[46px] items-center gap-2 border border-gold/45 bg-soot/65 px-5 font-mono text-[10.5px] uppercase tracking-[0.22em] text-[var(--vellum)] backdrop-blur-sm transition-colors hover:border-[var(--gold-2)] hover:text-[var(--gold-2)]"
              >
                <FileText size={14} aria-hidden="true" />
                <span>Lihat CV</span>
              </button>

              <a
                href="#tentang"
                className="group inline-flex items-center gap-1.5 font-mono text-[10px] font-light uppercase tracking-[0.24em] text-[var(--vellum-2)] transition-colors hover:text-[var(--gold-2)]"
              >
                <span>Tentang</span>
                <ArrowDown
                  size={12}
                  className="transition-transform group-hover:translate-y-0.5"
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

      {/* Seamless Slow Horizontal Marquee */}
      <div className="relative z-10 overflow-hidden border-y border-[var(--hair)] bg-pitch/90 py-3.5">
        <div className="oath-track">
          {[...PORTFOLIO_TICKER, ...PORTFOLIO_TICKER].map((item, idx) => (
            <span
              key={idx}
              className="mx-8 inline-flex items-center gap-8 font-mono text-[10.5px] font-light uppercase tracking-[0.28em] text-[var(--mute)]"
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
