import { ArrowUpRight, BookOpenText, Briefcase, GraduationCap } from '@phosphor-icons/react';
import { EDUCATION_LIST, EXPERIENCE_LIST, PUBLICATIONS } from '../data/vault';
import { CandleCard, RevealBlock, RevealWords } from './MotionPrimitives';

/**
 * Site-2 Inspired Side-by-Side 2-Column Education & Experience Timelines:
 * Left: Pendidikan Formal (UMDP · IPK 3.55/4.00) + Publikasi Ilmiah (DOI 2026)
 * Right: Pengalaman Kerja Praktik, Kepemimpinan UKM Sendrata & Proyek Tim
 */
export function EducationExperienceSection() {
  return (
    <section
      id="pengalaman"
      className="border-b border-[var(--hair)] bg-[var(--pitch)] py-24 lg:py-32"
    >
      <div className="vault-wrap">
        <div className="grid grid-cols-1 items-end gap-8 border-b border-[var(--hair)] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="vault-eyebrow">
              <span>PENDIDIKAN &amp; PENGALAMAN</span>
            </div>
            <RevealWords
              text="REKAM JEJAK AKADEMIK &"
              italicWord="pengalaman"
              className="vault-h2 mt-4 text-3xl sm:text-5xl"
            />
          </div>
          <RevealBlock delayMs={100} className="lg:col-span-5">
            <p className="font-serif text-lg leading-relaxed text-[var(--vellum-2)]">
              Perjalanan studi S1 Sistem Informasi di Universitas Multi Data Palembang, publikasi
              ilmiah, Kerja Praktik, dan kontribusi organisasi kampus.
            </p>
          </RevealBlock>
        </div>

        {/* 2-Column Side-by-Side Timelines (Exact Site-2 Pattern) */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Education + Publication */}
          <div className="space-y-8 lg:col-span-5">
            <div>
              <div className="mb-5 flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.26em] text-[var(--gold)]">
                <GraduationCap size={16} aria-hidden="true" />
                <span>PENDIDIKAN FORMAL</span>
              </div>

              {EDUCATION_LIST.map((edu) => (
                <RevealBlock key={edu.institution}>
                  <CandleCard className="gb bg-crypt/90 p-7">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-[var(--gold-2)]">{edu.number}</span>
                      <span className="border border-gold/50 bg-gold/15 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--gold-2)]">
                        {edu.badge}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl tracking-[0.04em] text-[var(--vellum)]">
                      {edu.institution}
                    </h3>
                    <p className="mt-1 font-serif text-base italic text-[var(--gold-2)]">
                      {edu.degree}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-y border-[var(--hair)] py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--vellum-2)]">
                      <span>{edu.period}</span>
                      <span className="text-[var(--gold-2)]">{edu.gpa}</span>
                    </div>

                    <p className="mt-4 font-serif text-[15px] leading-relaxed text-[var(--vellum-2)]">
                      {edu.summary}
                    </p>
                  </CandleCard>
                </RevealBlock>
              ))}
            </div>

            {/* Scientific Publication Highlight */}
            <div>
              <div className="mb-5 flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.26em] text-[var(--gold)]">
                <BookOpenText size={16} aria-hidden="true" />
                <span>PUBLIKASI ILMIAH</span>
              </div>

              {PUBLICATIONS.map((pub) => (
                <RevealBlock key={pub.doiUrl} delayMs={100}>
                  <CandleCard
                    glowColor="rgba(82, 122, 106, 0.24)"
                    className="border border-[var(--hair)] bg-crypt/80 p-7 transition-colors hover:border-gold/50"
                  >
                    <span className="font-mono text-[9.5px] uppercase tracking-[0.24em] text-[var(--gold)]">
                      {pub.venue} · {pub.year}
                    </span>
                    <h3 className="mt-3 font-serif text-lg font-medium leading-snug text-[var(--vellum)]">
                      {pub.title}
                    </h3>
                    <p className="mt-2 font-serif text-sm italic text-[var(--mute)]">
                      {pub.authors}
                    </p>
                    <a
                      href={pub.doiUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--gold-2)] hover:underline"
                    >
                      <span>Buka DOI · {pub.doiLabel}</span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </CandleCard>
                </RevealBlock>
              ))}
            </div>
          </div>

          {/* Right Column: Numbered Experience & Leadership Timeline */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.26em] text-[var(--gold)]">
              <Briefcase size={16} aria-hidden="true" />
              <span>PENGALAMAN, ORGANISASI &amp; PROYEK</span>
            </div>

            <div className="divide-y divide-[var(--hair)] border-y border-[var(--hair)]">
              {EXPERIENCE_LIST.map((exp, idx) => (
                <RevealBlock key={`${exp.organization}-${exp.number}`} delayMs={idx * 75}>
                  <article className="group py-6 transition-colors hover:bg-crypt/45 sm:px-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-mono text-xs text-[var(--gold)]">{exp.number}</span>
                        <h3 className="font-display text-lg tracking-[0.04em] text-[var(--vellum)] transition-colors group-hover:text-[var(--gold-2)] sm:text-xl">
                          {exp.role}
                        </h3>
                      </div>
                      <span className="border border-[var(--hair)] bg-soot px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--gold-2)]">
                        {exp.type}
                      </span>
                    </div>

                    <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 pl-7 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--mute)]">
                      <span className="text-[var(--vellum-2)]">{exp.organization}</span>
                      <span aria-hidden="true">·</span>
                      <span>{exp.period}</span>
                    </div>

                    <p className="mt-3 pl-7 font-serif text-[15.5px] leading-relaxed text-[var(--vellum-2)]">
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
