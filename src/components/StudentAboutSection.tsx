import {
  ArrowDown,
  ArrowUpRight,
  FileText,
  GithubLogo,
  GraduationCap,
  LinkedinLogo,
} from '@phosphor-icons/react';
import { STUDENT_PROFILE } from '../data/vault';
import { MediaPlaceholder } from './MediaPlaceholder';
import { CandleCard, Magnetic, RevealBlock, RevealWords } from './MotionPrimitives';

interface StudentAboutSectionProps {
  onOpenCv: () => void;
}

/**
 * Symmetric 3-Column Student About Section:
 * Left: Greeting, headline, View CV & social links
 * Center: Clean Labeled Official Student Portrait Slot + UMDP GPA badge
 * Right: Verified Objective bio, languages & View Portfolio CTA
 */
export function StudentAboutSection({ onOpenCv }: StudentAboutSectionProps) {
  return (
    <section
      id="tentang"
      className="border-b border-line/10 bg-canvas py-24 lg:py-32"
    >
      <div className="studio-wrap">
        <div className="mb-12 text-center">
          <div className="studio-eyebrow justify-center">
            <span>Tentang Saya · {STUDENT_PROFILE.universityShort}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Greeting + View CV + Socials */}
          <RevealBlock className="text-center lg:col-span-4 lg:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-rosebrand">
              Halo, Perkenalkan Saya
            </p>
            <RevealWords
              text="Nada"
              italicWord="Salsabilah"
              className="studio-h2 mt-3 text-4xl sm:text-5xl"
            />
            <p className="mt-3 text-sm font-medium text-ink-muted">
              {STUDENT_PROFILE.headline}
            </p>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Magnetic>
                <button type="button" onClick={onOpenCv} className="btn-studio-primary">
                  <FileText size={16} weight="bold" aria-hidden="true" />
                  <span>Lihat CV</span>
                </button>
              </Magnetic>
              <a
                href={STUDENT_PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn Nada Salsabilah"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line/15 bg-surface text-ink-muted transition-colors hover:border-rosebrand hover:text-rosebrand"
              >
                <LinkedinLogo size={19} weight="regular" aria-hidden="true" />
              </a>
              <a
                href={STUDENT_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Nada Salsabilah"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line/15 bg-surface text-ink-muted transition-colors hover:border-rosebrand hover:text-rosebrand"
              >
                <GithubLogo size={19} weight="regular" aria-hidden="true" />
              </a>
            </div>
          </RevealBlock>

          {/* Center Column: Clean Labeled Official Student Portrait Slot */}
          <RevealBlock delayMs={90} className="lg:col-span-4">
            <CandleCard className="studio-card mx-auto w-full max-w-[340px] p-4">
              <MediaPlaceholder
                src={STUDENT_PROFILE.photoUrl}
                alt={`Foto resmi ${STUDENT_PROFILE.fullName}`}
                positionLabel="Posisi: Foto Profil Resmi"
                description="Potret Resmi Nada Salsabilah"
                ratioHint="Rasio 3:4"
                variant="portrait"
                className="aspect-[3/3.6] w-full"
              />

              {/* Bottom Official Academic Badge Strip */}
              <div className="mt-3.5 flex items-center justify-between rounded-xl border border-line/10 bg-surface-soft px-4 py-2.5 text-xs font-medium">
                <span className="inline-flex items-center gap-1.5 text-rosebrand">
                  <GraduationCap size={15} weight="duotone" aria-hidden="true" />
                  <span>{STUDENT_PROFILE.universityShort} · Sem 5</span>
                </span>
                <span className="font-semibold text-ink">IPK {STUDENT_PROFILE.gpa}</span>
              </div>
            </CandleCard>
          </RevealBlock>

          {/* Right Column: Objective Bio + Languages + View Projects CTA */}
          <RevealBlock delayMs={160} className="text-center lg:col-span-4 lg:text-left">
            <p className="text-[15.5px] leading-[1.78] text-ink-muted">
              {STUDENT_PROFILE.objective}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start">
              {STUDENT_PROFILE.languages.map((lang) => (
                <span
                  key={lang}
                  className="rounded-full border border-line/15 bg-surface px-3.5 py-1.5 text-xs font-medium text-ink-muted"
                >
                  {lang}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <Magnetic>
                <a href="#portofolio" className="btn-studio-secondary">
                  <span>Lihat Portofolio</span>
                  <ArrowDown size={14} aria-hidden="true" />
                </a>
              </Magnetic>
              <a
                href={STUDENT_PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-rosebrand hover:underline"
              >
                <span>WhatsApp</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
