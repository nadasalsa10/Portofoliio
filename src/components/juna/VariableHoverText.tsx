import { useEffect, useRef } from 'react';

interface VariableHoverTextProps {
  text: string;
  className?: string;
  baseWeight?: number;
  maxWeight?: number;
  radius?: number;
  maxScaleX?: number;
}

/**
 * Exact Juna Kortüm Variable-Font Proximity Hover Interaction:
 * Moving the pointer near any letter smoothly swells its Geist Mono variable weight
 * (300 -> 720) and gently widens its horizontal scale (1.0 -> 1.06) with Gaussian
 * neighbor falloff and silky RAF inertia — matching Juna's interactive "Hello, I'm ..." effect.
 */
export function VariableHoverText({
  text,
  className = '',
  baseWeight = 300,
  maxWeight = 720,
  radius = 230,
  maxScaleX = 1.065,
}: VariableHoverTextProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const charRefs = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const chars = charRefs.current.filter((el): el is HTMLSpanElement => el !== null);
    if (chars.length === 0) return;

    const current = new Float32Array(chars.length); // 0..1 intensity
    const target = new Float32Array(chars.length);
    let pointer = { x: -9999, y: -9999, active: false };
    let rafId = 0;
    let running = false;

    const step = () => {
      let needsMore = false;

      for (let i = 0; i < chars.length; i++) {
        const el = chars[i];
        if (pointer.active) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dist = Math.hypot(pointer.x - cx, pointer.y - cy);
          if (dist < radius) {
            // Smooth cosine bell falloff across neighboring letters
            const norm = dist / radius;
            target[i] = 0.5 * (1 + Math.cos(Math.PI * norm));
          } else {
            target[i] = 0;
          }
        } else {
          target[i] = 0;
        }

        const diff = target[i] - current[i];
        if (Math.abs(diff) > 0.002) {
          current[i] += diff * 0.18;
          needsMore = true;
        } else {
          current[i] = target[i];
        }

        const t = current[i];
        const w = Math.round(baseWeight + (maxWeight - baseWeight) * t);
        const sx = 1 + (maxScaleX - 1) * t;
        const pad = t * 0.025;

        el.style.fontVariationSettings = `"wght" ${w}`;
        el.style.fontWeight = `${w}`;
        el.style.transform = t > 0.003 ? `scaleX(${sx.toFixed(4)})` : '';
        el.style.paddingLeft = t > 0.003 ? `${pad.toFixed(4)}em` : '';
        el.style.paddingRight = t > 0.003 ? `${pad.toFixed(4)}em` : '';
      }

      if (needsMore || pointer.active) {
        rafId = requestAnimationFrame(step);
      } else {
        running = false;
      }
    };

    const ensureRunning = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(step);
      }
    };

    const onMove = (e: PointerEvent) => {
      const box = root.getBoundingClientRect();
      const near =
        e.clientX >= box.left - radius &&
        e.clientX <= box.right + radius &&
        e.clientY >= box.top - radius &&
        e.clientY <= box.bottom + radius;

      if (near) {
        pointer = { x: e.clientX, y: e.clientY, active: true };
        ensureRunning();
      } else if (pointer.active) {
        pointer.active = false;
        ensureRunning();
      }
    };

    const onLeave = () => {
      if (pointer.active) {
        pointer.active = false;
        ensureRunning();
      }
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [text, baseWeight, maxWeight, radius, maxScaleX]);

  const lines = text.split('\n');
  let charIdx = 0;

  return (
    <span ref={rootRef} className={className} aria-label={text.replace(/\n/g, ' ')}>
      {lines.map((line, lIdx) => (
        <span key={lIdx} className={lines.length > 1 ? 'block' : 'inline'}>
          {Array.from(line).map((ch, idx) => {
            const refIndex = charIdx++;
            return (
              <span
                key={`${lIdx}-${idx}`}
                ref={(el) => {
                  charRefs.current[refIndex] = el;
                }}
                aria-hidden="true"
                className="inline-block will-change-transform"
                style={{
                  fontVariationSettings: `"wght" ${baseWeight}`,
                  fontWeight: baseWeight,
                }}
              >
                {ch === ' ' ? '\u00A0' : ch}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
