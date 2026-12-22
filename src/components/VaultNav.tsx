import { FileText, Key, Moon, Sun } from '@phosphor-icons/react';
import { STUDENT_PROFILE } from '../data/vault';
import { Magnetic } from './MotionPrimitives';
import { VaultSigil } from './VaultSigil';

interface VaultNavProps {
  onReturnToCodex: () => void;
  onOpenCv: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export function VaultNav({
  onReturnToCodex,
  onOpenCv,
  theme,
  onToggleTheme,
}: VaultNavProps) {
  const isDark = theme === 'dark';

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/10 bg-canvas/85 backdrop-blur-md transition-colors duration-300">
      <div className="studio-wrap flex h-[70px] items-center justify-between gap-4">
        {/* Left: Clean Editorial Brand */}
        <a
          href="#beranda"
          className="group flex items-center gap-2.5 text-ink transition-colors hover:text-rosebrand"
        >
          <VaultSigil className="h-7 w-7 text-rosebrand transition-transform duration-300 group-hover:scale-105" />
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg font-medium tracking-[-0.01em]">
              {STUDENT_PROFILE.name}
            </span>
            <span className="hidden text-xs font-medium text-ink-subtle xl:inline">
              · SI {STUDENT_PROFILE.universityShort}
            </span>
          </div>
        </a>

        {/* Center: Clean 2-Font Navigation */}
        <nav aria-label="Navigasi portofolio" className="hidden items-center gap-7 lg:flex">
          {[
            { href: '#beranda', label: 'Beranda' },
            { href: '#tentang', label: 'Tentang' },
            { href: '#pengalaman', label: 'Pengalaman' },
            { href: '#portofolio', label: 'Portofolio' },
            { href: '#kontak', label: 'Kontak' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium text-ink-muted transition-colors hover:text-rosebrand"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Theme Toggle + Buku 3D + CV + Hubungi */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Gelap'}
            title={isDark ? 'Mode Terang' : 'Mode Gelap'}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-line/15 bg-surface text-ink transition-colors hover:border-rosebrand hover:text-rosebrand"
          >
            {isDark ? (
              <Sun size={17} weight="duotone" className="text-champagne" aria-hidden="true" />
            ) : (
              <Moon size={17} weight="duotone" className="text-rosebrand" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onReturnToCodex}
            className="hidden h-10 items-center gap-1.5 rounded-full border border-line/15 bg-surface px-3.5 text-xs font-medium text-ink-muted transition-colors hover:border-rosebrand hover:text-rosebrand md:inline-flex"
          >
            <Key size={14} weight="duotone" className="text-rosebrand" aria-hidden="true" />
            <span>Buku 3D</span>
          </button>

          <button
            type="button"
            onClick={onOpenCv}
            className="hidden h-10 items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-rosebrand-soft/60 px-3.5 text-xs font-semibold text-rosebrand transition-colors hover:border-rosebrand sm:inline-flex"
          >
            <FileText size={14} aria-hidden="true" />
            <span>CV</span>
          </button>

          <Magnetic strength={0.18}>
            <a href="#kontak" className="btn-studio-primary min-h-[40px] px-5 text-xs">
              Hubungi
            </a>
          </Magnetic>
        </div>
      </div>
    </header>
  );
}
