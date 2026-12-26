import { useEffect, useRef, useState } from 'react';
import { ABOUT_PARAGRAPHS, SERVICES_LIST, type ServiceRowItem } from '../../data/junaPortfolio';

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

function ServiceSplitRow({ service }: { service: ServiceRowItem }) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [k, setK] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = rowRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const centerY = rect.top + rect.height / 2;
        const distFromMid = Math.abs(centerY - window.innerHeight * 0.5);
        const radius = window.innerHeight * 0.42;
        const nextK = clamp(1 - distFromMid / radius, 0, 1);
        setK(nextK);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const activeK = hovered ? Math.max(k, 0.95) : k;
  const iconWidthEm = activeK * 1.32;
  const textOpacity = 0.36 + activeK * 0.64;

  return (
    <div
      ref={rowRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="grid min-h-[24vh] grid-cols-1 items-center gap-5 border-t border-[var(--line)] py-8 lg:grid-cols-[1fr_270px] lg:gap-10 lg:py-10"
    >
      {/* Giant Geist Mono Split-Word Title with Inline Frosted Pink 3D Glass Icon */}
      <div
        className="jk-mono flex flex-wrap items-center text-[clamp(36px,5.2vw,88px)] leading-[1.04] transition-opacity duration-200 lg:flex-nowrap lg:whitespace-nowrap"
        style={{ opacity: textOpacity, color: 'var(--ink)' }}
      >
        <span>{service.leftWord}</span>

        {/* Animated Unclipped Frosted 3D Glass Tile Right Between the Words */}
        <span
          aria-hidden="true"
          className="relative inline-flex shrink-0 items-center justify-center overflow-hidden align-middle transition-[width,margin] duration-300 ease-out"
          style={{
            width: `${iconWidthEm.toFixed(3)}em`,
            height: '0.96em',
            marginLeft: activeK > 0.08 ? '0.24em' : '0.18em',
            marginRight: activeK > 0.08 ? '0.24em' : '0.18em',
            borderRadius: '0.14em',
            opacity: clamp(activeK * 1.4, 0, 1),
          }}
        >
          <img
            src={service.iconImage}
            alt=""
            className="h-full w-full object-cover transition-transform duration-500 ease-out"
            style={{
              transform: `scale(${(1.38 - activeK * 0.32).toFixed(3)})`,
            }}
          />
        </span>

        <span>{service.rightWord}</span>
      </div>

      {/* Right Pricing/Stack & Description Column */}
      <div className="text-[14.5px] leading-[1.5]">
        <p className="font-medium text-[var(--ink)]">{service.priceLabel}</p>
        <p className="mt-1 text-[var(--muted)]">{service.description}</p>
      </div>
    </div>
  );
}

/**
 * Exact Juna `#about` + `#services` sections:
 * - Curved dome arch sweeping up from the Gallery Wall
 * - Asymmetric 2-column About Me with word-by-word scroll opacity reveal (0.28 -> 1.0)
 * - 4 full-width split-word Service rows with frosted 3D glass icons revealing between words
 */
export function JunaAboutAndServices() {
  const aboutRef = useRef<HTMLElement>(null);
  const [aboutProgress, setAboutProgress] = useState(0);
  const [bow, setBow] = useState(0.85);

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = aboutRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        // Dome bow flattens gracefully as About sweeps up
        const domeP = clamp(rect.top / vh, 0, 1);
        setBow(0.18 + domeP * 0.82);

        // Word-by-word reveal progress across About
        const wordP = clamp((vh * 0.85 - rect.top) / (vh * 0.92), 0, 1);
        setAboutProgress(wordP);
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

  const allWords = ABOUT_PARAGRAPHS.map((p) => p.split(' '));
  const totalWords = allWords.reduce((acc, arr) => acc + arr.length, 0);
  let runningIdx = 0;

  return (
    <div
      className="jk-dome-top relative z-20"
      style={
        {
          background: 'var(--screen-gradient)',
          '--bow': bow.toFixed(3),
        } as React.CSSProperties
      }
    >
      {/* ================= ABOUT ME (#about) ================= */}
      <section
        id="about"
        ref={aboutRef}
        className="mx-auto max-w-[1380px] px-5 pb-28 pt-28 sm:px-8 lg:px-14 lg:pb-36 lg:pt-40"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2.1fr] lg:gap-10">
          <div>
            <p className="text-[16px] text-[var(--muted)]">About me</p>
          </div>

          <div className="space-y-8">
            {allWords.map((words, pIdx) => (
              <p
                key={pIdx}
                className="text-[clamp(24px,2.75vw,42px)] font-normal leading-[1.24] tracking-[-0.03em] text-[var(--ink)]"
              >
                {words.map((word, wIdx) => {
                  const threshold = runningIdx / Math.max(1, totalWords);
                  runningIdx += 1;
                  const lit = clamp((aboutProgress - threshold * 0.82) / 0.16, 0, 1);
                  const opacity = 0.28 + lit * 0.72;
                  return (
                    <span
                      key={`${pIdx}-${wIdx}`}
                      style={{ opacity }}
                      className="transition-opacity duration-150"
                    >
                      {word}
                      {wIdx < words.length - 1 ? ' ' : ''}
                    </span>
                  );
                })}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ================= WHAT I DO / SERVICES (#services) ================= */}
      <section
        id="services"
        className="mx-auto max-w-[1380px] border-t border-[var(--line)] px-5 pb-28 pt-16 sm:px-8 lg:px-14 lg:pb-36"
      >
        <p className="mb-10 text-[16px] text-[var(--muted)]">What I do</p>

        <div className="border-b border-[var(--line)]">
          {SERVICES_LIST.map((service) => (
            <ServiceSplitRow key={service.id} service={service} />
          ))}
        </div>
      </section>
    </div>
  );
}
