import { EnvelopeSimple, GithubLogo, Globe, LinkedinLogo, WhatsappLogo } from '@phosphor-icons/react';
import type { Lang, PortfolioCopy } from '../../data/junaI18n';
import { NADA_INFO } from '../../data/junaPortfolio';
import { JunaAvatarRig } from './JunaAvatarRig';
import { VariableHoverText } from './VariableHoverText';

interface JunaFooterProps {
  tone: 'pink' | 'light';
  onToggleTone: () => void;
  lang: Lang;
  onToggleLang: () => void;
  copy: PortfolioCopy['footer'];
  navCopy: PortfolioCopy['nav'];
  onOpenWrite: () => void;
}

export function JunaFooter({
  tone,
  onToggleTone,
  lang,
  onToggleLang,
  copy,
  navCopy,
  onOpenWrite,
}: JunaFooterProps) {
  return (
    <footer
      id="contact"
      className="relative z-20 flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pb-[18px] pt-[max(14vh,96px)] sm:px-8"
      style={{ background: 'var(--bg-gradient)' }}
    >
      {/* Top Row: Left .ask + Right .reach */}
      <div className="relative z-30 flex w-full flex-wrap items-start justify-between gap-8">
        <div className="max-w-[440px]">
          <h2 className="jk-mono mb-[30px] text-[clamp(32px,3.7vw,62px)] leading-[1.08] tracking-[-0.065em] text-[var(--ink)]">
            <VariableHoverText text={copy.ask} radius={190} maxWeight={700} maxScaleX={1.055} />
          </h2>
          <button type="button" onClick={onOpenWrite} className="jk-cta">
            <span>{copy.cta}</span>
          </button>
        </div>

        <div className="text-left text-[17px] leading-[1.75] sm:text-right">
          <a
            href={`mailto:${NADA_INFO.email}`}
            className="font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
          >
            {NADA_INFO.email}
          </a>

          <div className="mt-2 flex items-center gap-1 text-[var(--muted)] sm:justify-end">
            <a
              href={NADA_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp Nada Salsabilah"
              className="flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:text-[var(--ink)]"
            >
              <WhatsappLogo size={23} weight="regular" aria-hidden="true" />
            </a>
            <a
              href={NADA_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Nada Salsabilah"
              className="flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:text-[var(--ink)]"
            >
              <LinkedinLogo size={23} weight="regular" aria-hidden="true" />
            </a>
            <a
              href={NADA_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Nada Salsabilah"
              className="flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:text-[var(--ink)]"
            >
              <GithubLogo size={23} weight="regular" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${NADA_INFO.email}`}
              aria-label="Email Nada Salsabilah"
              className="flex h-11 w-11 items-center justify-center rounded-lg transition-colors hover:text-[var(--ink)]"
            >
              <EnvelopeSimple size={23} weight="regular" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-2 text-[15px] text-[var(--muted)]">{copy.availability}</p>
        </div>
      </div>

      {/* Center Returning HD Memoji Avatar Anchored Cleanly to Bottom Edge */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center">
        <div className="pointer-events-auto">
          <JunaAvatarRig
            onPhoneClick={onOpenWrite}
            badgePosition="upper-right"
            sizeClassName="w-[min(92vw,84vh)] max-w-[740px]"
            screenContent={
              <div className="flex flex-col items-center justify-center leading-tight">
                <span className="jk-mono text-[clamp(10px,1.2vw,16px)] text-[var(--ink)]">
                  {copy.phoneTitle}
                </span>
                <span className="mt-0.5 text-[clamp(5.5px,0.58vw,8.5px)] text-[var(--muted)]">
                  {copy.phoneSub}
                </span>
              </div>
            }
          />
        </div>
      </div>

      {/* Soft Bottom `.melt` Gradient Fade Behind Wordmark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-[38%]"
        style={{
          background:
            tone === 'pink'
              ? 'linear-gradient(transparent 0%, rgba(107, 27, 67, 0.58) 58%, rgba(86, 20, 53, 0.94) 100%)'
              : 'linear-gradient(transparent 0%, rgba(253, 230, 240, 0.62) 58%, rgba(250, 210, 228, 0.94) 100%)',
        }}
      />

      {/* Bottom Massive Edge-to-Edge Wordmark + Subfooter Bar (.base) */}
      <div className="relative z-20 mt-auto w-full pt-[44vh]">
        <p
          aria-hidden="true"
          className="jk-mono select-none whitespace-nowrap text-center text-[clamp(40px,10.4vw,164px)] leading-[1.02] tracking-[-0.07em] text-[var(--ink)]"
        >
          <VariableHoverText text={NADA_INFO.fullName} radius={290} maxWeight={760} maxScaleX={1.07} />
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-[15px] text-[var(--muted)]">
          <span>
            {NADA_INFO.location} · {NADA_INFO.university}
          </span>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'Ganti ke Bahasa Indonesia' : 'Switch to English'}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--glass-surface)] px-3.5 text-[13.5px] font-semibold tracking-[0.04em] text-[var(--ink)] backdrop-blur-md transition-all duration-200 hover:border-[var(--ink)]"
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
              {tone === 'pink' ? navCopy.light : navCopy.pink}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
