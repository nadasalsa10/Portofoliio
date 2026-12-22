import { Check } from '@phosphor-icons/react';
import { ACADEMIC_PILLARS } from '../data/vault';
import { CandleCard, Magnetic, RevealBlock, RevealWords } from './MotionPrimitives';

export function VaultCharters() {
  return (
    <section
      id="pengalaman"
      className="relative overflow-hidden border-b border-[var(--hair)] bg-[var(--pitch)] py-24 lg:py-32"
    >
      {/* Subtle Oversized Key Watermark on Right Edge */}
      <svg
        viewBox="0 0 220 560"
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-10 hidden h-[520px] w-auto text-gold/[0.045] lg:block"
      >
        <circle cx="110" cy="96" r="68" fill="none" stroke="currentColor" strokeWidth="14" />
        <circle cx="110" cy="96" r="34" fill="none" stroke="currentColor" strokeWidth="6" />
        <rect x="98" y="164" width="24" height="340" fill="currentColor" />
        <rect x="122" y="388" width="58" height="22" fill="currentColor" />
        <rect x="122" y="438" width="44" height="22" fill="currentColor" />
        <rect x="122" y="482" width="66" height="22" fill="currentColor" />
      </svg>

      <div className="vault-wrap relative z-10">
        {/* Asymmetric 2-Column Section Header */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-[var(--hair)] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="vault-eyebrow">
              <span>REKAM JEJAK AKADEMIK &amp; KEMAHASISWAAN</span>
            </div>
            <RevealWords
              text="PENDIDIKAN, ORGANISASI &"
              italicWord="sertifikasi"
              className="vault-h2 mt-4 text-3xl sm:text-5xl"
            />
          </div>
          <RevealBlock delayMs={120} className="lg:col-span-5">
            <p className="font-serif text-lg leading-relaxed text-[var(--vellum-2)]">
              Ringkasan latar belakang pendidikan di Universitas Multi Data Palembang beserta ruang
              pengalaman organisasi dan sertifikasi pendukung karier.
            </p>
          </RevealBlock>
        </div>

        {/* 3 Ceremonial Academic & Student Record Cards */}
        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {ACADEMIC_PILLARS.map((card, idx) => (
            <RevealBlock key={card.id} delayMs={idx * 100} className="flex">
              <CandleCard
                glowColor={
                  card.featured
                    ? 'rgba(230, 200, 135, 0.22)'
                    : 'rgba(200, 162, 78, 0.14)'
                }
                className={`gb flex w-full flex-col justify-between p-8 sm:p-10 ${
                  card.featured
                    ? 'bg-gradient-to-b from-[var(--charter-featured-top)] via-[var(--charter-featured-mid)] to-[var(--charter-featured-bot)] shadow-[0_32px_90px_rgba(0,0,0,0.92)]'
                    : 'bg-crypt/90'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-light uppercase tracking-[0.22em] text-[var(--gold)]">
                      {card.eyebrow}
                    </span>
                    {card.badge && (
                      <span className="border border-gold/60 bg-gold/15 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--gold-2)]">
                        {card.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-xl tracking-[0.04em] text-[var(--vellum)]">
                    {card.title}
                  </h3>

                  <div className="mt-6 border-y border-[var(--hair)] py-4">
                    <p className="font-display text-2xl tracking-[0.05em] text-[var(--gold-2)] sm:text-3xl">
                      {card.period}
                    </p>
                    <p className="mt-1 font-serif text-sm italic text-[var(--vellum-2)]">
                      {card.subtitle}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {card.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 font-serif text-[15.5px] leading-snug text-[var(--vellum-2)]"
                      >
                        <Check
                          size={15}
                          weight="bold"
                          className="mt-1 shrink-0 text-[var(--gold)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-10">
                  <Magnetic strength={0.16} className="w-full">
                    <a
                      href={card.id === 'pendidikan' ? '#profil' : '#kontak'}
                      className={
                        card.featured ? 'btn-vault-gold w-full' : 'btn-vault-ghost gb w-full'
                      }
                    >
                      <span>{card.cta}</span>
                    </a>
                  </Magnetic>
                </div>
              </CandleCard>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
