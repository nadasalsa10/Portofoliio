import { useEffect, useState } from 'react';
import { NADA_INFO } from '../../data/junaPortfolio';

interface JunaNavProps {
  tone: 'pink' | 'light';
  onToggleTone: () => void;
  view: 'home' | 'write';
  onOpenWrite: () => void;
  onBackHome: (hash?: string) => void;
}

/**
 * Exact 64px Juna Top Bar (.bar):
 * - height: 64px; padding: 0 32px; font-size: 15px; font-weight: 500; border: none; background: transparent
 * - Visible cleanly over Hero & #work and in #write; fades away gracefully in lower sections & Footer
 *   (matching Juna's original `.bar` inside `.stage` and `#write`, zero horizontal border line).
 */
export function JunaNav({
  tone,
  onToggleTone,
  view,
  onOpenWrite,
  onBackHome,
}: JunaNavProps) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (view === 'write') {
        setHidden(false);
        return;
      }
      const moreEl = document.getElementById('more');
      if (moreEl) {
        const rect = moreEl.getBoundingClientRect();
        // Hide cleanly once user leaves the Hero/Work sticky portal, matching Juna's .stage .bar
        setHidden(rect.top < 72);
      } else {
        setHidden(false);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [view]);

  const handleNavAnchor = (hash: string) => {
    if (view === 'write') {
      onBackHome(hash);
      return;
    }
    const target = document.querySelector(hash);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 h-16 px-5 transition-opacity duration-300 sm:px-8 ${
        hidden ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex h-full w-full items-center justify-between text-[15px] font-medium">
        {/* Left Brand */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            if (view === 'write') {
              onBackHome('#top');
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="tracking-[-0.01em] text-[var(--ink)] transition-opacity hover:opacity-80"
        >
          {NADA_INFO.brand}
        </a>

        {/* Right Links (gap: 28px) + Tone Switcher (.tone) */}
        <div className="flex items-center gap-4 sm:gap-7">
          <nav aria-label="Primary navigation" className="hidden items-center gap-[28px] md:flex">
            {[
              { href: '#work', label: 'Work' },
              { href: '#services', label: 'Services' },
              { href: '#about', label: 'About' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavAnchor(item.href);
                }}
                className="text-[15px] font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenWrite}
              className={`text-[15px] font-medium transition-colors ${
                view === 'write'
                  ? 'text-[var(--ink)]'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              Contact
            </button>
          </nav>

          <button
            type="button"
            onClick={onOpenWrite}
            className="text-[15px] font-medium text-[var(--ink)] md:hidden"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={onToggleTone}
            aria-label={tone === 'pink' ? 'Switch to light pink theme' : 'Switch to deep pink gradient theme'}
            className="jk-tone-btn"
          >
            {tone === 'pink' ? 'Light' : 'Pink'}
          </button>
        </div>
      </div>
    </header>
  );
}
