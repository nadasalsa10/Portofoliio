import { EnvelopeSimple, GithubLogo, LinkedinLogo, WhatsappLogo } from '@phosphor-icons/react';
import { NADA_INFO } from '../../data/junaPortfolio';
import { JunaAvatarRig } from './JunaAvatarRig';

interface JunaFooterProps {
  tone: 'pink' | 'light';
  onToggleTone: () => void;
  onOpenWrite: () => void;
}

/**
 * Exact Juna Bookend Footer (`footer#contact`, screenshot steps/121):
 * - Top-left: "Got a project in mind?" + CTA "Tell me about it"
 * - Top-right: email + minimal social icons + availability
 * - Center: Returning 3D Avatar holding phone reading "Write to me / I answer within two days"
 * - Bottom: Full-width massive Geist Mono wordmark "Nada Salsabilah" + location & tone toggle
 */
export function JunaFooter({ tone, onToggleTone, onOpenWrite }: JunaFooterProps) {
  return (
    <footer
      id="contact"
      className="relative z-20 flex min-h-[100svh] flex-col justify-between overflow-hidden border-t border-[var(--line)] px-5 pb-7 pt-20 sm:px-8 lg:pt-24"
      style={{ background: 'var(--bg-gradient)' }}
    >
      {/* Top Row: Left CTA + Right Email & Socials */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1440px] flex-wrap items-start justify-between gap-8">
        <div>
          <h2 className="jk-mono text-[clamp(34px,4.4vw,64px)] leading-[1.06] text-[var(--ink)]">
            Got a project
            <br />
            in mind?
          </h2>
          <button type="button" onClick={onOpenWrite} className="jk-cta mt-6">
            <span>Tell me about it</span>
          </button>
        </div>

        <div className="text-left sm:text-right">
          <a
            href={`mailto:${NADA_INFO.email}`}
            className="text-[15.5px] font-medium text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
          >
            {NADA_INFO.email}
          </a>

          <div className="mt-4 flex items-center gap-4 text-[var(--muted)] sm:justify-end">
            <a
              href={NADA_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp Nada Salsabilah"
              className="transition-colors hover:text-[var(--ink)]"
            >
              <WhatsappLogo size={20} weight="regular" aria-hidden="true" />
            </a>
            <a
              href={NADA_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Nada Salsabilah"
              className="transition-colors hover:text-[var(--ink)]"
            >
              <LinkedinLogo size={20} weight="regular" aria-hidden="true" />
            </a>
            <a
              href={NADA_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Nada Salsabilah"
              className="transition-colors hover:text-[var(--ink)]"
            >
              <GithubLogo size={20} weight="regular" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${NADA_INFO.email}`}
              aria-label="Email Nada Salsabilah"
              className="transition-colors hover:text-[var(--ink)]"
            >
              <EnvelopeSimple size={20} weight="regular" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-4 text-[14px] text-[var(--muted)]">
            UMDP Semester 5 · Open for internship
          </p>
        </div>
      </div>

      {/* Center Returning 3D Avatar Anchored Cleanly to Bottom Edge Behind Wordmark */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex justify-center">
        <div className="pointer-events-auto">
          <JunaAvatarRig
            onPhoneClick={onOpenWrite}
            badgePosition="upper-right"
            sizeClassName="w-[min(92vw,84vh)] max-w-[740px]"
            screenContent={
              <div className="flex flex-col items-center justify-center leading-tight">
                <span className="jk-mono text-[clamp(9px,1.15vw,15px)] text-[var(--ink)]">
                  Write to me
                </span>
                <span className="mt-0.5 text-[clamp(5.5px,0.58vw,8.5px)] text-[var(--muted)]">
                  I answer within two days
                </span>
              </div>
            }
          />
        </div>
      </div>

      {/* Bottom Massive Wordmark + Subfooter Bar */}
      <div className="relative z-20 mx-auto mt-auto w-full max-w-[1440px] pt-[46vh]">
        <p
          aria-hidden="true"
          className="jk-mono select-none text-center text-[clamp(44px,10.2vw,164px)] leading-[0.94] tracking-[-0.07em] text-[var(--ink)]"
        >
          {NADA_INFO.fullName}
        </p>

        <div className="mt-5 flex items-center justify-between gap-4 text-[13.5px] text-[var(--muted)]">
          <span>
            {NADA_INFO.location} · {NADA_INFO.university}
          </span>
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
    </footer>
  );
}
