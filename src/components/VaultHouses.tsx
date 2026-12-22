import { CORE_DISCIPLINES } from '../data/vault';
import { CandleCard, RevealBlock, RevealWords } from './MotionPrimitives';

export function VaultHouses() {
  return (
    <section id="keahlian" className="border-b border-[var(--hair)] bg-[var(--pitch)] py-24 lg:py-32">
      <div className="vault-wrap">
        {/* Asymmetric 2-Column Section Header */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-[var(--hair)] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="vault-eyebrow">
              <span>KEAHLIAN &amp; KOMPETENSI</span>
            </div>
            <RevealWords
              text="EMPAT BIDANG KEAHLIAN SISTEM"
              italicWord="informasi"
              className="vault-h2 mt-4 text-3xl sm:text-5xl"
            />
          </div>
          <RevealBlock delayMs={120} className="lg:col-span-5">
            <p className="font-serif text-lg leading-relaxed text-[var(--vellum-2)]">
              Rangkaian keahlian teknis dan analitis yang dipelajari serta diterapkan selama
              perkuliahan di Universitas Multi Data Palembang — siap disesuaikan dengan daftar
              skill asli mahasiswa.
            </p>
          </RevealBlock>
        </div>

        {/* 4-Column Hairline Grid with Real-Time Candlelight Relighting */}
        <div className="mt-14 grid grid-cols-1 border-l border-t border-[var(--hair)] sm:grid-cols-2 lg:grid-cols-4">
          {CORE_DISCIPLINES.map((disc, idx) => (
            <RevealBlock key={disc.id} delayMs={idx * 90} className="flex">
              <CandleCard
                glowColor={`${disc.color}30`}
                className="group flex w-full flex-col justify-between border-b border-r border-[var(--hair)] bg-crypt/70 p-7 transition-colors duration-300 hover:bg-[var(--crypt-elevated)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2.5 font-mono text-[10px] font-light uppercase tracking-[0.22em] text-[var(--vellum)]">
                      <span
                        className="h-2.5 w-2.5 rotate-45 border border-vellum/35"
                        style={{ backgroundColor: disc.color }}
                        aria-hidden="true"
                      />
                      <span>{disc.tag}</span>
                    </span>
                  </div>

                  <div className="relative mt-6 aspect-[4/3] w-full overflow-hidden border border-[var(--hair)] bg-[var(--soot)]">
                    <img
                      src={disc.image}
                      alt={disc.title}
                      className="h-full w-full object-cover object-top opacity-75 saturate-[0.75] contrast-115 transition-all duration-500 group-hover:scale-105 group-hover:opacity-95 group-hover:saturate-100"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, transparent 40%, rgba(10, 9, 8, 0.86) 100%)',
                      }}
                    />
                  </div>

                  <h3 className="mt-6 font-display text-xl tracking-[0.04em] text-[var(--vellum)] transition-colors group-hover:text-[var(--gold-2)]">
                    {disc.title}
                  </h3>

                  <p className="mt-3 font-serif text-[15.5px] leading-relaxed text-[var(--vellum-2)]">
                    {disc.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-[var(--hair)] pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {disc.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[var(--hair)] bg-[var(--soot)] px-2 py-0.5 font-mono text-[9.5px] font-light uppercase tracking-[0.14em] text-[var(--mute)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--gold)]">
                    {disc.experience}
                  </p>
                </div>
              </CandleCard>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
