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
 * 2-Column Contact & Live Guestbook Section + Official Student Footer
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
        className="border-b border-line/10 bg-canvas py-24 lg:py-32"
      >
        <div className="studio-wrap">
          <div className="grid grid-cols-1 items-end gap-6 border-b border-line/10 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="studio-eyebrow">
                <span>Hubungi Saya &amp; Buku Tamu</span>
              </div>
              <RevealWords
                text="Terhubung untuk Peluang"
                italicWord="kolaborasi"
                className="studio-h2 mt-3.5 text-3xl sm:text-5xl"
              />
            </div>
            <RevealBlock delayMs={100} className="lg:col-span-5">
              <p className="text-[15.5px] leading-relaxed text-ink-muted">
                Terbuka untuk program magang UI/UX Design, pengembangan web, maupun diskusi proyek.
                Kirim pesan langsung atau tinggalkan catatan di buku tamu.
              </p>
            </RevealBlock>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Column: Contact Form + Find Me Card */}
            <div className="space-y-6 lg:col-span-6">
              <div className="studio-card p-7 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-rosebrand">
                  Kirim Pesan Langsung
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {INQUIRY_TOPICS.map((topic) => {
                    const active = selectedTopic === topic;
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => setSelectedTopic(topic)}
                        className={`min-h-[34px] rounded-full border px-3.5 text-xs font-medium transition-colors ${
                          active
                            ? 'border-rosebrand bg-rosebrand-soft text-rosebrand'
                            : 'border-line/15 bg-surface-soft text-ink-muted hover:border-rosebrand/50 hover:text-ink'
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
                      placeholder="Alamat email Anda"
                      className="min-h-[44px] w-full rounded-xl border border-line/15 bg-surface-soft px-4 text-sm text-ink placeholder:text-ink-subtle focus:border-rosebrand focus:outline-none"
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
                      className="w-full rounded-xl border border-line/15 bg-surface-soft px-4 py-3 text-sm text-ink placeholder:text-ink-subtle focus:border-rosebrand focus:outline-none"
                    />
                  </div>
                  <Magnetic strength={0.14} className="w-full">
                    <button type="submit" className="btn-studio-primary w-full">
                      <span>Kirim Pesan ({selectedTopic})</span>
                    </button>
                  </Magnetic>
                </form>

                {contactSent && (
                  <p
                    role="status"
                    className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[var(--color-border-strong)] bg-rosebrand-soft/60 px-4 py-2.5 text-xs font-medium text-rosebrand"
                  >
                    <Check size={15} weight="bold" aria-hidden="true" />
                    <span>Pesan terkirim — Nada akan membalas secepatnya.</span>
                  </p>
                )}
              </div>

              {/* Find Me Official Links Card */}
              <div className="studio-card p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-rosebrand">
                  Find Me · Kontak Resmi
                </p>

                <div className="mt-5 space-y-3">
                  <div className="flex items-center justify-between gap-3 rounded-xl border border-line/10 bg-surface-soft px-4 py-3">
                    <a
                      href={`mailto:${STUDENT_PROFILE.email}`}
                      className="inline-flex min-w-0 items-center gap-3 text-sm font-medium text-ink hover:text-rosebrand"
                    >
                      <EnvelopeSimple
                        size={17}
                        weight="duotone"
                        className="shrink-0 text-rosebrand"
                        aria-hidden="true"
                      />
                      <span className="truncate">{STUDENT_PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(STUDENT_PROFILE.email, 'email')}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-rosebrand shadow-sm"
                    >
                      {copiedField === 'email' ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedField === 'email' ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl border border-line/10 bg-surface-soft px-4 py-3">
                    <a
                      href={STUDENT_PROFILE.whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-w-0 items-center gap-3 text-sm font-medium text-ink hover:text-rosebrand"
                    >
                      <WhatsappLogo
                        size={17}
                        weight="duotone"
                        className="shrink-0 text-sage"
                        aria-hidden="true"
                      />
                      <span className="truncate">{STUDENT_PROFILE.phone}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(STUDENT_PROFILE.phone, 'wa')}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-rosebrand shadow-sm"
                    >
                      {copiedField === 'wa' ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copiedField === 'wa' ? 'Tersalin' : 'Salin'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <a
                      href={STUDENT_PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-xl border border-line/10 bg-surface-soft px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-rosebrand hover:text-rosebrand"
                    >
                      <span className="inline-flex items-center gap-2">
                        <LinkedinLogo size={17} weight="duotone" className="text-rosebrand" aria-hidden="true" />
                        LinkedIn
                      </span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                    <a
                      href={STUDENT_PROFILE.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between rounded-xl border border-line/10 bg-surface-soft px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-rosebrand hover:text-rosebrand"
                    >
                      <span className="inline-flex items-center gap-2">
                        <GithubLogo size={17} weight="duotone" className="text-rosebrand" aria-hidden="true" />
                        GitHub
                      </span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Buku Tamu / Komentar */}
            <div className="studio-card flex flex-col justify-between p-7 sm:p-8 lg:col-span-6">
              <div>
                <div className="flex items-center justify-between gap-2 border-b border-line/10 pb-4">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-rosebrand">
                    <ChatCircleText size={17} weight="duotone" aria-hidden="true" />
                    <span>Buku Tamu &amp; Komentar</span>
                  </div>
                  <span className="rounded-full bg-rosebrand-soft px-3 py-0.5 text-xs font-semibold text-rosebrand">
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
                      className="min-h-[42px] rounded-xl border border-line/15 bg-surface-soft px-3.5 text-sm text-ink placeholder:text-ink-subtle focus:border-rosebrand focus:outline-none"
                    />
                    <input
                      type="text"
                      value={guestOrg}
                      onChange={(e) => setGuestOrg(e.target.value)}
                      placeholder="Kampus / Instansi (opsional)"
                      aria-label="Kampus atau instansi"
                      className="min-h-[42px] rounded-xl border border-line/15 bg-surface-soft px-3.5 text-sm text-ink placeholder:text-ink-subtle focus:border-rosebrand focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={2}
                    required
                    value={guestText}
                    onChange={(e) => setGuestText(e.target.value)}
                    placeholder="Tulis kesan, pesan, atau masukan di sini..."
                    aria-label="Pesan buku tamu"
                    className="w-full rounded-xl border border-line/15 bg-surface-soft px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle focus:border-rosebrand focus:outline-none"
                  />
                  <button type="submit" className="btn-studio-secondary w-full">
                    <span>Kirim ke Buku Tamu</span>
                  </button>
                </form>

                {/* Scrollable Visitor Notes Feed */}
                <div className="mt-6 max-h-[300px] space-y-3 overflow-y-auto pr-1">
                  {notes.map((note) => (
                    <div
                      key={note.id}
                      className="rounded-2xl border border-line/10 bg-surface-soft p-4"
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="font-display text-base font-medium text-ink">
                          {note.author}
                        </p>
                        <span className="text-[11px] text-ink-subtle">{note.date}</span>
                      </div>
                      <p className="text-xs font-medium text-rosebrand">{note.affiliation}</p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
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

      {/* OFFICIAL STUDENT FOOTER */}
      <footer className="relative overflow-hidden bg-surface-soft/75 pb-10 pt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1 select-none overflow-hidden text-center font-display text-[13vw] italic leading-none text-ink/[0.03]"
        >
          Nada Salsabilah
        </div>

        <div className="studio-wrap relative z-10 flex flex-col items-center justify-between gap-5 border-t border-line/10 pt-8 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <VaultSigil className="h-6 w-6 text-rosebrand" />
            <span className="text-xs font-medium text-ink-muted">
              © {new Date().getFullYear()} {STUDENT_PROFILE.fullName} · S1 Sistem Informasi ·{' '}
              {STUDENT_PROFILE.university}
            </span>
          </div>

          <button
            type="button"
            onClick={onReturnToCodex}
            className="inline-flex items-center gap-2 rounded-full border border-line/15 bg-surface px-4 py-2 text-xs font-semibold text-rosebrand transition-colors hover:border-rosebrand"
          >
            <Key size={14} weight="duotone" aria-hidden="true" />
            <span>Kembali ke Buku 3D</span>
          </button>
        </div>
      </footer>
    </>
  );
}
