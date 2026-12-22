import { useEffect, useState } from 'react';
import Lenis from 'lenis';

const RAIL_SECTIONS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'portofolio', label: 'Portofolio' },
  { id: 'kontak', label: 'Kontak' },
];

/**
 * Calm editorial motion layer:
 * - Lenis silky smooth scroll (respects prefers-reduced-motion)
 * - Minimalist right-edge section indicator rail
 */
export function VaultAtmosphere() {
  const [activeId, setActiveId] = useState<string>('beranda');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const mid = window.innerHeight * 0.42;
      for (const sec of RAIL_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= mid && rect.bottom >= mid) {
          setActiveId(sec.id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <aside
      aria-label="Navigasi progres bagian portofolio"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3.5 xl:flex"
    >
      {RAIL_SECTIONS.map((sec) => {
        const isActive = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            className="group flex items-center gap-3 py-0.5"
          >
            <span
              className={`font-sans text-[11px] font-medium tracking-[0.04em] transition-all duration-300 ${
                isActive
                  ? 'translate-x-0 text-rosebrand opacity-100'
                  : 'translate-x-1 text-ink-subtle opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
              }`}
            >
              {sec.label}
            </span>
            <span
              className={`block h-[2px] rounded-full transition-all duration-300 ${
                isActive
                  ? 'w-7 bg-rosebrand'
                  : 'w-3 bg-line/20 group-hover:w-5 group-hover:bg-ink-muted'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
