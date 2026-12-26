import { useState } from 'react';
import { ArrowUpRight, Star } from '@phosphor-icons/react';
import { AWARDS_LIST, VOICES_LIST } from '../../data/junaPortfolio';
import { VariableHoverText } from './VariableHoverText';

/**
 * Exact Juna `.voices` (3-portrait expanding flex accordion + 5 stars + quote)
 * followed by `#awards` (borderless 4-column Swiss typographic table).
 */
export function JunaVoicesAndAwards() {
  const [activeVoice, setActiveVoice] = useState(0);
  const current = VOICES_LIST[activeVoice];

  return (
    <div className="relative z-20" style={{ background: 'var(--screen-gradient)' }}>
      {/* ================= VOICES / TESTIMONIALS (.voices) ================= */}
      <section className="mx-auto max-w-[1380px] px-5 py-24 sm:px-8 lg:px-14 lg:py-32">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.86fr_1fr] lg:gap-[7vw]">
          {/* Left: Interactive 3-Portrait Expanding Flex Accordion */}
          <div className="flex h-[min(54svh,500px)] w-full gap-2.5">
            {VOICES_LIST.map((voice, idx) => {
              const isActive = idx === activeVoice;
              return (
                <button
                  key={voice.id}
                  type="button"
                  onClick={() => setActiveVoice(idx)}
                  aria-label={`Read note from ${voice.name}`}
                  aria-pressed={isActive}
                  className="group relative h-full overflow-hidden rounded-[12px] border border-[var(--line)] focus-visible:outline-none"
                  style={{
                    flexGrow: isActive ? 5.4 : 1,
                    flexBasis: 0,
                    transition: 'flex-grow 1.05s cubic-bezier(0.65, 0, 0.15, 1)',
                    background: voice.toneBg,
                  }}
                >
                  <img
                    src={voice.portrait}
                    alt={voice.name}
                    className={`h-full w-full object-cover object-center transition-all duration-700 ${
                      isActive
                        ? 'scale-100 opacity-100'
                        : 'scale-105 opacity-45 group-hover:opacity-70'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: 5 Pink Accent Stars + Quote + Author */}
          <div key={current.id} className="transition-opacity duration-500">
            <div className="flex items-center gap-1.5" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  weight="fill"
                  style={{ color: 'var(--accent)' }}
                  aria-hidden="true"
                />
              ))}
            </div>

            <blockquote className="mt-6 text-[clamp(21px,2.2vw,31px)] font-normal leading-[1.36] tracking-[-0.02em] text-[var(--ink)]">
              “{current.quote}”
            </blockquote>

            <div className="mt-8">
              <p className="text-[15.5px] font-medium text-[var(--ink)]">{current.name}</p>
              <p className="mt-0.5 text-[14.5px] text-[var(--muted)]">{current.role}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= AWARDS & PUBLICATIONS (#awards) ================= */}
      <section
        id="awards"
        className="mx-auto max-w-[1380px] px-5 pb-28 pt-16 sm:px-8 lg:px-14 lg:pb-36"
      >
        <h2 className="jk-mono mb-14 text-[clamp(36px,5vw,84px)] leading-[1.06] tracking-[-0.065em] text-[var(--ink)] sm:mb-20">
          <VariableHoverText text="Awards & Honors" radius={220} maxWeight={700} maxScaleX={1.06} />
        </h2>

        <div className="space-y-1">
          {AWARDS_LIST.map((row) => {
            const inner = (
              <div className="group grid grid-cols-1 items-baseline gap-2 py-5 transition-colors sm:grid-cols-[110px_1.6fr_1fr_1fr] sm:gap-6 sm:py-6">
                <span className="text-[17px] text-[var(--muted)]">{row.year}</span>
                <span className="jk-mono text-[clamp(26px,3.2vw,48px)] tracking-[-0.065em] text-[var(--ink)] transition-colors group-hover:text-[var(--accent)]">
                  {row.title}
                </span>
                <span className="text-[17px] text-[var(--muted)]">{row.organization}</span>
                <span className="inline-flex items-center gap-1 text-[17px] font-medium text-[var(--ink)] sm:justify-end">
                  <span>{row.project}</span>
                  {row.href && <ArrowUpRight size={15} className="text-[var(--accent)]" aria-hidden="true" />}
                </span>
              </div>
            );

            if (row.href) {
              return (
                <a
                  key={`${row.year}-${row.title}`}
                  href={row.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-lg transition-colors hover:bg-[var(--glass-surface)] sm:px-3"
                >
                  {inner}
                </a>
              );
            }

            return (
              <div
                key={`${row.year}-${row.title}`}
                className="rounded-lg transition-colors hover:bg-[var(--glass-surface)] sm:px-3"
              >
                {inner}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
