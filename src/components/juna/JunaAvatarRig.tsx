import { useEffect, useRef, type ReactNode } from 'react';

interface JunaAvatarRigProps {
  screenContent: ReactNode;
  onPhoneClick?: () => void;
  badgePosition?: 'laptop' | 'upper-right';
  className?: string;
  sizeClassName?: string;
}

/**
 * 60fps Spring-Physics 3D Cursor-Following Avatar Stage:
 * - Avatar smoothly turns (rotateY ±16deg, rotateX ±11deg, playful head lean rotateZ ±2.4deg)
 *   and shifts in space (translate3d ±22px / ±10px) toward the cursor via RAF lerp.
 * - Dynamic 3D shadow shifts opposite the pointer for physical depth.
 * - Floating screen card moves in a closer foreground Z-plane (true multi-layer parallax).
 */
export function JunaAvatarRig({
  screenContent,
  onPhoneClick,
  badgePosition = 'laptop',
  className = '',
  sizeClassName = 'w-[min(86vw,640px)]',
}: JunaAvatarRigProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const avatarImgRef = useRef<HTMLImageElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const target = { x: 0, y: 0 };
    const curr = { x: 0, y: 0 };
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      const stage = stageRef.current;
      if (stage) {
        const rect = stage.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height * 0.52;
        // Measure pointer relative to the avatar itself (clamped -1..1) for natural gaze tracking
        const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / Math.max(260, window.innerWidth * 0.48)));
        const ny = Math.max(-1, Math.min(1, (e.clientY - cy) / Math.max(220, window.innerHeight * 0.48)));
        target.x = nx;
        target.y = ny;
      } else {
        target.x = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
        target.y = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      }
    };

    const onLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      curr.x += (target.x - curr.x) * 0.1;
      curr.y += (target.y - curr.y) * 0.1;

      const stage = stageRef.current;
      if (stage) {
        const ry = curr.x * 16;
        const rx = -curr.y * 11;
        const rz = curr.x * 2.4;
        const tx = curr.x * 22;
        const ty = curr.y * 10 + 14; // +14px bottom buffer so bottom edge never lifts off screen
        stage.style.transform = `perspective(1050px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
      }

      const img = avatarImgRef.current;
      if (img) {
        const sx = (-curr.x * 18).toFixed(1);
        const sy = (26 - curr.y * 10).toFixed(1);
        img.style.filter = `drop-shadow(${sx}px ${sy}px 42px rgba(38, 6, 23, 0.44))`;
      }

      const badge = badgeRef.current;
      if (badge) {
        const baseRot = badgePosition === 'upper-right' ? -1.5 : 0;
        const bx = (curr.x * 16).toFixed(2);
        const by = (curr.y * 10).toFixed(2);
        const bRot = (baseRot + curr.x * 1.8).toFixed(2);
        badge.style.transform = `translate3d(${bx}px, ${by}px, 44px) rotate(${bRot}deg)`;
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [badgePosition]);

  return (
    <div className={`relative flex items-end justify-center select-none overflow-visible ${className}`}>
      <div
        ref={stageRef}
        className={`relative aspect-square ${sizeClassName} will-change-transform`}
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Ultra-HD 1024x1024 lossless transparent Memoji aligned flush to bottom edge */}
        <img
          ref={avatarImgRef}
          src="/images/juna/avatar_nada_memoji_hd.png"
          alt="Avatar Memoji HD Nada Salsabilah dengan laptop"
          draggable={false}
          className="h-full w-full object-contain will-change-transform"
          style={{
            filter: 'drop-shadow(0px 26px 42px rgba(38, 6, 23, 0.44))',
          }}
        />

        {/* Independent Foreground Parallax Interactive Screen Card */}
        <div
          ref={badgeRef}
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
            left: badgePosition === 'upper-right' ? '66%' : '60%',
            top: badgePosition === 'upper-right' ? '42%' : '67.5%',
            width: '30%',
            minHeight: '14%',
            transform: badgePosition === 'upper-right' ? 'rotate(-1.5deg)' : 'rotate(0deg)',
            borderRadius: '18px',
            background: 'var(--phone-screen)',
            color: 'var(--ink)',
            border: '5px solid #2b2d30',
            boxShadow:
              '0 0 0 1.5px rgba(255, 240, 248, 0.32), 0 18px 36px rgba(24, 4, 15, 0.42)',
            zIndex: 30,
          }}
          className={`flex flex-col items-center justify-center overflow-hidden px-3 py-2 text-center will-change-transform transition-[filter] duration-300 ${
            onPhoneClick ? 'cursor-pointer hover:brightness-110' : ''
          }`}
        >
          {screenContent}
        </div>
      </div>
    </div>
  );
}
