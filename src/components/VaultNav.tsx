import { FileText, Key } from '@phosphor-icons/react';
import { STUDENT_PROFILE } from '../data/vault';
import { Magnetic } from './MotionPrimitives';
import { VaultSigil } from './VaultSigil';

interface VaultNavProps {
  onReturnToCodex: () => void;
  onOpenCv: () => void;
}

export function VaultNav({ onReturnToCodex, onOpenCv }: VaultNavProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--hair)] bg-soot/82 backdrop-blur-md">
      <div className="vault-wrap flex h-[68px] items-center justify-between gap-4">
        {/* Left: Official Student Brand */}
        <a
          href="#beranda"
          className="group flex items-center gap-3 text-[var(--vellum)] transition-colors hover:text-[var(--gold-2)]"
        >
          <VaultSigil className="h-6 w-6 text-[var(--gold)] transition-transform duration-300 group-hover:scale-105" />
          <div className="flex items-baseline gap-2.5">
            <span className="font-display text-sm tracking-[0.26em]">NADA SALSABILAH</span>
            <span className="hidden font-mono text-[9px] font-light uppercase tracking-[0.22em] text-[var(--mute)] xl:inline">
              SI · {STUDENT_PROFILE.universityShort}
            </span>
          </div>
        </a>

        {/* Center: Clean Site-2 Navigation Flow */}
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
              className="font-mono text-[10.5px] font-light uppercase tracking-[0.24em] text-[var(--vellum-2)] transition-colors hover:text-[var(--gold-2)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Buku 3D + View CV + Hubungi */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onReturnToCodex}
            className="hidden min-h-[38px] items-center gap-2 border border-[var(--hair)] bg-crypt/80 px-3 font-mono text-[10px] font-light uppercase tracking-[0.18em] text-[var(--vellum-2)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold-2)] md:inline-flex"
          >
            <Key size={13} weight="regular" className="text-[var(--gold)]" aria-hidden="true" />
            <span>Buku 3D</span>
          </button>

          <button
            type="button"
            onClick={onOpenCv}
            className="hidden min-h-[38px] items-center gap-1.5 border border-gold/45 bg-crypt/80 px-3.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--gold-2)] transition-colors hover:border-[var(--gold-2)] sm:inline-flex"
          >
            <FileText size={13} aria-hidden="true" />
            <span>CV</span>
          </button>

          <Magnetic strength={0.2}>
            <a href="#kontak" className="btn-vault-gold min-h-[38px] px-4 text-[10px]">
              Hubungi
            </a>
          </Magnetic>
        </div>
      </div>
    </header>
  );
}
