import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  GithubLogo,
  GraduationCap,
  LinkedinLogo,
  User,
} from '@phosphor-icons/react';
import { STUDENT_PROFILE } from '../data/vault';
import { CandleCard, Magnetic, RevealBlock, RevealWords } from './MotionPrimitives';

interface StudentAboutSectionProps {
  onOpenCv: () => void;
}

/**
 * Site-2 Inspired Symmetric 3-Column About Section:
 * Left: Greeting, headline, View CV & social links
 * Center: Formal Student Portrait Frame + UMDP GPA badge
 * Right: Professional Objective bio, languages & View Portfolio CTA
 */
export function StudentAboutSection({ onOpenCv }: StudentAboutSectionProps) {
  return (
    <section
      id="tentang"
      className="border-b border-[var(--hair)] bg-[var(--soot)] py-24 lg:py-32"
    >
      <div className="vault-wrap">
        <div className="mb-12 text-center">
          <div className="vault-eyebrow justify-center">
            <span>TENTANG SAYA · {STUDENT_PROFILE.universityShort}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Greeting + View CV + Socials */}
          <RevealBlock className="text-center lg:col-span-4 lg:text-left">
            <p className="font-mono text-[10.5px] font-light uppercase tracking-[0.28em] text-[var(--gold)]">
              HALO, PERKENALKAN SAYA
            </p>
            <RevealWords
              text="NADA"
              italicWord="Salsabilah"
              className="vault-h2 mt-3 text-4xl sm:text-5xl"
            />
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--vellum-2)]">
              {STUDENT_PROFILE.headline}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Magnetic>
                <button type="button" onClick={onOpenCv} className="btn-vault-gold">
                  <FileText size={15} weight="bold" aria-hidden="true" />
                  <span>Lihat CV</span>
                </button>
              </Magnetic>
              <a
                href={STUDENT_PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Nada Salsabilah"
                className="flex h-[46px] w-[46px] items-center justify-center border border-[var(--hair)] bg-crypt/80 text-[var(--vellum-2)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold-2)]"
              >
                <LinkedinLogo size={18} weight="regular" aria-hidden="true" />
              </a>
              <a
                href={STUDENT_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Nada Salsabilah"
                className="flex h-[46px] w-[46px] items-center justify-center border border-[var(--hair)] bg-crypt/80 text-[var(--vellum-2)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold-2)]"
              >
                <GithubLogo size={18} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </RevealBlock>

          {/* Center Column: Formal Student Portrait Plate (Ready for Real Photo) */}
          <RevealBlock delayMs={90} className="lg:col-span-4">
            <CandleCard
              glowColor="rgba(230, 200, 135, 0.22)"
              className="gb mx-auto w-full max-w-[330px] bg-[var(--crypt)] p-4"
            >
              <div className="relative aspect-[3/3.8] w-full overflow-hidden border border-gold/35 bg-[var(--pitch)]">
                {STUDENT_PROFILE.photoUrl ? (
                  <img
                    src={STUDENT_PROFILE.photoUrl}
                    alt={`Foto resmi ${STUDENT_PROFILE.fullName}`}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center px-6 text-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-gold/50 bg-[var(--crypt)] text-[var(--gold-2)]">
                      <User size={40} weight="light" aria-hidden="true" />
                    </div>
                    <p className="mt-5 font-display text-sm tracking-[0.22em] text-[var(--vellum)]">
                      NADA SALSABILAH
                    </p>
                    <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[var(--mute)]">
                      Slot Foto Resmi Mahasiswa
                    </p>
                  </div>
                )}

                {/* Bottom Official Academic Badge Strip */}
                <div className="absolute inset-x-0 bottom-0 border-t border-gold/30 bg-pitch/90 px-4 py-3 backdrop-blur-sm">
                  <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em]">
                    <span className="inline-flex items-center gap-1.5 text-[var(--gold-2)]">
                      <GraduationCap size={13} aria-hidden="true" />
                      <span>{STUDENT_PROFILE.universityShort} · SEM 5</span>
                    </span>
                    <span className="text-[var(--vellum)]">IPK {STUDENT_PROFILE.gpa}</span>
                  </div>
                </div>
              </div>
            </CandleCard>
          </RevealBlock>

          {/* Right Column: Objective Bio + Languages + View Projects CTA */}
          <RevealBlock delayMs={160} className="text-center lg:col-span-4 lg:text-left">
            <p className="font-serif text-lg leading-[1.72] text-[var(--vellum-2)]">
              {STUDENT_PROFILE.objective}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              {STUDENT_PROFILE.languages.map((lang) => (
                <span
                  key={lang}
                  className="border border-[var(--hair)] bg-crypt/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--vellum-2)]"
                >
                  {lang}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-5 lg:justify-start">
              <Magnetic>
                <a href="#portofolio" className="btn-vault-ghost gb">
                  <span>Lihat Portofolio</span>
                  <ArrowDown size={14} aria-hidden="true" />
                </a>
              </Magnetic>
              <a
                href={STUDENT_PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--gold-2)] hover:underline"
              >
                <span>WhatsApp</span>
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
