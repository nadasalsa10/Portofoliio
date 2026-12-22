import { useEffect, useRef, useState } from 'react';
import { BookOpenText, Cube, HandGrabbing, Moon, Sun } from '@phosphor-icons/react';
import { Scene } from './BestsellerScene';
import { VaultSigil } from './VaultSigil';

interface BookGateProps {
  onUnlock: (edition?: string) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const HOLD_UNLOCK_MS = 1100;

export function BookGate({ onUnlock, theme, onToggleTheme }: BookGateProps) {
  const [unlockState, setUnlockState] = useState<{
    edition: string;
    delayMs: number;
  } | null>(null);
  const [cursor, setCursor] = useState({ x: -120, y: -120, visible: false });
  const [overBook, setOverBook] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [lockProgress, setLockProgress] = useState(0);

  const stageWrapRef = useRef<HTMLDivElement>(null);
  const onUnlockRef = useRef(onUnlock);
  onUnlockRef.current = onUnlock;

  const unlocking = unlockState !== null;
  const isDark = theme === 'dark';

  const openThreeUIBook = () => {
    const iframe = stageWrapRef.current?.querySelector('iframe');
    iframe?.contentWindow?.postMessage({ type: 'codex-open' }, '*');
  };

  const triggerPortal = (edition = 'codex', delayMs = 1100, sendOpen = false) => {
    if (sendOpen) openThreeUIBook();
    setUnlockState((prev) => prev ?? { edition, delayMs });
  };

  // Track pointer over main page & bridged from inside the 3D book iframe
  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      setCursor({ x: event.clientX, y: event.clientY, visible: true });
      setOverBook(false);
      setDragging(false);
    };

    const onPointerLeave = () => {
      setCursor((prev) => ({ ...prev, visible: false }));
      setOverBook(false);
    };

    const onMessage = (event: MessageEvent) => {
      const data = event.data;
      if (!data || typeof data !== 'object') return;

      if (data.type === 'book-cursor') {
        const iframe = stageWrapRef.current?.querySelector('iframe');
        const rect = iframe?.getBoundingClientRect();
        if (rect) {
          setCursor({
            x: rect.left + Number(data.x || 0),
            y: rect.top + Number(data.y || 0),
            visible: true,
          });
        }
        setOverBook(Boolean(data.overBook));
        setDragging(Boolean(data.dragging));
      } else if (data.type === 'book-cursor-end') {
        setDragging(false);
      } else if (data.type === 'book-cursor-leave') {
        setOverBook(false);
        setDragging(false);
      } else if (
        data.type === 'book-asset' &&
        data.kind === 'bestsellers' &&
        data.open === true
      ) {
        triggerPortal(
          typeof data.edition === 'string' ? data.edition : 'codex',
          1100,
          false
        );
      }
    };

    window.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('message', onMessage);
    };
  }, []);

  // Key-hover auto-unlock ring: aiming the key onto the 3D book turns the key & opens it
  useEffect(() => {
    if (unlocking) {
      setLockProgress(1);
      return;
    }
    if (!overBook || dragging) {
      setLockProgress(0);
      return;
    }

    let rafId = 0;
    const start = performance.now();
    const step = (now: number) => {
      const ratio = Math.min(1, (now - start) / HOLD_UNLOCK_MS);
      setLockProgress(ratio);
      if (ratio >= 1) {
        triggerPortal('codex', 1100, true);
        return;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [overBook, dragging, unlocking]);

  // Dedicated transition timer
  useEffect(() => {
    if (!unlockState) return;
    const timeoutId = window.setTimeout(() => {
      onUnlockRef.current(unlockState.edition);
    }, unlockState.delayMs);

    return () => window.clearTimeout(timeoutId);
  }, [unlockState]);

  const keyRotation = unlocking
    ? 90
    : overBook && !dragging
      ? -38 + lockProgress * 128
      : -38;
  const ringCircumference = 2 * Math.PI * 22;
  const ringDashOffset = ringCircumference * (1 - lockProgress);

  return (
    <div className="book-key-cursor-scope relative flex h-[100dvh] min-h-[560px] w-full flex-col overflow-hidden bg-canvas text-ink transition-colors duration-300">
      {/* Soft Silk Radial Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(52rem 36rem at 50% 48%, rgba(223, 163, 168, 0.14) 0%, rgba(184, 146, 106, 0.08) 42%, rgba(20, 17, 18, 0.96) 78%)'
            : 'radial-gradient(52rem 36rem at 50% 48%, rgba(242, 225, 227, 0.72) 0%, rgba(243, 236, 228, 0.55) 44%, rgba(250, 247, 242, 0.98) 80%)',
        }}
      />

      {/* Clean Editorial Header with Light/Dark Toggle */}
      <header className="relative z-10 shrink-0 border-b border-line/10 bg-canvas/80 backdrop-blur-md">
        <div className="studio-wrap flex h-14 items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <VaultSigil className="h-6 w-6 text-rosebrand" />
            <span className="font-display text-base font-medium tracking-[-0.01em] text-ink">
              Nada Salsabilah
            </span>
            <span className="hidden text-xs font-medium text-ink-subtle sm:inline">
              · Sistem Informasi UMDP
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs font-medium text-rosebrand md:inline">
              {unlocking ? 'Buku Terbuka · Memasuki Portofolio' : 'Gerbang Buku 3D Interaktif'}
            </span>
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Ubah ke Mode Terang' : 'Ubah ke Mode Gelap'}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-line/15 bg-surface px-3.5 text-xs font-medium text-ink transition-colors hover:border-rosebrand hover:text-rosebrand"
            >
              {isDark ? (
                <>
                  <Sun size={15} weight="duotone" className="text-champagne" aria-hidden="true" />
                  <span>Terang</span>
                </>
              ) : (
                <>
                  <Moon size={15} weight="duotone" className="text-rosebrand" aria-hidden="true" />
                  <span>Gelap</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Center 3D Book Stage — Fluidly fits any viewport without clipping */}
      <main className="relative z-10 mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col items-center justify-between px-5 py-3 sm:px-8 sm:py-4">
        <div className="shrink-0 text-center">
          <div className="studio-eyebrow justify-center text-[11px]">
            <span>
              {unlocking
                ? 'Kunci Terbuka · Selamat Datang'
                : 'Portofolio Mahasiswa · S1 Sistem Informasi UMDP'}
            </span>
          </div>
          <h1 className="studio-h1 mt-1.5 text-2xl sm:text-3xl">
            {unlocking ? (
              <>
                Membuka <span className="studio-italic-accent">portofolio…</span>
              </>
            ) : (
              <>
                Arahkan kunci untuk <span className="studio-italic-accent">membuka buku</span>
              </>
            )}
          </h1>
        </div>

        {/* Exact ThreeUI <BestsellerBooks /> Stage */}
        <div
          ref={stageWrapRef}
          className={`relative my-2.5 min-h-[280px] w-full max-w-[760px] flex-1 rounded-[20px] border border-[var(--color-border-strong)] bg-surface p-1.5 shadow-[var(--card-shadow)] transition-all duration-700 ${
            unlocking ? 'scale-[1.02]' : 'scale-100'
          }`}
        >
          {/* Ambient soft blush/rose-gold aura behind the 3D book */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 rounded-[28px] transition-opacity duration-500"
            style={{
              opacity: unlocking ? 0.9 : overBook ? 0.5 + lockProgress * 0.4 : 0.25,
              background: isDark
                ? 'radial-gradient(circle at 50% 48%, rgba(223, 163, 168, 0.34) 0%, rgba(184, 146, 106, 0.14) 48%, transparent 74%)'
                : 'radial-gradient(circle at 50% 48%, rgba(157, 92, 99, 0.22) 0%, rgba(184, 146, 106, 0.14) 48%, transparent 74%)',
              filter: 'blur(26px)',
            }}
          />

          <div className="h-full w-full">
            <Scene background={theme} />
          </div>
        </div>

        {/* Compact Single-Row Controls & Accessible Fallback CTA */}
        <div className="flex shrink-0 flex-wrap items-center justify-center gap-x-5 gap-y-2 pb-1">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs font-medium text-ink-muted">
            <span className="inline-flex items-center gap-1.5 text-rosebrand">
              <BookOpenText size={14} aria-hidden="true" />
              Arahkan atau Klik Sampul Buku
            </span>
            <span className="inline-flex items-center gap-1.5">
              <HandGrabbing size={14} className="text-champagne" aria-hidden="true" />
              Geser untuk Putar 3D
            </span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <Cube size={14} className="text-champagne" aria-hidden="true" />
              3 Edisi Sampul
            </span>
          </div>

          <button
            type="button"
            onClick={() => triggerPortal('codex', 950, true)}
            disabled={unlocking}
            className="btn-studio-primary min-h-[38px] px-5 text-xs"
          >
            <span>{unlocking ? 'Membuka Portofolio…' : 'Buka & Masuk'}</span>
          </button>
        </div>
      </main>

      {/* Custom Delicate Rose-Gold Key Cursor (Desktop fine-pointer) */}
      {cursor.visible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[100] hidden sm:block"
          style={{
            transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)`,
          }}
        >
          {/* Unlock Progress Ring */}
          <svg
            viewBox="0 0 56 56"
            className="absolute -left-7 -top-7 h-14 w-14 -rotate-90 transition-opacity duration-200"
            style={{ opacity: overBook || unlocking ? 1 : 0.28 }}
          >
            <circle
              cx="28"
              cy="28"
              r="22"
              fill="none"
              stroke="var(--color-border-strong)"
              strokeWidth="1.4"
            />
            <circle
              cx="28"
              cy="28"
              r="22"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringDashOffset}
            />
          </svg>

          {/* Delicate Editorial Skeleton Key */}
          <svg
            viewBox="0 0 48 48"
            className="absolute -left-4 -top-4 h-10 w-10 transition-transform duration-150"
            style={{
              transform: `rotate(${keyRotation}deg) scale(${overBook ? 1.12 : 1})`,
              filter: overBook
                ? 'drop-shadow(0 4px 12px rgba(157, 92, 99, 0.55))'
                : 'drop-shadow(0 2px 6px rgba(35, 30, 27, 0.25))',
            }}
          >
            <circle
              cx="12"
              cy="24"
              r="7.2"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2.4"
            />
            <circle
              cx="12"
              cy="24"
              r="3"
              fill="none"
              stroke="var(--color-champagne)"
              strokeWidth="1.3"
            />
            <line
              x1="19"
              y1="24"
              x2="43"
              y2="24"
              stroke="var(--color-accent)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <line
              x1="23"
              y1="20.5"
              x2="23"
              y2="27.5"
              stroke="var(--color-champagne)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M34 24V31H37V27.5H39.5V31H42.5V24"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="2.2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </svg>

          {(overBook || unlocking) && (
            <span className="absolute left-9 top-2 whitespace-nowrap rounded-full border border-[var(--color-border-strong)] bg-surface/95 px-2.5 py-0.5 text-[11px] font-semibold text-rosebrand shadow-sm">
              {unlocking ? 'Terbuka' : dragging ? 'Memutar' : 'Membuka Kunci'}
            </span>
          )}
        </div>
      )}

      {/* Soft Dissolve Curtain */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-50 transition-opacity duration-500 ${
          unlocking ? 'opacity-100 delay-500' : 'opacity-0'
        }`}
        style={{
          background: isDark
            ? 'radial-gradient(circle at 50% 48%, rgba(223, 163, 168, 0.16) 0%, rgba(20, 17, 18, 0.96) 64%, #141112 100%)'
            : 'radial-gradient(circle at 50% 48%, rgba(242, 225, 227, 0.4) 0%, rgba(250, 247, 242, 0.96) 64%, #FAF7F2 100%)',
        }}
      />
    </div>
  );
}
