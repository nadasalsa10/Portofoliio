import { useEffect, useState, type ReactNode } from 'react';

interface JunaAvatarRigProps {
  screenContent: ReactNode;
  onPhoneClick?: () => void;
  badgePosition?: 'laptop' | 'upper-right';
  className?: string;
  sizeClassName?: string;
}

/**
 * Interactive 3D-feel Avatar Stage featuring Nada Salsabilah's personal Memoji sticker:
 * - Anchored cleanly to the bottom edge (compensating for transparent sticker padding)
 * - Subtle pointer-tracking 3D tilt
 * - Sleek interactive floating screen badge positioned cleanly without blocking her face or wordmark.
 */
export function JunaAvatarRig({
  screenContent,
  onPhoneClick,
  badgePosition = 'laptop',
  className = '',
  sizeClassName = 'w-[min(86vw,640px)]',
}: JunaAvatarRigProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      setTilt({ rx: -ny * 4.2, ry: nx * 5.8 });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <div className={`relative flex items-end justify-center select-none overflow-visible ${className}`}>
      <div
        className={`relative aspect-square ${sizeClassName} transition-transform duration-200 ease-out`}
        style={{
          transform: `perspective(1200px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Ultra-HD 1024x1024 lossless transparent Memoji aligned flush to bottom edge */}
        <img
          src="/images/juna/avatar_nada_memoji_hd.png"
          alt="Avatar Memoji HD Nada Salsabilah dengan laptop"
          draggable={false}
          className="h-full w-full object-contain drop-shadow-[0_28px_46px_rgba(38,6,23,0.42)]"
        />

        {/* Sleek Interactive Floating Screen Card on Lower-Right of Laptop */}
        <div
          onClick={onPhoneClick}
          role={onPhoneClick ? 'button' : undefined}
          tabIndex={onPhoneClick ? 0 : undefined}
          onKeyDown={
            onPhoneClick
              ? (e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onPhoneClick();
                  }
                }
              : undefined
          }
          style={{
            position: 'absolute',
            left: badgePosition === 'upper-right' ? '66%' : '61%',
            top: badgePosition === 'upper-right' ? '42%' : '68%',
            width: '31%',
            minHeight: '13.5%',
            transform: badgePosition === 'upper-right' ? 'rotate(-2.5deg)' : 'rotate(2.6deg)',
            borderRadius: '14px',
            background: 'var(--phone-screen)',
            color: 'var(--ink)',
            border: '2.5px solid var(--phone-bezel)',
            zIndex: 30,
          }}
          className={`flex flex-col items-center justify-center overflow-hidden px-3 py-2 text-center shadow-[0_18px_36px_rgba(24,4,15,0.42),inset_0_0_0_1px_rgba(255,255,255,0.14)] transition-all duration-300 ${
            onPhoneClick ? 'cursor-pointer hover:-translate-y-0.5 hover:brightness-110' : ''
          }`}
        >
          {screenContent}
        </div>
      </div>
    </div>
  );
}
