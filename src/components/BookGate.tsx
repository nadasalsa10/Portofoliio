import { useEffect, useRef, useState } from 'react';
import { BookOpenText, Cube, HandGrabbing } from '@phosphor-icons/react';
import { Scene } from './BestsellerScene';
import { VaultSigil } from './VaultSigil';

interface BookGateProps {
  onUnlock: (edition?: string) => void;
}

const HOLD_UNLOCK_MS = 1150;

export function BookGate({ onUnlock }: BookGateProps) {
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

  const openThreeUIBook = () => {
    const iframe = stageWrapRef.current?.querySelector('iframe');
    iframe?.contentWindow?.postMessage({ type: 'codex-open' }, '*');
  };

  const triggerPortal = (edition = 'codex', delayMs = 1150, sendOpen = false) => {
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
          1150,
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

  // Key-hover auto-unlock ring: aiming the key onto the 3D book turns the key & opens it!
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
        triggerPortal('codex', 1150, true);
        return;
      }
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [overBook, dragging, unlocking]);

  // Dedicated transition timer (never cancelled by unrelated state flips)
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
    <div className="custom-cursor-scope relative flex h-[100dvh] min-h-[560px] w-full flex-col overflow-hidden bg-[var(--soot)] text-[var(--vellum)]">
      {/* Subtle Film Grain + Deep Crypt Radial Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(50rem 36rem at 50% 48%, rgba(200, 162, 78, 0.12) 0%, rgba(122, 33, 41, 0.08) 42%, rgba(5, 4, 4, 0.96) 78%)',
        }}
      />
      <div aria-hidden="true" className="vault-grain pointer-events-none fixed inset-0 z-0 opacity-70" />

      {/* Top Hairline Ceremonial Header */}
      <header className="relative z-10 shrink-0 border-b border-[var(--hair)]">
        <div className="vault-wrap flex h-12 items-center justify-between">
          <div className="flex items-center gap-2.5">
            <VaultSigil className="h-5 w-5 text-[var(--gold)]" />
            <span className="font-display text-xs tracking-[0.28em] text-[var(--vellum)]">
              NADA · PORTOFOLIO MAHASISWA
            </span>
          </div>
          <span className="font-mono text-[9.5px] font-light uppercase tracking-[0.22em] text-[var(--gold)]">
            {unlocking ? 'BUKU TERBUKA · MEMASUKI PORTOFOLIO' : 'SISTEM INFORMASI · UMDP'}
          </span>
        </div>
      </header>

      {/* Center 3D Book Stage — Flex-fills available viewport height so nothing is ever cut off */}
      <main className="relative z-10 mx-auto flex min-h-0 w-full max-w-4xl flex-1 flex-col items-center justify-between px-5 py-3 sm:px-8 sm:py-4">
        <div className="shrink-0 text-center">
          <div className="vault-eyebrow justify-center text-[10px]">
            <span>{unlocking ? 'KUNCI TERBUKA · SELAMAT DATANG' : 'UNIVERSITAS MULTI DATA PALEMBANG · SEMESTER 5'}</span>
          </div>
          <h1 className="vault-h1 mt-1 text-2xl sm:text-3xl">
            {unlocking ? (
              <>
                Membuka <span className="vault-italic-gold">portofolio…</span>
              </>
            ) : (
              <>
                Arahkan kunci untuk <span className="vault-italic-gold">membuka</span>
              </>
            )}
          </h1>
        </div>

        {/* Exact ThreeUI <BestsellerBooks /> Stage — fluidly adapts to any laptop or desktop height */}
        <div
          ref={stageWrapRef}
          className={`gb relative my-2.5 min-h-[280px] w-full max-w-[760px] flex-1 bg-[var(--crypt)] p-1.5 transition-all duration-700 ${
            unlocking ? 'scale-[1.03] brightness-110' : 'scale-100'
          }`}
        >
          {/* Ambient golden glow behind the 3D book as the key turns */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 -z-10 transition-opacity duration-500"
            style={{
              opacity: unlocking ? 0.95 : overBook ? 0.45 + lockProgress * 0.45 : 0.2,
              background:
                'radial-gradient(circle at 50% 48%, rgba(230, 200, 135, 0.36) 0%, rgba(217, 122, 52, 0.16) 45%, transparent 72%)',
              filter: 'blur(26px)',
            }}
          />

          <div className="h-full w-full">
            <Scene />
          </div>
        </div>

        {/* Compact Single-Row Controls & Fallback Button */}
        <div className="flex shrink-0 flex-wrap items-center justify-center gap-x-5 gap-y-2 pb-1">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 font-mono text-[9.5px] font-light uppercase tracking-[0.18em] text-[var(--mute)]">
            <span className="inline-flex items-center gap-1.5 text-[var(--gold-2)]">
              <BookOpenText size={13} aria-hidden="true" />
              Arahkan atau Klik Sampul Buku
            </span>
            <span className="inline-flex items-center gap-1.5">
              <HandGrabbing size={13} className="text-[var(--gold)]" aria-hidden="true" />
              Geser untuk Putar 3D
            </span>
            <span className="hidden items-center gap-1.5 sm:inline-flex">
              <Cube size={13} className="text-[var(--gold)]" aria-hidden="true" />
              3 Edisi Buku
            </span>
          </div>

          <button
            type="button"
            onClick={() => triggerPortal('codex', 950, true)}
            disabled={unlocking}
            className="btn-vault-gold min-h-[36px] px-4 text-[10px]"
          >
            <span>{unlocking ? 'Membuka Portofolio…' : 'Buka & Masuk'}</span>
          </button>
        </div>
      </main>

      {/* Custom Antique Gilded Skeleton Key Cursor (Desktop fine-pointer) */}
      {cursor.visible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[100] hidden sm:block"
          style={{
            transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)`,
          }}
        >
          {/* Lock Progress Astrolabe Ring (appears when key aims at the 3D book) */}
          <svg
            viewBox="0 0 56 56"
            className="absolute -left-7 -top-7 h-14 w-14 -rotate-90 transition-opacity duration-200"
            style={{ opacity: overBook || unlocking ? 1 : 0.25 }}
          >
            <circle
              cx="28"
              cy="28"
              r="22"
              fill="none"
              stroke="rgba(233, 224, 204, 0.16)"
              strokeWidth="1.2"
            />
            <circle
              cx="28"
              cy="28"
              r="22"
              fill="none"
              stroke="var(--gold-2)"
              strokeWidth="2"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringDashOffset}
              style={{
                filter: 'drop-shadow(0 0 6px rgba(230, 200, 135, 0.85))',
              }}
            />
          </svg>

          {/* Sculpted Antique Gilded Skeleton Key */}
          <svg
            viewBox="0 0 48 48"
            className="absolute -left-4 -top-4 h-10 w-10 transition-transform duration-150"
            style={{
              transform: `rotate(${keyRotation}deg) scale(${overBook ? 1.12 : 1})`,
              filter: overBook
                ? 'drop-shadow(0 0 12px rgba(230, 200, 135, 0.92))'
                : 'drop-shadow(0 3px 8px rgba(0, 0, 0, 0.85))',
            }}
          >
            {/* Ornate Bow (Handle) */}
            <circle
              cx="12"
              cy="24"
              r="7.2"
              fill="none"
              stroke="var(--gold-2)"
              strokeWidth="2.3"
            />
            <circle
              cx="12"
              cy="24"
              r="3"
              fill="none"
              stroke="var(--gold)"
              strokeWidth="1.2"
            />
            {/* Key Shaft */}
            <line
              x1="19"
              y1="24"
              x2="43"
              y2="24"
              stroke="var(--gold-2)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            {/* Collar Ring */}
            <line
              x1="23"
              y1="20.5"
              x2="23"
              y2="27.5"
              stroke="var(--gold)"
              strokeWidth="1.8"
            />
            {/* Key Teeth (Bit) */}
            <path
              d="M34 24V31.5H37V27.5H39.5V31.5H42.5V24"
              fill="none"
              stroke="var(--gold-2)"
              strokeWidth="2.1"
              strokeLinejoin="miter"
            />
          </svg>

          {/* Live micro status label beside key */}
          {(overBook || unlocking) && (
            <span className="absolute left-9 top-2 whitespace-nowrap border border-[var(--hair)] bg-pitch/90 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--gold-2)]">
              {unlocking ? 'TERBUKA' : dragging ? 'MEMUTAR' : 'MEMBUKA KUNCI'}
            </span>
          )}
        </div>
      )}

      {/* Delayed Warm Vault Dissolve Curtain (shows 3D cover swinging open first!) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-50 transition-opacity duration-500 ${
          unlocking ? 'opacity-100 delay-500' : 'opacity-0'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(230, 200, 135, 0.24) 0%, rgba(10, 9, 8, 0.92) 56%, rgba(5, 4, 4, 1) 100%)',
        }}
      />
    </div>
  );
}
