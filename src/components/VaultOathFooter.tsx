import { useState, type FormEvent } from 'react';
import { Check, Copy, Key } from '@phosphor-icons/react';
import { INQUIRY_TOPICS, STUDENT_PROFILE } from '../data/vault';
import { Magnetic, RevealBlock, RevealWords } from './MotionPrimitives';
import { VaultSigil } from './VaultSigil';

interface VaultOathFooterProps {
  onReturnToCodex: () => void;
}

export function VaultOathFooter({ onReturnToCodex }: VaultOathFooterProps) {
  const [selectedTopic, setSelectedTopic] = useState<string>(INQUIRY_TOPICS[0]);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(STUDENT_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${STUDENT_PROFILE.email}`;
    }
  };

  return (
    <>
      {/* OFFICIAL STUDENT CONTACT & INTERNSHIP CTA */}
      <section
        id="kontak"
        className="relative overflow-hidden border-b border-[var(--hair)] bg-[var(--soot)] py-28 lg:py-36"
      >
        {/* Concentric Brass Architectural Rings Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
        >
          <div
            className="h-[680px] w-[680px] rounded-full border border-gold/15"
            style={{
              background:
                'radial-gradient(circle, rgba(200, 162, 78, 0.14) 0%, rgba(122, 33, 41, 0.1) 36%, transparent 68%)',
            }}
          />
          <div className="animate-slow-spin absolute h-[520px] w-[520px] rounded-full border border-dashed border-gold/20" />
          <div className="absolute h-[360px] w-[360px] rounded-full border border-gold/15" />
        </div>

        <div className="vault-wrap relative z-10 max-w-3xl text-center">
          {/* Illuminated Crimson Wax Seal Monogram */}
          <div className="relative mx-auto mb-9 flex h-24 w-24 items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 gap-3"
            >
              <span className="h-9 w-3 -rotate-12 bg-gradient-to-b from-[var(--oxblood)] to-[var(--pitch)]" />
              <span className="h-9 w-3 rotate-12 bg-gradient-to-b from-[var(--oxblood)] to-[var(--pitch)]" />
            </div>

            <div
              className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border-2 border-gold/70 shadow-[0_0_40px_rgba(122,33,41,0.85),inset_0_2px_10px_rgba(230,200,135,0.28)]"
              style={{
                background:
                  'radial-gradient(circle at 38% 32%, var(--oxblood-bright) 0%, var(--oxblood) 58%, var(--oxblood-deep) 100%)',
              }}
            >
              <VaultSigil className="h-9 w-9 text-[var(--gold-2)]" />
            </div>
          </div>

          <div className="vault-eyebrow justify-center">
            <span>{STUDENT_PROFILE.availability.toUpperCase()}</span>
          </div>

          <RevealWords
            text="TERHUBUNG UNTUK PELUANG"
            italicWord="kolaborasi"
            className="vault-h2 mt-5 text-3xl sm:text-5xl"
          />

          <RevealBlock delayMs={100}>
            <p className="mx-auto mt-5 max-w-xl font-serif text-lg leading-relaxed text-[var(--vellum-2)]">
              Pilih topik diskusi dan tinggalkan alamat email Anda — baik untuk peluang magang/PKL,
              kolaborasi proyek kampus maupun industri, atau permintaan CV resmi.
            </p>
          </RevealBlock>

          {/* Interactive Student Inquiry Topic Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {INQUIRY_TOPICS.map((topic) => {
              const active = selectedTopic === topic;
              return (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className={`min-h-[34px] border px-3.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? 'border-[var(--gold-2)] bg-gold/15 text-[var(--gold-2)]'
                      : 'border-[var(--hair)] bg-pitch/80 text-[var(--mute)] hover:border-gold/45 hover:text-[var(--vellum)]'
                  }`}
                >
                  {topic}
                </button>
              );
            })}
          </div>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-6 flex max-w-lg flex-col items-stretch gap-3 sm:flex-row"
          >
            <label htmlFor="portfolio-inquiry-email" className="sr-only">
              Alamat email Anda
            </label>
            <input
              id="portfolio-inquiry-email"
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (submitted) setSubmitted(false);
              }}
              placeholder="MASUKKAN ALAMAT EMAIL ANDA"
              className="min-h-[46px] flex-1 border border-[var(--hair)] bg-pitch/90 px-4 font-mono text-[11px] tracking-[0.14em] text-[var(--vellum)] placeholder:text-[var(--mute)] focus:border-[var(--gold)] focus:outline-none"
            />
            <Magnetic strength={0.18}>
              <button type="submit" className="btn-vault-gold w-full shrink-0 sm:w-auto">
                <span>Kirim Pesan</span>
              </button>
            </Magnetic>
          </form>

          {submitted && (
            <p
              role="status"
              className="mt-4 inline-flex items-center gap-2 border border-gold/45 bg-[var(--crypt)] px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-[var(--gold-2)]"
            >
              <Check size={14} weight="bold" aria-hidden="true" />
              <span>Pesan tercatat ({selectedTopic}) — Terima kasih telah menghubungi.</span>
            </p>
          )}

          <div className="mt-7 flex flex-wrap items-center justify-center gap-5 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--mute)]">
            <span>{STUDENT_PROFILE.email}</span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 text-[var(--gold-2)] transition-colors hover:text-[var(--vellum)]"
            >
              {copied ? (
                <>
                  <Check size={12} weight="bold" aria-hidden="true" />
                  <span>TERSALIN</span>
                </>
              ) : (
                <>
                  <Copy size={12} aria-hidden="true" />
                  <span>SALIN EMAIL</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onReturnToCodex}
              className="inline-flex items-center gap-1.5 text-[var(--vellum-2)] transition-colors hover:text-[var(--gold-2)]"
            >
              <Key size={12} aria-hidden="true" />
              <span>KEMBALI KE BUKU 3D</span>
            </button>
          </div>
        </div>
      </section>

      {/* OFFICIAL STUDENT PORTFOLIO FOOTER */}
      <footer className="relative overflow-hidden bg-[var(--pitch)] pb-10 pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src="/images/realm/hero-backdrop.jpg"
            alt=""
            className="h-full w-full object-cover object-bottom opacity-20 saturate-[0.5]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(5, 4, 4, 0.96) 0%, rgba(10, 9, 8, 0.78) 55%, rgba(5, 4, 4, 0.98) 100%)',
            }}
          />
        </div>

        {/* Giant Subtle Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 select-none overflow-hidden text-center font-display text-[18vw] leading-none tracking-[0.18em] text-vellum/[0.035]"
        >
          {STUDENT_PROFILE.name}
        </div>

        <div className="vault-wrap relative z-10">
          <div className="grid grid-cols-1 gap-10 border-b border-[var(--hair)] pb-14 sm:grid-cols-2 lg:grid-cols-4">
            {/* Col 1: Student Brand */}
            <div>
              <div className="flex items-center gap-3">
                <VaultSigil className="h-6 w-6 text-[var(--gold)]" />
                <span className="font-display text-sm tracking-[0.28em] text-[var(--vellum)]">
                  {STUDENT_PROFILE.name} · {STUDENT_PROFILE.universityShort}
                </span>
              </div>
              <p className="mt-4 font-serif text-sm leading-relaxed text-[var(--mute)]">
                Portofolio resmi mahasiswa {STUDENT_PROFILE.semester} Program Studi{' '}
                {STUDENT_PROFILE.major}, {STUDENT_PROFILE.university}.
              </p>
            </div>

            {/* Col 2: Navigasi */}
            <div>
              <p className="font-mono text-[10px] font-light uppercase tracking-[0.26em] text-[var(--gold)]">
                NAVIGASI
              </p>
              <ul className="mt-4 space-y-2.5 font-serif text-base text-[var(--vellum-2)]">
                <li>
                  <a href="#perjalanan" className="transition-colors hover:text-[var(--gold-2)]">
                    Perjalanan Semester 1–5
                  </a>
                </li>
                <li>
                  <a href="#profil" className="transition-colors hover:text-[var(--gold-2)]">
                    Profil Mahasiswa
                  </a>
                </li>
                <li>
                  <a href="#keahlian" className="transition-colors hover:text-[var(--gold-2)]">
                    Keahlian &amp; Tools
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Akademik & Karya */}
            <div>
              <p className="font-mono text-[10px] font-light uppercase tracking-[0.26em] text-[var(--gold)]">
                KARYA &amp; AKADEMIK
              </p>
              <ul className="mt-4 space-y-2.5 font-serif text-base text-[var(--vellum-2)]">
                <li>
                  <a href="#proyek" className="transition-colors hover:text-[var(--gold-2)]">
                    Daftar Proyek Pilihan
                  </a>
                </li>
                <li>
                  <a href="#pengalaman" className="transition-colors hover:text-[var(--gold-2)]">
                    Pendidikan &amp; Organisasi
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onReturnToCodex}
                    className="transition-colors hover:text-[var(--gold-2)]"
                  >
                    Buka Ulang Buku 3D
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 4: Kontak */}
            <div>
              <p className="font-mono text-[10px] font-light uppercase tracking-[0.26em] text-[var(--gold)]">
                KONTAK RESMI
              </p>
              <ul className="mt-4 space-y-2.5 font-serif text-base text-[var(--vellum-2)]">
                <li>
                  <a
                    href={`mailto:${STUDENT_PROFILE.email}`}
                    className="transition-colors hover:text-[var(--gold-2)]"
                  >
                    {STUDENT_PROFILE.email}
                  </a>
                </li>
                <li>
                  <a
                    href={STUDENT_PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[var(--gold-2)]"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={STUDENT_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="transition-colors hover:text-[var(--gold-2)]"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] font-light uppercase tracking-[0.22em] text-[var(--mute)]">
            <span>
              © {new Date().getFullYear()} {STUDENT_PROFILE.name} · {STUDENT_PROFILE.major.toUpperCase()} ·{' '}
              {STUDENT_PROFILE.university.toUpperCase()}
            </span>
            <span>{STUDENT_PROFILE.location.toUpperCase()}</span>
          </div>
        </div>
      </footer>
    </>
  );
}
