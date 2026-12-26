import { useEffect, useRef, useState } from 'react';
import type { PortfolioCopy } from '../../data/junaI18n';
import type { ServiceRowItem } from '../../data/junaPortfolio';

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
  const textOpacity = 0.36 + activeK * 0.64;

  return (
    <div
      ref={rowRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="grid min-h-[27vh] grid-cols-1 items-center gap-6 py-8 lg:grid-cols-[minmax(0,1fr)_270px] lg:gap-[clamp(28px,3vw,52px)]"
    >
      {/* Exact Juna Borderless Split-Word Geist Mono Row with Inline Frosted Pink 3D Glass Tile */}
      <div
        className="jk-mono flex flex-wrap items-center text-[clamp(36px,5.6vw,96px)] leading-[1.12] tracking-[-0.065em] transition-opacity duration-200 lg:flex-nowrap lg:whitespace-nowrap"
        style={{ opacity: textOpacity, color: 'var(--ink)' }}
      >
        <span>{service.leftWord}</span>

        {/* Animated Unclipped Frosted 3D Glass Tile Right Between the Words */}
        <span
          aria-hidden="true"
          className="relative inline-flex shrink-0 items-center justify-center overflow-hidden align-middle transition-[width,margin] duration-300 ease-out"
          style={{
            width: `${(activeK * 1.38).toFixed(3)}em`,
            height: '0.88em',
            marginLeft: activeK > 0.08 ? '0.22em' : '0.16em',
            marginRight: activeK > 0.08 ? '0.22em' : '0.16em',
            borderRadius: '0.09em',
            opacity: clamp(activeK * 1.4, 0, 1),
          }}
        >
          <img
            src={service.iconImage}
            alt=""
            className="h-full w-full object-cover transition-transform duration-500 ease-out"
            style={{
              transform: `scale(${(1.42 - activeK * 0.36).toFixed(3)})`,
            }}
          />
        </span>

        <span>{service.rightWord}</span>
      </div>

      {/* Exact Juna 270px Right Column (17px, line-height 1.45) */}
      <div className="text-[17px] leading-[1.45]">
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
interface JunaAboutAndServicesProps {
  about: PortfolioCopy['about'];
  services: PortfolioCopy['services'];
}

export function JunaAboutAndServices({ about, services }: JunaAboutAndServicesProps) {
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
        // Exact Juna convex dome arch: peaks cleanly as #about sweeps up over #more, flattens to 0 at rest
        const enterRatio = clamp(rect.top / vh, 0, 1);
        const bowCurve = Math.sin(enterRatio * Math.PI);
        setBow(bowCurve);

        // Word-by-word reveal progress across About
        const wordP = clamp((vh * 0.82 - rect.top) / (vh * 0.88), 0, 1);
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

  const allWords = about.paragraphs.map((p) => p.split(' '));
  const totalWords = allWords.reduce((acc, arr) => acc + arr.length, 0);
  let runningIdx = 0;

  return (
    <div
      className="jk-dome-top relative z-20 md:-mt-[100svh]"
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
        className="mx-auto max-w-[1380px] px-5 pb-[130px] pt-[150px] sm:px-8 lg:px-14"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_2.1fr] lg:gap-10">
          <div>
            <p className="text-[17px] font-normal text-[var(--muted)]">{about.label}</p>
          </div>

          <div className="space-y-[0.9em]">
            {allWords.map((words, pIdx) => (
              <p
                key={pIdx}
                className="text-[clamp(25px,2.8vw,44px)] font-normal leading-[1.25] tracking-[-0.03em] text-[var(--ink)]"
              >
                {words.map((word, wIdx) => {
                  const threshold = runningIdx / Math.max(1, totalWords);
                  runningIdx += 1;
                  const lit = clamp((aboutProgress - threshold * 0.82) / 0.16, 0, 1);
                  const opacity = 0.3 + lit * 0.7;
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

      {/* ================= WHAT I DO / SERVICES (#services) — Exact Juna Borderless Rows ================= */}
      <section
        id="services"
        className="mx-auto max-w-[1380px] px-5 pb-16 pt-[110px] sm:px-8 lg:px-14"
      >
        <p className="mb-[4vh] text-[17px] font-normal text-[var(--muted)]">{services.label}</p>

        <div>
          {services.items.map((service) => (
            <ServiceSplitRow key={service.id} service={service} />
          ))}
        </div>
      </section>
    </div>
  );
}
