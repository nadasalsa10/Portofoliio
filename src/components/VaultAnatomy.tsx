import { useState } from 'react';
import { GraduationCap, MapPin, User } from '@phosphor-icons/react';
import { PROFILE_HIGHLIGHTS, STUDENT_PROFILE } from '../data/vault';
import { CandleCard, RevealBlock, RevealWords } from './MotionPrimitives';

export function VaultAnatomy() {
  const [activeId, setActiveId] = useState<number>(1);
  const activeHighlight =
    PROFILE_HIGHLIGHTS.find((m) => m.id === activeId) ?? PROFILE_HIGHLIGHTS[0];

  return (
    <section id="profil" className="border-b border-[var(--hair)] bg-[var(--soot)] py-24 lg:py-32">
      <div className="vault-wrap">
        {/* Asymmetric 2-Column Section Header */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-[var(--hair)] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="vault-eyebrow">
              <span>PROFIL MAHASISWA &amp; FOKUS STUDI</span>
            </div>
            <RevealWords
              text="IDENTITAS RESMI & EMPAT"
              italicWord="kompetensi"
              className="vault-h2 mt-4 text-3xl sm:text-5xl"
            />
          </div>
          <RevealBlock delayMs={120} className="lg:col-span-5">
            <p className="font-serif text-lg leading-relaxed text-[var(--vellum-2)]">
              {STUDENT_PROFILE.bioFormal}
            </p>
          </RevealBlock>
        </div>

        {/* Left: Official Student Portrait & Credential Plate + 4 Hotspot Pins | Right: 4 Synchronized Rows */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <RevealBlock className="lg:col-span-6">
            <CandleCard
              glowColor="rgba(230, 200, 135, 0.18)"
              className="gb mx-auto w-full max-w-[460px] bg-[var(--crypt)] p-7 sm:p-9"
            >
              <div className="relative flex flex-col justify-between border border-gold/35 p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 border border-dashed border-[var(--hair)]"
                />

                {/* Top Official Academic Stamp */}
                <div className="relative z-10 flex items-center justify-between gap-2 border-b border-[var(--hair)] pb-3.5">
                  <span className="font-mono text-[9.5px] font-light uppercase tracking-[0.26em] text-[var(--gold)]">
                    KARTU PROFIL MAHASISWA
                  </span>
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.22em] text-[var(--vellum-2)]">
                    {STUDENT_PROFILE.universityShort}
                  </span>
                </div>

                {/* Dedicated Student Photo Slot (Ready for Real Photo Upload!) + Interactive Pins */}
                <div className="relative z-10 my-6 flex flex-col items-center">
                  <div className="relative flex aspect-[4/4.2] w-full max-w-[290px] items-center justify-center overflow-hidden border border-gold/40 bg-[var(--soot)]">
                    {STUDENT_PROFILE.photoUrl ? (
                      <img
                        src={STUDENT_PROFILE.photoUrl}
                        alt={`Foto resmi ${STUDENT_PROFILE.fullName}`}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center px-6 text-center">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full border border-gold/50 bg-[var(--crypt)] text-[var(--gold-2)]">
                          <User size={36} weight="light" aria-hidden="true" />
                        </div>
                        <p className="mt-4 font-display text-sm tracking-[0.2em] text-[var(--vellum)]">
                          SLOT FOTO MAHASISWA
                        </p>
                        <p className="mt-1.5 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[var(--mute)]">
                          Siap dipasang foto resmi
                        </p>
                      </div>
                    )}

                    {/* 4 Interactive Numbered Hotspot Pins */}
                    {PROFILE_HIGHLIGHTS.map((item) => {
                      const isActive = item.id === activeId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveId(item.id)}
                          onMouseEnter={() => setActiveId(item.id)}
                          aria-label={`Lihat fokus ${item.id}: ${item.title}`}
                          aria-pressed={isActive}
                          className={`absolute z-20 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border font-mono text-[11px] transition-all duration-300 ${
                            isActive
                              ? 'scale-115 border-[var(--gold-2)] bg-[var(--gold)] text-[var(--pitch)] shadow-[0_0_20px_rgba(230,200,135,0.85)]'
                              : 'border-gold/60 bg-pitch/90 text-[var(--gold-2)] hover:scale-105 hover:border-[var(--gold-2)]'
                          }`}
                          style={{ left: `${item.pinX}%`, top: `${item.pinY}%` }}
                        >
                          {item.id}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Official Student Academic Summary Ledger */}
                <div className="relative z-10 space-y-2 border-t border-[var(--hair)] pt-4 text-left">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--mute)]">
                      <GraduationCap size={14} className="text-[var(--gold)]" aria-hidden="true" />
                      Institusi
                    </span>
                    <span className="font-serif text-[15px] text-[var(--vellum)]">
                      {STUDENT_PROFILE.university}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--mute)]">
                      Prodi · Status
                    </span>
                    <span className="font-serif text-[15px] text-[var(--gold-2)]">
                      {STUDENT_PROFILE.major} · {STUDENT_PROFILE.semester}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--mute)]">
                      <MapPin size={14} className="text-[var(--gold)]" aria-hidden="true" />
                      Domisili
                    </span>
                    <span className="font-serif text-[15px] text-[var(--vellum-2)]">
                      {STUDENT_PROFILE.location}
                    </span>
                  </div>
                </div>

                <p className="relative z-10 mt-4 border-t border-[var(--hair)] pt-3 text-center font-mono text-[9.5px] uppercase tracking-[0.22em] text-[var(--gold)]">
                  {activeHighlight.code} · {activeHighlight.metric}
                </p>
              </div>
            </CandleCard>
          </RevealBlock>

          {/* Right: 4 Hairline-Divided Interactive Academic Focus Rows */}
          <RevealBlock
            delayMs={120}
            className="divide-y divide-[var(--hair)] border-y border-[var(--hair)] lg:col-span-6"
          >
            {PROFILE_HIGHLIGHTS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  onMouseEnter={() => setActiveId(item.id)}
                  className={`group block w-full py-6 text-left transition-colors ${
                    isActive ? 'bg-crypt/70 px-5' : 'px-2 hover:bg-crypt/35'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-xs tracking-[0.22em] ${
                          isActive ? 'text-[var(--gold-2)]' : 'text-[var(--mute)]'
                        }`}
                      >
                        {item.code}
                      </span>
                      <h3
                        className={`font-display text-xl tracking-[0.04em] transition-colors sm:text-2xl ${
                          isActive
                            ? 'text-[var(--gold-2)]'
                            : 'text-[var(--vellum)] group-hover:text-[var(--gold-2)]'
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>
                    <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[var(--gold)]">
                      {item.metric}
                    </span>
                  </div>

                  <p className="mt-2 pl-9 font-serif text-base text-[var(--vellum-2)]">
                    {item.summary}
                  </p>

                  {isActive && (
                    <p className="ml-9 mt-3 border-l border-gold/50 pl-4 font-serif text-sm leading-relaxed text-[var(--mute)]">
                      {item.detail}
                    </p>
                  )}
                </button>
              );
            })}
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
