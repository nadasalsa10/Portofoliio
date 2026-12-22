import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react';

interface RevealWordsProps {
  text: string;
  italicWord?: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

/** Word-by-word overflow curtain heading reveal inspired by Corvane Vault */
export function RevealWords({
  text,
  italicWord,
  className = '',
  as: Tag = 'h2',
}: RevealWordsProps) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.18 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(' ');

  return (
    <Tag ref={ref} className={className}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden align-bottom pb-[0.06em]"
        >
          <span
            className="inline-block transition-transform duration-700 ease-out"
            style={{
              transform: shown ? 'translateY(0%)' : 'translateY(112%)',
              transitionDelay: `${idx * 55}ms`,
            }}
          >
            {word}
            {idx < words.length - 1 || italicWord ? '\u00A0' : ''}
          </span>
        </span>
      ))}
      {italicWord && (
        <span className="inline-block overflow-hidden align-bottom pb-[0.08em] pr-[0.06em]">
          <span
            className="vault-italic-gold inline-block transition-transform duration-700 ease-out"
            style={{
              transform: shown ? 'translateY(0%)' : 'translateY(112%)',
              transitionDelay: `${words.length * 55}ms`,
            }}
          >
            {italicWord}
          </span>
        </span>
      )}
    </Tag>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

/** Staggered scroll-triggered entrance block */
export function RevealBlock({
  children,
  delayMs = 0,
  className = '',
}: RevealBlockProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className}`}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? 'translateY(0px)' : 'translateY(22px)',
        transitionDelay: `${delayMs}ms`,
      }}
    >
      {children}
    </div>
  );
}

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/** Magnetic CTA wrapper that subtly pulls toward the cursor on hover */
export function Magnetic({
  children,
  strength = 0.24,
  className = '',
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: dx, y: dy });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      className={`inline-block transition-transform duration-300 ease-out ${className}`}
      style={{
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
      }}
    >
      {children}
    </div>
  );
}

interface CandleCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

/** Pointer-tracking candlelit relighting surface inspired by Corvane Vault */
export function CandleCard({
  children,
  className = '',
  glowColor = 'rgba(230, 200, 135, 0.16)',
}: CandleCardProps) {
  const [spot, setSpot] = useState({ x: 50, y: 35, active: false });

  const onMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setSpot({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={() => setSpot((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          opacity: spot.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, ${glowColor}, transparent 72%)`,
        }}
      />
      {children}
    </div>
  );
}
