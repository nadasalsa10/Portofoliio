import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';

const RAIL_SECTIONS = [
  { id: 'perjalanan', label: 'PERJALANAN' },
  { id: 'profil', label: 'PROFIL' },
  { id: 'keahlian', label: 'KEAHLIAN' },
  { id: 'proyek', label: 'PROYEK' },
  { id: 'pengalaman', label: 'AKADEMIK' },
];

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  hot: boolean;
}

interface AshWisp {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  soot: boolean;
}

export function VaultAtmosphere() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [activeId, setActiveId] = useState<string>('perjalanan');
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorHovering, setCursorHovering] = useState(false);

  // Lenis smooth scrolling synced to RAF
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

  // Track active section for right-edge progress rail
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

  // Canvas 2D rising embers + reactive ash/ember cursor trail + morphing astrolabe reticle
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const canvas = canvasRef.current;
    if (!canvas || reduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const embers: Ember[] = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.3,
      vy: -(0.24 + Math.random() * 0.62),
      size: 0.9 + Math.random() * 2.1,
      alpha: 0.25 + Math.random() * 0.58,
      phase: Math.random() * Math.PI * 2,
      hot: Math.random() > 0.42,
    }));

    const wisps: AshWisp[] = [];
    let lastX = -100;
    let lastY = -100;

    const onPointerMove = (e: PointerEvent) => {
      if (!finePointer) return;
      setCursorVisible(true);
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      const target = e.target as HTMLElement | null;
      setCursorHovering(Boolean(target?.closest?.('a, button, input, [role="button"]')));

      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (Math.hypot(dx, dy) > 7 && wisps.length < 56) {
        wisps.push({
          x: e.clientX + (Math.random() - 0.5) * 6,
          y: e.clientY + (Math.random() - 0.5) * 6,
          vx: dx * 0.045 + (Math.random() - 0.5) * 0.45,
          vy: dy * 0.045 - 0.38 - Math.random() * 0.45,
          life: 0,
          maxLife: 28 + Math.random() * 24,
          size: 1.3 + Math.random() * 2,
          soot: Math.random() > 0.65,
        });
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onPointerLeave = () => {
      setCursorVisible(false);
      setCursorHovering(false);
    };

    window.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Rising bonfire embers with turbulent swirl
      for (const e of embers) {
        e.x += e.vx + Math.sin(time * 0.0012 + e.phase) * 0.28;
        e.y += e.vy;
        if (e.y < -12) {
          e.y = height + 12;
          e.x = Math.random() * width;
        }
        if (e.x < -10) e.x = width + 10;
        if (e.x > width + 10) e.x = -10;

        const twinkle = 0.52 + 0.48 * Math.sin(time * 0.0045 + e.phase);
        const a = e.alpha * twinkle;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fillStyle = e.hot
          ? `rgba(230, 200, 135, ${a.toFixed(3)})`
          : `rgba(217, 122, 52, ${(a * 0.92).toFixed(3)})`;
        ctx.fill();
      }

      // Pointer velocity ash & ember trail
      for (let i = wisps.length - 1; i >= 0; i--) {
        const w = wisps[i];
        w.life += 1;
        w.x += w.vx;
        w.y += w.vy;
        w.vx *= 0.96;
        w.vy *= 0.98;
        if (w.life >= w.maxLife) {
          wisps.splice(i, 1);
          continue;
        }
        const progress = 1 - w.life / w.maxLife;
        ctx.beginPath();
        ctx.arc(w.x, w.y, w.size * progress, 0, Math.PI * 2);
        ctx.fillStyle = w.soot
          ? `rgba(138, 128, 113, ${(progress * 0.55).toFixed(3)})`
          : `rgba(230, 200, 135, ${(progress * 0.72).toFixed(3)})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <>
      {/* Rising Embers & Cursor Wisps Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 h-full w-full"
      />

      {/* Film Grain & Chiaroscuro Vignette */}
      <div aria-hidden="true" className="vault-grain pointer-events-none fixed inset-0 z-20 opacity-55" />
      <div aria-hidden="true" className="vault-vignette pointer-events-none fixed inset-0 z-20" />

      {/* Right-Edge Vertical Chapter Progress Rail (#rail) */}
      <aside
        aria-label="Portfolio section progress"
        className="fixed right-4 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-4 xl:flex"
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
                className={`font-mono text-[9px] uppercase tracking-[0.26em] transition-all duration-300 ${
                  isActive
                    ? 'translate-x-0 text-[var(--gold-2)] opacity-100'
                    : 'translate-x-1 text-[var(--mute)] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`block h-px transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-[var(--gold-2)] shadow-[0_0_10px_rgba(230,200,135,0.85)]'
                    : 'w-3 bg-[var(--hair)] group-hover:w-5 group-hover:bg-[var(--vellum-2)]'
                }`}
              />
            </a>
          );
        })}
      </aside>

      {/* Morphing Gilded Astrolabe Cursor Reticle */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[100] hidden transition-opacity duration-200 sm:block ${
          cursorVisible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-200 ${
            cursorHovering
              ? '-ml-6 -mt-6 h-12 w-12 rotate-45 border-gold-2 bg-gold/10 shadow-[0_0_24px_rgba(230,200,135,0.45)]'
              : '-ml-4 -mt-4 h-8 w-8 border-gold/75 shadow-[0_0_12px_rgba(200,162,78,0.28)]'
          }`}
        >
          <span
            className={`rounded-full bg-[var(--gold-2)] transition-all duration-200 ${
              cursorHovering ? 'h-1.5 w-1.5' : 'h-1 w-1'
            }`}
          />
        </div>
      </div>
    </>
  );
}
