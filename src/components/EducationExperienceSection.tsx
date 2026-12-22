import { ArrowUpRight, BookOpenText, Briefcase, GraduationCap } from '@phosphor-icons/react';
import { EDUCATION_LIST, EXPERIENCE_LIST, PUBLICATIONS } from '../data/vault';
import { CandleCard, RevealBlock, RevealWords } from './MotionPrimitives';

/**
 * Side-by-Side 2-Column Education & Experience Timelines:
 * Left: Pendidikan Formal (UMDP · IPK 3.55/4.00) + Publikasi Ilmiah (DOI 2026)
 * Right: Pengalaman Kerja Praktik, Kepemimpinan UKM Sendrata & Proyek Tim
 */
export function EducationExperienceSection() {
  return (
    <section
      id="pengalaman"
      className="border-b border-line/10 bg-surface-soft/55 py-24 lg:py-32"
    >
      <div className="studio-wrap">
        <div className="grid grid-cols-1 items-end gap-6 border-b border-line/10 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="studio-eyebrow">
              <span>Pendidikan &amp; Pengalaman</span>
            </div>
            <RevealWords
              text="Rekam Jejak Akademik &"
              italicWord="pengalaman"
              className="studio-h2 mt-3.5 text-3xl sm:text-5xl"
            />
          </div>
          <RevealBlock delayMs={100} className="lg:col-span-5">
            <p className="text-[15.5px] leading-relaxed text-ink-muted">
              Perjalanan studi S1 Sistem Informasi di Universitas Multi Data Palembang, publikasi
              ilmiah, Kerja Praktik, serta kontribusi organisasi kemahasiswaan.
            </p>
          </RevealBlock>
        </div>

        {/* 2-Column Side-by-Side Timelines */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Column: Education + Publication */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-rosebrand">
                <GraduationCap size={17} weight="duotone" aria-hidden="true" />
                <span>Pendidikan Formal</span>
              </div>

              {EDUCATION_LIST.map((edu) => (
                <RevealBlock key={edu.institution}>
                  <CandleCard className="studio-card p-7">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-rosebrand">{edu.number}</span>
                      <span className="rounded-full bg-rosebrand-soft px-3 py-1 text-[11px] font-semibold text-rosebrand">
                        {edu.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-medium text-ink">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 font-display text-base italic text-rosebrand">
                      {edu.degree}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-line/10 py-3 text-xs font-medium text-ink-muted">
                      <span>{edu.period}</span>
                      <span className="font-semibold text-ink">{edu.gpa}</span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                      {edu.summary}
                    </p>
                  </CandleCard>
                </RevealBlock>
              ))}
            </div>

            {/* Scientific Publication Highlight */}
            <div>
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-sage">
                <BookOpenText size={17} weight="duotone" aria-hidden="true" />
                <span>Publikasi Ilmiah</span>
              </div>

              {PUBLICATIONS.map((pub) => (
                <RevealBlock key={pub.doiUrl} delayMs={100}>
                  <CandleCard
                    glowColor="rgba(103, 130, 118, 0.14)"
                    className="studio-card p-7"
                  >
                    <span className="text-xs font-semibold text-sage">
                      {pub.venue} · {pub.year}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-medium leading-snug text-ink">
                      {pub.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-subtle">
                      {pub.authors}
                    </p>
                    <a
                      href={pub.doiUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-rosebrand hover:underline"
                    >
                      <span>Buka DOI · {pub.doiLabel}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </CandleCard>
                </RevealBlock>
              ))}
            </div>
          </div>

          {/* Right Column: Numbered Experience & Leadership Timeline */}
          <div className="lg:col-span-7">
            <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-rosebrand">
              <Briefcase size={17} weight="duotone" aria-hidden="true" />
              <span>Pengalaman, Organisasi &amp; Proyek</span>
            </div>

            <div className="space-y-4">
              {EXPERIENCE_LIST.map((exp, idx) => (
                <RevealBlock key={`${exp.organization}-${exp.number}`} delayMs={idx * 70}>
                  <article className="studio-card group p-6 sm:p-7">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-baseline gap-3">
                        <span className="text-xs font-semibold text-rosebrand">
                          {exp.number}
                        </span>
                        <h3 className="font-display text-xl font-medium text-ink transition-colors group-hover:text-rosebrand">
                          {exp.role}
                        </h3>
                      </div>
                      <span className="rounded-full border border-line/15 bg-surface-soft px-3 py-1 text-[11px] font-medium text-ink-muted">
                        {exp.type}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 pl-7 text-xs font-medium text-ink-subtle">
                      <span className="text-ink-muted">{exp.organization}</span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.period}</span>
                    </div>

                    <p className="mt-3 pl-7 text-sm leading-relaxed text-ink-muted">
                      {exp.summary}
                    </p>
                  </article>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
