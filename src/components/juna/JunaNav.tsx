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
 * - Left: Nada Salsabilah
 * - Right: Work · Services · About · Contact + bordered Light/Pink toggle button
 * - Gently adds frosted backdrop while scrolling & fades out cleanly when Footer owns the screen
 */
export function JunaNav({
  tone,
  onToggleTone,
  view,
  onOpenWrite,
  onBackHome,
}: JunaNavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [inFooter, setInFooter] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const footer = document.getElementById('contact');
      if (footer && view === 'home') {
        const rect = footer.getBoundingClientRect();
        setInFooter(rect.top < 110);
      } else {
        setInFooter(false);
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
      className={`fixed inset-x-0 top-0 z-50 h-16 px-5 transition-all duration-300 sm:px-8 ${
        inFooter ? 'pointer-events-none -translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
      } ${scrolled && view === 'home' ? 'border-b border-[var(--line)] backdrop-blur-md' : ''}`}
      style={{
        background:
          scrolled && view === 'home'
            ? tone === 'pink'
              ? 'rgba(86, 20, 53, 0.72)'
              : 'rgba(255, 244, 248, 0.78)'
            : 'transparent',
      }}
    >
      <div className="mx-auto flex h-full w-full items-center justify-between">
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
          className="text-[15.5px] font-medium tracking-[-0.015em] text-[var(--ink)] transition-opacity hover:opacity-80"
        >
          {NADA_INFO.brand}
        </a>

        {/* Right Links + Tone Switcher */}
        <div className="flex items-center gap-4 sm:gap-7">
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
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
                className="text-[15px] font-normal text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenWrite}
              className={`text-[15px] transition-colors ${
                view === 'write'
                  ? 'font-medium text-[var(--ink)]'
                  : 'font-normal text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Compact mobile Contact button */}
          <button
            type="button"
            onClick={onOpenWrite}
            className="text-sm font-medium text-[var(--ink)] md:hidden"
          >
            Contact
          </button>

          {/* Exact Juna bordered Light / Pink Mode button */}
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
