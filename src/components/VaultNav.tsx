import { Key } from '@phosphor-icons/react';
import { STUDENT_PROFILE } from '../data/vault';
import { Magnetic } from './MotionPrimitives';
import { VaultSigil } from './VaultSigil';

interface VaultNavProps {
  onReturnToCodex: () => void;
}

export function VaultNav({ onReturnToCodex }: VaultNavProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--hair)] bg-soot/82 backdrop-blur-md">
      <div className="vault-wrap flex h-[68px] items-center justify-between gap-4">
        {/* Left: Official Student Identity Brand */}
        <a
          href="#hero"
          className="group flex items-center gap-3 text-[var(--vellum)] transition-colors hover:text-[var(--gold-2)]"
        >
          <VaultSigil className="h-6 w-6 text-[var(--gold)] transition-transform duration-300 group-hover:scale-105" />
          <div className="flex items-baseline gap-2.5">
            <span className="font-display text-sm tracking-[0.3em]">{STUDENT_PROFILE.name}</span>
            <span className="hidden font-mono text-[9px] font-light uppercase tracking-[0.24em] text-[var(--mute)] sm:inline">
              SI · {STUDENT_PROFILE.universityShort}
            </span>
          </div>
        </a>

        {/* Center: Official Student Portfolio Sections */}
        <nav aria-label="Navigasi portofolio" className="hidden items-center gap-7 lg:flex">
          {[
            { href: '#perjalanan', label: 'Perjalanan' },
            { href: '#profil', label: 'Profil' },
            { href: '#keahlian', label: 'Keahlian' },
            { href: '#proyek', label: 'Proyek' },
            { href: '#pengalaman', label: 'Akademik' },
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[10.5px] font-light uppercase tracking-[0.24em] text-[var(--vellum-2)] transition-colors hover:text-[var(--gold-2)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Return to 3D Book + Contact CTA */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onReturnToCodex}
            className="hidden min-h-[38px] items-center gap-2 border border-[var(--hair)] bg-crypt/80 px-3.5 font-mono text-[10px] font-light uppercase tracking-[0.2em] text-[var(--vellum-2)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold-2)] sm:inline-flex"
          >
            <Key size={13} weight="regular" className="text-[var(--gold)]" aria-hidden="true" />
            <span>Buku 3D</span>
          </button>

          <Magnetic strength={0.2}>
            <a
              href="#kontak"
              className="btn-vault-gold min-h-[38px] px-5 text-[10px]"
            >
              Hubungi Saya
            </a>
          </Magnetic>
        </div>
      </div>
    </header>
  );
}
