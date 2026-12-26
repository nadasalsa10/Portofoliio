import { useEffect, useId, useRef, type ReactNode } from 'react';

interface JunaAvatarRigProps {
  screenContent: ReactNode;
  onPhoneClick?: () => void;
  badgePosition?: 'laptop' | 'upper-right';
  className?: string;
  sizeClassName?: string;
}

/**
 * True Multi-Layer 3D Animated Memoji Rig (Zero AI Slop):
 * - Layer 1 & 2 (Head & Rigged Eyes, z=0):
 *     - Pixel-exact olive-hazel 3D irises + pupils + studio catchlights tracking the cursor at 60fps
 *       tucked cleanly behind her REAL eyelashes & rimless glasses.
 *     - Natural periodic blinking (+ double-blink) with skin-matched upper eyelids.
 *     - Living idle breathing + smooth 3D head turn & subtle glasses lens sheen.
 * - Layer 3 (Foreground Silver MacBook, z=+34px):
 *     - Independent closer-to-camera parallax plane with moving brushed-aluminum metallic glint,
 *       giving true 3D depth separation between her face behind the laptop and the laptop in front.
 * - Layer 4 (Closest Screen Card, z=+62px):
 *     - Interactive dark-metallic phone card gliding in foreground 3D space.
 */
export function JunaAvatarRig({
  screenContent,
  onPhoneClick,
  badgePosition = 'laptop',
  className = '',
  sizeClassName = 'w-[min(86vw,640px)]',
}: JunaAvatarRigProps) {
  const uid = useId().replace(/:/g, '');
  const rootRef = useRef<HTMLDivElement>(null);
  const headGroupRef = useRef<HTMLDivElement>(null);
  const laptopGroupRef = useRef<HTMLDivElement>(null);
  const laptopSheenRef = useRef<SVGGElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  const leftIrisRef = useRef<SVGGElement>(null);
  const rightIrisRef = useRef<SVGGElement>(null);
  const leftCatchRef = useRef<SVGGElement>(null);
  const rightCatchRef = useRef<SVGGElement>(null);
  const leftLidRef = useRef<SVGGElement>(null);
  const rightLidRef = useRef<SVGGElement>(null);
  const glassSheenRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const pointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5, active: false };
    const headTarget = { x: 0, y: 0 };
    const headCurr = { x: 0, y: 0 };
    const eyeLeftCurr = { x: 0, y: 0 };
    const eyeRightCurr = { x: 0, y: 0 };

    // Natural blink timeline state
    let nextBlinkAt = performance.now() + 2400 + Math.random() * 2000;
    let blinkStart = 0;
    const blinkDuration = 180;
    let pendingDoubleBlink = false;

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;

      const root = rootRef.current;
      if (root) {
        const rect = root.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height * 0.58;
        headTarget.x = Math.max(-1, Math.min(1, (e.clientX - cx) / Math.max(240, window.innerWidth * 0.44)));
        headTarget.y = Math.max(-1, Math.min(1, (e.clientY - cy) / Math.max(200, window.innerHeight * 0.44)));
      }
    };

    const onLeave = () => {
      pointer.active = false;
      headTarget.x = 0;
      headTarget.y = 0;
    };

    const computeEyeOffset = (
      rect: DOMRect,
      eyeNormX: number,
      eyeNormY: number,
      idleX: number,
      idleY: number
    ) => {
      if (!pointer.active) return { x: idleX, y: idleY };
      const ex = rect.left + rect.width * eyeNormX;
      const ey = rect.top + rect.height * eyeNormY;
      const dx = pointer.x - ex;
      const dy = pointer.y - ey;
      const dist = Math.hypot(dx, dy);
      const reach = Math.max(120, Math.min(window.innerWidth, window.innerHeight) * 0.36);
      const mag = Math.min(1, dist / reach);
      const angle = Math.atan2(dy, dx);
      // Expressive anatomical socket clamp in 1024-space
      return {
        x: Math.cos(angle) * mag * 17.5,
        y: Math.sin(angle) * mag * 11.5,
      };
    };

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      const t = (now - startTime) * 0.001;

      // Living idle breathing & micro-gaze warmth
      const breathHead = Math.sin(t * 1.45) * 3.6;
      const breathLaptop = Math.sin(t * 1.45 - 0.35) * 1.4;
      const idleGazeX = Math.sin(t * 0.55) * 2.0;
      const idleGazeY = Math.cos(t * 0.42) * 1.2;

      headCurr.x += (headTarget.x - headCurr.x) * 0.1;
      headCurr.y += (headTarget.y - headCurr.y) * 0.1;

      const root = rootRef.current;
      if (root) {
        const rect = root.getBoundingClientRect();

        // 1. HEAD LAYER (z=10, independent flat perspective so it NEVER slices through the laptop!)
        const headGroup = headGroupRef.current;
        if (headGroup) {
          const ry = headCurr.x * 13.5;
          const rx = -headCurr.y * 9.5;
          const rz = headCurr.x * 2.2;
          const tx = headCurr.x * 10;
          const ty = headCurr.y * 7 + 14 + breathHead;
          headGroup.style.transform = `perspective(1100px) translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg)`;
        }

        // 2. FOREGROUND MACBOOK LAYER (z=20, independent closer parallax plane — always cleanly in front of head!)
        const laptopGroup = laptopGroupRef.current;
        if (laptopGroup) {
          const lry = headCurr.x * 8.5;
          const lrx = -headCurr.y * 5.2;
          const ltx = headCurr.x * 18;
          const lty = headCurr.y * 5 + 16 + breathLaptop;
          laptopGroup.style.transform = `perspective(1100px) translate3d(${ltx.toFixed(2)}px, ${lty.toFixed(2)}px, 0px) rotateX(${lrx.toFixed(2)}deg) rotateY(${lry.toFixed(2)}deg)`;
        }

        if (laptopSheenRef.current) {
          laptopSheenRef.current.setAttribute(
            'transform',
            `translate(${(headCurr.x * 110).toFixed(1)} 0)`
          );
        }

        // 3. TRUE VECTOR EYE TRACKING (Left eye: 419/1024, Right eye: 607/1024, y: 634/1024)
        const leftTarget = computeEyeOffset(rect, 419 / 1024, 634 / 1024, idleGazeX, idleGazeY);
        const rightTarget = computeEyeOffset(rect, 607 / 1024, 634 / 1024, idleGazeX, idleGazeY);

        eyeLeftCurr.x += (leftTarget.x - eyeLeftCurr.x) * 0.24;
        eyeLeftCurr.y += (leftTarget.y - eyeLeftCurr.y) * 0.24;
        eyeRightCurr.x += (rightTarget.x - eyeRightCurr.x) * 0.24;
        eyeRightCurr.y += (rightTarget.y - eyeRightCurr.y) * 0.24;

        if (leftIrisRef.current) {
          leftIrisRef.current.setAttribute(
            'transform',
            `translate(${eyeLeftCurr.x.toFixed(2)} ${eyeLeftCurr.y.toFixed(2)})`
          );
        }
        if (rightIrisRef.current) {
          rightIrisRef.current.setAttribute(
            'transform',
            `translate(${eyeRightCurr.x.toFixed(2)} ${eyeRightCurr.y.toFixed(2)})`
          );
        }

        // Studio catchlights gently resist eye movement to look genuinely spherical & wet-glossy
        if (leftCatchRef.current) {
          leftCatchRef.current.setAttribute(
            'transform',
            `translate(${(-eyeLeftCurr.x * 0.22).toFixed(2)} ${(-eyeLeftCurr.y * 0.22).toFixed(2)})`
          );
        }
        if (rightCatchRef.current) {
          rightCatchRef.current.setAttribute(
            'transform',
            `translate(${(-eyeRightCurr.x * 0.22).toFixed(2)} ${(-eyeRightCurr.y * 0.22).toFixed(2)})`
          );
        }

        // 4. NATURAL PERIODIC EYELID BLINKING
        let blinkAmount = 0;
        if (blinkStart === 0 && now >= nextBlinkAt) {
          blinkStart = now;
          pendingDoubleBlink = Math.random() < 0.24;
        }
        if (blinkStart > 0) {
          const elapsed = now - blinkStart;
          if (elapsed >= blinkDuration) {
            blinkStart = 0;
            if (pendingDoubleBlink) {
              pendingDoubleBlink = false;
              nextBlinkAt = now + 145;
            } else {
              nextBlinkAt = now + 2900 + Math.random() * 2700;
            }
          } else {
            const p = elapsed / blinkDuration;
            blinkAmount =
              p < 0.42
                ? Math.sin((p / 0.42) * (Math.PI / 2))
                : Math.cos(((p - 0.42) / 0.58) * (Math.PI / 2));
          }
        }

        const lidDrop = blinkAmount * 78;
        if (leftLidRef.current) {
          leftLidRef.current.setAttribute('transform', `translate(0 ${(-78 + lidDrop).toFixed(2)})`);
        }
        if (rightLidRef.current) {
          rightLidRef.current.setAttribute('transform', `translate(0 ${(-78 + lidDrop).toFixed(2)})`);
        }

        // 5. GLASSES LENS SPECULAR SHEEN
        if (glassSheenRef.current) {
          glassSheenRef.current.setAttribute(
            'transform',
            `translate(${(headCurr.x * 32).toFixed(2)} ${(headCurr.y * 10).toFixed(2)})`
          );
        }
      }

      // 6. CLOSEST FOREGROUND INTERACTIVE SCREEN CARD (z=35, always cleanly in front of laptop!)
      const badge = badgeRef.current;
      if (badge) {
        const baseRot = badgePosition === 'upper-right' ? -1.5 : 0;
        const bx = (headCurr.x * 25).toFixed(2);
        const by = (headCurr.y * 9 + 14 + breathLaptop).toFixed(2);
        const bRot = (baseRot + headCurr.x * 1.8).toFixed(2);
        badge.style.transform = `perspective(1100px) translate3d(${bx}px, ${by}px, 0px) rotateY(${(headCurr.x * 9).toFixed(2)}deg) rotateX(${(-headCurr.y * 6).toFixed(2)}deg) rotate(${bRot}deg)`;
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
        ref={rootRef}
        className={`relative aspect-square ${sizeClassName}`}
      >
        {/* ================= DEPTH PLANE 1 (HEAD, HIJAB, SHOULDERS & RIGGED EYES) ================= */}
        <div
          ref={headGroupRef}
          className="absolute inset-0 will-change-transform"
          style={{
            transform: 'perspective(1100px) translate3d(0px, 14px, 0px)',
            zIndex: 10,
          }}
        >
          {/* Rigged 3D Eyeballs, Cursor-Tracking Irises & Natural Blinking Eyelids */}
          <svg
            viewBox="0 0 1024 1024"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
            style={{ zIndex: 1 }}
          >
            <defs>
              <clipPath id={`${uid}-left-eye`}>
                <path d="M 362 634 C 388 592 450 594 472 646 C 446 675 388 674 362 634 Z" />
              </clipPath>
              <clipPath id={`${uid}-right-eye`}>
                <path d="M 554 646 C 576 594 638 592 665 634 C 637 674 579 675 554 646 Z" />
              </clipPath>

              <radialGradient id={`${uid}-sclera-l`} cx="46%" cy="54%" r="58%">
                <stop offset="0%" stopColor="#fbfaf8" />
                <stop offset="68%" stopColor="#eae7e2" />
                <stop offset="100%" stopColor="#c7c1b9" />
              </radialGradient>
              <radialGradient id={`${uid}-sclera-r`} cx="54%" cy="54%" r="58%">
                <stop offset="0%" stopColor="#fbfaf8" />
                <stop offset="68%" stopColor="#eae7e2" />
                <stop offset="100%" stopColor="#c7c1b9" />
              </radialGradient>

              <radialGradient id={`${uid}-iris`} cx="50%" cy="60%" r="54%">
                <stop offset="0%" stopColor="#201d18" />
                <stop offset="48%" stopColor="#4f4a3c" />
                <stop offset="76%" stopColor="#7f7b6a" />
                <stop offset="88%" stopColor="#585242" />
                <stop offset="100%" stopColor="#26211a" />
              </radialGradient>

              <radialGradient id={`${uid}-iris-glow`} cx="50%" cy="80%" r="48%">
                <stop offset="0%" stopColor="#b9b5a2" stopOpacity="0.65" />
                <stop offset="100%" stopColor="#7f7b6a" stopOpacity="0" />
              </radialGradient>

              <linearGradient id={`${uid}-lash-shadow`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1b1410" stopOpacity="0.42" />
                <stop offset="32%" stopColor="#1b1410" stopOpacity="0.14" />
                <stop offset="100%" stopColor="#1b1410" stopOpacity="0" />
              </linearGradient>

              <linearGradient id={`${uid}-lid`} x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f0ccb7" />
                <stop offset="75%" stopColor="#e5b9a0" />
                <stop offset="100%" stopColor="#c7957c" />
              </linearGradient>
            </defs>

            {/* LEFT EYE */}
            <g clipPath={`url(#${uid}-left-eye)`}>
              <rect x="358" y="592" width="118" height="86" fill={`url(#${uid}-sclera-l)`} />
              <g ref={leftIrisRef}>
                <circle cx="419" cy="634" r="32.5" fill={`url(#${uid}-iris)`} />
                <circle cx="419" cy="637" r="27" fill={`url(#${uid}-iris-glow)`} />
                <circle cx="419" cy="634" r="17.5" fill="#171411" />
                <g ref={leftCatchRef}>
                  <circle cx="407" cy="620" r="8.2" fill="#ffffff" opacity="0.96" />
                  <circle cx="431" cy="647" r="2.6" fill="#ffffff" opacity="0.55" />
                </g>
              </g>
              <rect x="358" y="594" width="118" height="34" fill={`url(#${uid}-lash-shadow)`} />
              <g ref={leftLidRef} transform="translate(0 -78)">
                <rect x="358" y="592" width="118" height="82" fill={`url(#${uid}-lid)`} />
                <path d="M 360 673 Q 418 682 474 673" stroke="#221b17" strokeWidth="5.5" fill="none" strokeLinecap="round" />
              </g>
            </g>

            {/* RIGHT EYE */}
            <g clipPath={`url(#${uid}-right-eye)`}>
              <rect x="550" y="592" width="118" height="86" fill={`url(#${uid}-sclera-r)`} />
              <g ref={rightIrisRef}>
                <circle cx="607" cy="634" r="32.5" fill={`url(#${uid}-iris)`} />
                <circle cx="607" cy="637" r="27" fill={`url(#${uid}-iris-glow)`} />
                <circle cx="607" cy="634" r="17.5" fill="#171411" />
                <g ref={rightCatchRef}>
                  <circle cx="595" cy="620" r="8.2" fill="#ffffff" opacity="0.96" />
                  <circle cx="619" cy="647" r="2.6" fill="#ffffff" opacity="0.55" />
                </g>
              </g>
              <rect x="550" y="594" width="118" height="34" fill={`url(#${uid}-lash-shadow)`} />
              <g ref={rightLidRef} transform="translate(0 -78)">
                <rect x="550" y="592" width="118" height="82" fill={`url(#${uid}-lid)`} />
                <path d="M 552 673 Q 608 682 666 673" stroke="#221b17" strokeWidth="5.5" fill="none" strokeLinecap="round" />
              </g>
            </g>
          </svg>

          {/* Foreground Face, Lashes, Rimless Glasses, Hijab & Shoulders */}
          <img
            src="/images/juna/avatar_layer_head.png"
            alt="Avatar Memoji 3D HD Nada Salsabilah"
            draggable={false}
            className="relative h-full w-full object-contain"
            style={{
              zIndex: 2,
              filter: 'drop-shadow(0px 24px 38px rgba(38, 6, 23, 0.42))',
            }}
          />

          {/* Moving Specular Reflection Across Rimless Glasses */}
          <svg
            viewBox="0 0 1024 1024"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
            style={{ zIndex: 3 }}
          >
            <defs>
              <clipPath id={`${uid}-lenses`}>
                <ellipse cx="408" cy="628" rx="80" ry="44" />
                <ellipse cx="616" cy="628" rx="80" ry="44" />
              </clipPath>
              <linearGradient id={`${uid}-sheen`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="46%" stopColor="#ffffff" stopOpacity="0.16" />
                <stop offset="54%" stopColor="#fff4fa" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g clipPath={`url(#${uid}-lenses)`}>
              <g ref={glassSheenRef}>
                <polygon points="330,570 390,570 350,690 290,690" fill={`url(#${uid}-sheen)`} />
                <polygon points="545,570 605,570 565,690 505,690" fill={`url(#${uid}-sheen)`} />
              </g>
            </g>
          </svg>
        </div>

        {/* ================= DEPTH PLANE 2 (INDEPENDENT FOREGROUND SILVER MACBOOK) ================= */}
        <div
          ref={laptopGroupRef}
          className="pointer-events-none absolute inset-0 will-change-transform"
          style={{
            transform: 'perspective(1100px) translate3d(0px, 16px, 0px)',
            zIndex: 20,
          }}
        >
          <img
            src="/images/juna/avatar_layer_laptop.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="h-full w-full object-contain"
            style={{
              filter: 'drop-shadow(0px -8px 22px rgba(24, 4, 15, 0.28))',
            }}
          />

          {/* Subtle Moving Brushed-Aluminum Glint Across MacBook Lid */}
          <svg
            viewBox="0 0 1024 1024"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <clipPath id={`${uid}-laptop-clip`}>
                <path d="M 267 705 L 758 705 Q 776 705 776 723 L 762 1024 L 263 1024 L 249 723 Q 249 705 267 705 Z" />
              </clipPath>
              <linearGradient id={`${uid}-alum-sheen`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="48%" stopColor="#ffffff" stopOpacity="0.16" />
                <stop offset="52%" stopColor="#fff7fa" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <g clipPath={`url(#${uid}-laptop-clip)`}>
              <g ref={laptopSheenRef}>
                <polygon points="390,700 570,700 470,1030 290,1030" fill={`url(#${uid}-alum-sheen)`} />
              </g>
            </g>
          </svg>
        </div>

        {/* ================= DEPTH PLANE 3 (CLOSEST INTERACTIVE SCREEN CARD) ================= */}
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
            transform: badgePosition === 'upper-right' ? 'perspective(1100px) translate3d(0px, 14px, 0px) rotate(-1.5deg)' : 'perspective(1100px) translate3d(0px, 14px, 0px)',
            borderRadius: '18px',
            background: 'var(--phone-screen)',
            color: 'var(--ink)',
            border: '5px solid #2b2d30',
            boxShadow:
              '0 0 0 1.5px rgba(255, 240, 248, 0.32), 0 18px 36px rgba(24, 4, 15, 0.42)',
            zIndex: 35,
          }}
          className={`flex flex-col items-center justify-center overflow-hidden px-3 py-2 text-center will-change-transform transition-[filter] duration-300 ${onPhoneClick ? 'cursor-pointer hover:brightness-110' : ''
            }`}
        >
          {screenContent}
        </div>
      </div>
    </div>
  );
}
