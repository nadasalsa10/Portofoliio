import { useEffect, useRef, useState } from 'react';
import { JOURNEY_CHAPTERS, STUDENT_PROFILE } from '../data/vault';

export function VaultDescent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const passed = Math.min(totalScrollable, Math.max(0, -rect.top));
      setProgress(passed / totalScrollable);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const total = JOURNEY_CHAPTERS.length;
  const activeIndex = Math.min(total - 1, Math.floor(progress * total));
  const activeChapter = JOURNEY_CHAPTERS[activeIndex];
  const progressPct = Math.round(progress * 100);

  return (
    <section
      id="perjalanan"
      ref={containerRef}
      className="relative h-[340vh] bg-[var(--pitch)]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden border-b border-[var(--hair)]">
        {/* Crossfading Full-Bleed Atmospheric Chapter Plates with Push-In Parallax */}
        {JOURNEY_CHAPTERS.map((chapter, idx) => {
          const isActive = idx === activeIndex;
          const chapterSpan = 1 / total;
          const localProgress = Math.max(
            0,
            Math.min(1, (progress - idx * chapterSpan) / chapterSpan)
          );
          const scale = 1.04 + localProgress * 0.09;

          return (
            <div
              key={chapter.roman}
              aria-hidden={!isActive}
              className="pointer-events-none absolute inset-0 transition-opacity duration-700 ease-out"
              style={{ opacity: isActive ? 1 : 0 }}
            >
              <img
                src={chapter.image}
                alt=""
                className="h-full w-full object-cover object-center opacity-42 saturate-[0.55] transition-transform duration-300 ease-out"
                style={{ transform: `scale(${scale.toFixed(3)})` }}
              />
              <div className="absolute inset-0" style={{ background: chapter.tint }} />
            </div>
          );
        })}

        {/* Centered Academic Progression Storytelling (Semester 1 -> Semester 5) */}
        <div className="vault-wrap relative z-10 max-w-3xl text-center">
          {JOURNEY_CHAPTERS.map((chapter, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={chapter.roman}
                className={`transition-all duration-700 ease-out ${
                  isActive
                    ? 'relative translate-y-0 opacity-100'
                    : 'pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 opacity-0'
                }`}
              >
                <p className="font-mono text-[11px] font-light uppercase tracking-[0.32em] text-[var(--gold)]">
                  {chapter.roman} — {chapter.label}
                </p>
                <h2 className="vault-h1 mt-4 text-4xl sm:text-5xl lg:text-6xl">
                  {chapter.heading}{' '}
                  <span className="vault-italic-gold">{chapter.italicWord}</span>
                </h2>
                <p className="mx-auto mt-5 max-w-xl font-serif text-lg leading-relaxed text-[var(--vellum-2)] sm:text-xl">
                  {chapter.copy}
                </p>
                <p className="mt-6 inline-block border border-[var(--hair)] bg-pitch/80 px-3.5 py-1.5 font-mono text-[10px] font-light uppercase tracking-[0.24em] text-[var(--gold-2)]">
                  {chapter.milestone}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom-Left Live Semester Counter & UMDP Track */}
        <div className="vault-wrap pointer-events-none absolute inset-x-0 bottom-8 z-20 flex items-end justify-between">
          <div>
            <p className="font-display text-2xl tabular-nums tracking-[0.06em] text-[var(--gold-2)] sm:text-3xl">
              {activeChapter.semesterLabel}
            </p>
            <p className="mt-1 font-mono text-[10px] font-light uppercase tracking-[0.24em] text-[var(--mute)]">
              {STUDENT_PROFILE.university.toUpperCase()} · {progressPct}%
            </p>
          </div>

          <div className="flex flex-col items-end gap-2">
            <div className="h-px w-28 overflow-hidden bg-[var(--hair)]">
              <div
                className="h-full bg-[var(--gold-2)] transition-all duration-150"
                style={{ width: `${Math.max(8, progressPct)}%` }}
              />
            </div>
            <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.22em]">
              {JOURNEY_CHAPTERS.map((ch, idx) => (
                <span
                  key={ch.roman}
                  className={`transition-colors duration-300 ${
                    idx === activeIndex ? 'text-[var(--gold-2)]' : 'text-[var(--faint)]'
                  }`}
                >
                  {ch.roman.replace('SEMESTER ', '')}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
