import { useEffect, useState } from 'react';
import { Globe } from '@phosphor-icons/react';
import type { Lang, PortfolioCopy } from '../../data/junaI18n';
import { NADA_INFO } from '../../data/junaPortfolio';

interface JunaNavProps {
  tone: 'pink' | 'light';
  onToggleTone: () => void;
  lang: Lang;
  onToggleLang: () => void;
  copy: PortfolioCopy['nav'];
  view: 'home' | 'write';
  onOpenWrite: () => void;
  onBackHome: (hash?: string) => void;
}

/**
 * Exact 64px Juna Top Bar (.bar) with Globe EN/ID language pill + Light/Pink toggle
 */
export function JunaNav({
  tone,
  onToggleTone,
  lang,
  onToggleLang,
  copy,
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

        {/* Right Links + Globe EN/ID Pill + Tone Switcher */}
        <div className="flex items-center gap-3 sm:gap-5 lg:gap-7">
          <nav aria-label="Primary navigation" className="hidden items-center gap-[28px] md:flex">
            {[
              { href: '#about', label: copy.about },
              { href: '#work', label: copy.work },
              { href: '#services', label: copy.services },
              { href: '#tools', label: copy.tools },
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
              {copy.contact}
            </button>
          </nav>

          <button
            type="button"
            onClick={onOpenWrite}
            className="text-[14px] font-medium text-[var(--ink)] md:hidden"
          >
            {copy.contact}
          </button>

          {/* Rounded Pill Language Filter matching uploaded Globe + EN/ID button */}
          <button
            type="button"
            onClick={onToggleLang}
            aria-label={lang === 'en' ? 'Ganti ke Bahasa Indonesia' : 'Switch to English'}
            title={lang === 'en' ? 'Switch to Bahasa Indonesia (ID)' : 'Switch to English (EN)'}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--glass-surface)] px-3.5 text-[13.5px] font-semibold tracking-[0.04em] text-[var(--ink)] backdrop-blur-md transition-all duration-200 hover:border-[var(--ink)] hover:scale-[1.02]"
          >
            <Globe size={16} weight="regular" aria-hidden="true" />
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={onToggleTone}
            aria-label={tone === 'pink' ? 'Switch to light pink theme' : 'Switch to deep pink gradient theme'}
            className="jk-tone-btn"
          >
            {tone === 'pink' ? copy.light : copy.pink}
          </button>
        </div>
      </div>
    </header>
  );
}
