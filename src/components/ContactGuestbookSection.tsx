import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  ChatCircleText,
  Check,
  Copy,
  EnvelopeSimple,
  GithubLogo,
  Key,
  LinkedinLogo,
  WhatsappLogo,
} from '@phosphor-icons/react';
import { INQUIRY_TOPICS, STUDENT_PROFILE } from '../data/vault';
import { Magnetic, RevealBlock, RevealWords } from './MotionPrimitives';
import { VaultSigil } from './VaultSigil';

interface ContactGuestbookSectionProps {
  onReturnToCodex: () => void;
}

interface GuestNote {
  id: string;
  author: string;
  affiliation: string;
  message: string;
  date: string;
}

const STORAGE_KEY = 'nada-salsabilah-guestbook-v1';

const DEFAULT_NOTES: GuestNote[] = [
  {
    id: 'welcome-nada',
    author: 'Nada Salsabilah',
    affiliation: 'S1 Sistem Informasi · UMDP',
    message:
      'Selamat datang di portofolio saya! Silakan tinggalkan pesan, masukan, atau tawaran kolaborasi di buku tamu ini.',
    date: 'Palembang',
  },
];

/**
 * Site-2 Exact Contact & Guestbook Layout:
 * Left: Hubungi Saya form + Find Me official verified links (Email, WhatsApp, LinkedIn, GitHub)
 * Right: Interactive Buku Tamu / Komentar Pengunjung (persisted in localStorage)
 * Bottom: Official UMDP Student Footer
 */
export function ContactGuestbookSection({ onReturnToCodex }: ContactGuestbookSectionProps) {
  const [selectedTopic, setSelectedTopic] = useState(INQUIRY_TOPICS[0]);
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSent, setContactSent] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'wa' | null>(null);

  const [notes, setNotes] = useState<GuestNote[]>(DEFAULT_NOTES);
  const [guestName, setGuestName] = useState('');
  const [guestOrg, setGuestOrg] = useState('');
  const [guestText, setGuestText] = useState('');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as GuestNote[];
        if (Array.isArray(parsed) && parsed.length > 0) setNotes(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactEmail.trim()) return;
    setContactSent(true);
    setContactEmail('');
    setContactMsg('');
  };

  const handleGuestSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestText.trim()) return;
    const newNote: GuestNote = {
      id: `${Date.now()}`,
      author: guestName.trim(),
      affiliation: guestOrg.trim() || 'Pengunjung',
      message: guestText.trim(),
      date: new Date().toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    const next = [newNote, ...notes];
    setNotes(next);
    setGuestName('');
    setGuestOrg('');
    setGuestText('');
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota
    }
  };

  const handleCopy = async (value: string, field: 'email' | 'wa') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      <section
        id="kontak"
        className="border-b border-[var(--hair)] bg-[var(--soot)] py-24 lg:py-32"
      >
        <div className="vault-wrap">
          <div className="grid grid-cols-1 items-end gap-8 border-b border-[var(--hair)] pb-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="vault-eyebrow">
                <span>HUBUNGI SAYA &amp; BUKU TAMU</span>
              </div>
              <RevealWords
                text="TERHUBUNG UNTUK PELUANG"
                italicWord="kolaborasi"
                className="vault-h2 mt-4 text-3xl sm:text-5xl"
              />
            </div>
            <RevealBlock delayMs={100} className="lg:col-span-5">
              <p className="font-serif text-lg leading-relaxed text-[var(--vellum-2)]">
                Terbuka untuk program magang UI/UX Design, pengembangan web, maupun diskusi proyek.
                Kirim pesan langsung atau tinggalkan catatan di buku tamu.
              </p>
            </RevealBlock>
          </div>

          {/* Site-2 2-Column Grid: Left (Contact Form + Find Me) | Right (Guestbook / Komentar) */}
          <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Contact Form + Find Me Card */}
            <div className="space-y-7 lg:col-span-6">
              <div className="gb bg-crypt/90 p-7 sm:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--gold)]">
                  KIRIM PESAN LANGSUNG
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {INQUIRY_TOPICS.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`min-h-[32px] border px-3 font-mono text-[9.5px] uppercase tracking-[0.14em] transition-colors ${
                          active
                            ? 'border-[var(--gold-2)] bg-gold/15 text-[var(--gold-2)]'
                            : 'border-[var(--hair)] bg-pitch/80 text-[var(--mute)] hover:border-gold/40 hover:text-[var(--vellum)]'
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>

                <form onSubmit={handleContactSubmit} className="mt-5 space-y-3.5">
                  <div>
                    <label htmlFor="contact-email" className="sr-only">
                      Email Anda
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => {
                        setContactEmail(e.target.value);
                        if (contactSent) setContactSent(false);
                      }}
                      placeholder="ALAMAT EMAIL ANDA"
                      className="min-h-[44px] w-full border border-[var(--hair)] bg-pitch/90 px-4 font-mono text-[11px] tracking-[0.12em] text-[var(--vellum)] placeholder:text-[var(--mute)] focus:border-[var(--gold)] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-msg" className="sr-only">
                      Pesan singkat
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={3}
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      placeholder="Tulis pesan singkat atau detail magang / proyek..."
                      className="w-full border border-[var(--hair)] bg-pitch/90 px-4 py-3 font-serif text-base text-[var(--vellum)] placeholder:text-[var(--mute)] focus:border-[var(--gold)] focus:outline-none"
                    />
                  </div>
                  <Magnetic strength={0.15} className="w-full">
                    <button type="submit" className="btn-vault-gold w-full">
                      <span>Kirim Pesan ({selectedTopic})</span>
                    </button>
                  </Magnetic>
                </form>

                {contactSent && (
                  <p
                    role="status"
                    className="mt-4 inline-flex items-center gap-2 border border-gold/45 bg-[var(--pitch)] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--gold-2)]"
                  >
                    <Check size={14} weight="bold" aria-hidden="true" />
                    <span>Pesan terkirim — Nada akan membalas secepatnya.</span>
                  </p>
                )}
              </div>

              {/* Find Me Official Links Card */}
              <div className="border border-[var(--hair)] bg-crypt/80 p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--gold)]">
                  FIND ME · KONTAK RESMI
                </p>

                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between gap-3 border border-[var(--hair)] bg-pitch/75 px-4 py-3">
                    <a
                      href={`mailto:${STUDENT_PROFILE.email}`}
                      className="inline-flex min-w-0 items-center gap-3 text-sm text-[var(--vellum)] hover:text-[var(--gold-2)]"
                    >
                      <EnvelopeSimple size={16} className="shrink-0 text-[var(--gold)]" aria-hidden="true" />
                      <span className="truncate font-mono text-xs">{STUDENT_PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(STUDENT_PROFILE.email, 'email')}
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[var(--gold-2)]"
                    >
                      {copiedField === 'email' ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedField === 'email' ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 border border-[var(--hair)] bg-pitch/75 px-4 py-3">
                    <a
                      href={STUDENT_PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-w-0 items-center gap-3 text-sm text-[var(--vellum)] hover:text-[var(--gold-2)]"
                    >
                      <WhatsappLogo size={16} className="shrink-0 text-[var(--gold)]" aria-hidden="true" />
                      <span className="truncate font-mono text-xs">{STUDENT_PROFILE.phone}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(STUDENT_PROFILE.phone, 'wa')}
                      className="inline-flex shrink-0 items-center gap-1 font-mono text-[9.5px] uppercase tracking-[0.18em] text-[var(--gold-2)]"
                    >
                      {copiedField === 'wa' ? <Check size={12} /> : <Copy size={12} />}
                      <span>{copiedField === 'wa' ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <a
                      href={STUDENT_PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between border border-[var(--hair)] bg-pitch/75 px-4 py-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--vellum-2)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold-2)]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <LinkedinLogo size={16} className="text-[var(--gold)]" aria-hidden="true" />
                        LinkedIn
                      </span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                    <a
                      href={STUDENT_PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between border border-[var(--hair)] bg-pitch/75 px-4 py-3 font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--vellum-2)] transition-colors hover:border-[var(--gold)] hover:text-[var(--gold-2)]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <GithubLogo size={16} className="text-[var(--gold)]" aria-hidden="true" />
                        GitHub
                      </span>
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Buku Tamu / Komentar (Site-2 Signature Feature) */}
            <div className="flex flex-col justify-between border border-[var(--hair)] bg-crypt/85 p-7 sm:p-8 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-[var(--hair)] pb-4">
                  <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.24em] text-[var(--gold)]">
                    <ChatCircleText size={16} aria-hidden="true" />
                    <span>BUKU TAMU &amp; KOMENTAR</span>
                  </div>
                  <span className="font-mono text-[10px] text-[var(--gold-2)]">
                    {notes.length} Catatan
                  </span>
                </div>

                {/* Write Comment Form */}
                <form onSubmit={handleGuestSubmit} className="mt-5 space-y-3">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="Nama Anda"
                      aria-label="Nama pengunjung"
                      className="min-h-[42px] border border-[var(--hair)] bg-pitch/90 px-3.5 font-serif text-sm text-[var(--vellum)] placeholder:text-[var(--mute)] focus:border-[var(--gold)] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={guestOrg}
                      onChange={(e) => setGuestOrg(e.target.value)}
                      placeholder="Kampus / Instansi (opsional)"
                      aria-label="Kampus atau instansi"
                      className="min-h-[42px] border border-[var(--hair)] bg-pitch/90 px-3.5 font-serif text-sm text-[var(--vellum)] placeholder:text-[var(--mute)] focus:border-[var(--gold)] focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={guestText}
                    onChange={(e) => setGuestText(e.target.value)}
                    placeholder="Tulis kesan, pesan, atau masukan di sini..."
                    aria-label="Pesan buku tamu"
                    className="w-full border border-[var(--hair)] bg-pitch/90 px-3.5 py-2.5 font-serif text-sm text-[var(--vellum)] placeholder:text-[var(--mute)] focus:border-[var(--gold)] focus:outline-none"
                  />
                  <button type="submit" className="btn-vault-ghost gb w-full">
                    <span>Kirim ke Buku Tamu</span>
                  </button>
                </form>

                {/* Scrollable Visitor Notes Feed */}
                <div className="mt-6 max-h-[300px] space-y-3 overflow-y-auto pr-1">
                  {notes.map((note) => (
                    <div
                      key={note.id}
                      className="border border-[var(--hair)] bg-pitch/70 p-4"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="font-display text-sm text-[var(--vellum)]">{note.author}</p>
                        <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--mute)]">
                          {note.date}
                        </span>
                      </div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--gold)]">
                        {note.affiliation}
                      </p>
                      <p className="mt-2 font-serif text-[14.5px] leading-relaxed text-[var(--vellum-2)]">
                        {note.message}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OFFICIAL FOOTER */}
      <footer className="relative overflow-hidden bg-[var(--pitch)] pb-10 pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-2 select-none overflow-hidden text-center font-display text-[15vw] leading-none tracking-[0.18em] text-vellum/[0.03]"
        >
          NADA
        </div>

        <div className="vault-wrap relative z-10 flex flex-col items-center justify-between gap-6 border-t border-[var(--hair)] pt-8 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <VaultSigil className="h-5 w-5 text-[var(--gold)]" />
            <span className="font-mono text-[10px] font-light uppercase tracking-[0.22em] text-[var(--mute)]">
              © {new Date().getFullYear()} {STUDENT_PROFILE.fullName} · S1 Sistem Informasi ·{' '}
              {STUDENT_PROFILE.university}
            </span>
          </div>

          <button
            type="button"
            onClick={onReturnToCodex}
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--gold-2)] transition-colors hover:text-[var(--vellum)]"
          >
            <Key size={13} aria-hidden="true" />
            <span>Kembali ke Buku 3D</span>
          </button>
        </div>
      </footer>
    </>
  );
}
