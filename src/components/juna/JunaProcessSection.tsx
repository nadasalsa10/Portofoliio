import { useEffect, useRef, useState } from 'react';
import type { PortfolioCopy } from '../../data/junaI18n';
import { VariableHoverText } from './VariableHoverText';

interface JunaProcessSectionProps {
  copy: PortfolioCopy['process'];
}

function clamp(v: number, min = 0, max = 1) {
  return Math.max(min, Math.min(max, v));
}

/**
 * Exact Juna `#goes` Process Section:
 * - Heading "How a project goes" (72px Geist Mono)
 * - 4 alternating left/right steps connected by a continuous full-height S-curve SVG spline
 * - Accent stroke draws progressively on scroll with glowing tip dot & knot circles
 * - Opposite each step sits a massive ghosted Geist Mono numeral (`01`..`04`) filling vertically via clip-path
 */
export function JunaProcessSection({ copy }: JunaProcessSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [drawP, setDrawP] = useState(0);
  const [tip, setTip] = useState({ x: 500, y: 0 });

  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = trackRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = clamp((vh * 0.56 - rect.top) / Math.max(1, el.offsetHeight), 0, 1);
        setDrawP(p);

        const path = pathRef.current;
        if (path) {
          const total = path.getTotalLength();
          const pt = path.getPointAtLength(total * p);
          setTip({ x: pt.x, y: pt.y });
        }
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

  // Continuous sweeping S-curve spanning 4 alternating steps in viewBox 0 0 1000 1600
  const curveD =
    'M 500 0 C 500 150, 110 150, 110 310 C 110 490, 890 480, 890 690 C 890 890, 110 890, 110 1090 C 110 1290, 890 1290, 890 1460 C 890 1545, 500 1555, 500 1600';

  const knots = [
    { x: 110, y: 310, at: 0.20 },
    { x: 890, y: 690, at: 0.45 },
    { x: 110, y: 1090, at: 0.70 },
    { x: 890, y: 1460, at: 0.92 },
  ];

  return (
    <section
      id="goes"
      className="relative z-20 px-5 py-24 sm:px-8 lg:px-14 lg:py-32"
      style={{ background: 'var(--screen-gradient)' }}
    >
      <div className="mx-auto max-w-[1380px]">
        <h2 className="jk-mono text-[clamp(36px,5vw,84px)] leading-[1.06] tracking-[-0.065em] text-[var(--ink)]">
          <VariableHoverText text={copy.heading} radius={220} maxWeight={700} maxScaleX={1.06} />
        </h2>

        <div ref={trackRef} className="relative mt-16 lg:mt-24">
          {/* Continuous Full-Height S-Curve SVG Spline (Desktop) */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1000 1600"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            {/* Ghost base spline */}
            <path
              d={curveD}
              fill="none"
              stroke="var(--line)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
            />

            {/* Progressively drawn pink accent spline (exact normalized pathLength=1 sync) */}
            <path
              ref={pathRef}
              d={curveD}
              pathLength={1}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
              strokeDasharray="1"
              strokeDashoffset={1 - drawP}
            />

            {/* Step knot circles lighting up when passed */}
            {knots.map((knot, idx) => {
              const reached = drawP >= knot.at;
              return (
                <circle
                  key={idx}
                  cx={knot.x}
                  cy={knot.y}
                  r={reached ? 6.5 : 4.5}
                  fill={reached ? 'var(--accent)' : 'var(--bg)'}
                  stroke={reached ? 'var(--accent)' : 'var(--line)'}
                  strokeWidth="2.5"
                />
              );
            })}

            {/* Moving tip dot at the leading edge of the drawn spline */}
            {drawP > 0.01 && drawP < 0.995 && (
              <circle cx={tip.x} cy={tip.y} r="6.5" fill="var(--accent)" />
            )}
          </svg>

          {/* 4 Alternating Steps */}
          <div className="relative z-10 space-y-24 lg:space-y-0">
            {copy.steps.map((step, idx) => {
              const stepStart = idx * 0.23;
              const fillP = clamp((drawP - stepStart) / 0.22, 0, 1);
              const isLeft = step.side === 'left';

              return (
                <div
                  key={step.number}
                  className="grid min-h-[480px] grid-cols-1 items-center gap-8 lg:h-[74svh] lg:grid-cols-2 lg:gap-16"
                >
                  {/* Step Copy */}
                  <div
                    className={`${
                      isLeft
                        ? 'lg:order-1 lg:pl-24 lg:pr-8'
                        : 'lg:order-2 lg:pl-8 lg:pr-24'
                    }`}
                  >
                    <p className="text-[17px] text-[var(--muted)]">{step.timeframe}</p>
                    <h3 className="jk-mono mb-[18px] mt-[8px] text-[clamp(34px,4.2vw,62px)] leading-[1.08] tracking-[-0.065em] text-[var(--ink)]">
                      <VariableHoverText text={step.title} radius={190} maxWeight={680} maxScaleX={1.05} />
                    </h3>
                    <p className="max-w-[460px] text-[18px] leading-[1.55] text-[var(--muted)]">
                      {step.description}
                    </p>
                  </div>

                  {/* Giant Ghosted Numeral with Scroll-Driven Vertical Clip-Path Fill */}
                  <div
                    aria-hidden="true"
                    className={`flex select-none ${
                      isLeft
                        ? 'lg:order-2 lg:justify-center'
                        : 'lg:order-1 lg:justify-center'
                    }`}
                  >
                    <div className="relative inline-block">
                      <span className="jk-mono block text-[clamp(150px,19vw,320px)] leading-[0.8] tracking-[-0.05em] text-[var(--ink)] opacity-[0.09]">
                        {step.number}
                      </span>
                      <span
                        className="jk-mono pointer-events-none absolute inset-0 block text-[clamp(150px,19vw,320px)] leading-[0.8] tracking-[-0.05em] text-[var(--ink)] opacity-[0.35]"
                        style={{
                          clipPath: `inset(${((1 - fillP) * 100).toFixed(1)}% 0 0 0)`,
                        }}
                      >
                        {step.number}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
