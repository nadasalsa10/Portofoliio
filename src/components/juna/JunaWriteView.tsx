import { useState, type FormEvent } from 'react';
import { Check } from '@phosphor-icons/react';
import { NADA_INFO } from '../../data/junaPortfolio';
import { JunaAvatarRig } from './JunaAvatarRig';

interface JunaWriteViewProps {
  onBackHome: () => void;
}

/**
 * Exact Juna `#write` Interactive Contact View (screenshot steps/130):
 * - Smooth curtain-wipe SPA arrival
 * - Left: Large Geist Mono Mad-Libs conversational sentence form with underline inline inputs/selects
 * - Right: 3D Avatar holding smartphone displaying "Hello?"
 */
export function JunaWriteView({ onBackHome }: JunaWriteViewProps) {
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [need, setNeed] = useState('a UI/UX design');
  const [timeline, setTimeline] = useState('this month');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSent(true);
  };

  return (
    <div
      className="jk-curtain-enter relative z-20 flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pb-8 pt-24 sm:px-8 lg:px-14"
      style={{ background: 'var(--bg-gradient)' }}
    >
      <div className="mx-auto my-auto grid w-full max-w-[1380px] grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left: Conversational Mad-Libs Sentence Form */}
        <div className="lg:col-span-7">
          {sent ? (
            <div className="space-y-6 py-8">
              <span
                className="inline-flex h-12 w-12 items-center justify-center rounded-full"
                style={{ background: 'var(--accent)', color: 'var(--accent-text)' }}
              >
                <Check size={24} weight="bold" aria-hidden="true" />
              </span>
              <h1 className="jk-mono text-[clamp(32px,4.2vw,58px)] text-[var(--ink)]">
                Message sent to Nada.
              </h1>
              <p className="max-w-xl text-[17px] leading-relaxed text-[var(--muted)]">
                Thank you, <strong className="text-[var(--ink)]">{name}</strong>! Your note about{' '}
                <strong className="text-[var(--ink)]">{need}</strong> ({timeline}) is ready — Nada
                will reply to <strong className="text-[var(--ink)]">{email}</strong> within two
                days.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setOrg('');
                    setEmail('');
                  }}
                  className="jk-cta"
                >
                  <span>Write another note</span>
                </button>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="jk-tone-btn h-11 px-5"
                >
                  Back to portfolio
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="jk-mono text-[clamp(22px,2.55vw,42px)] leading-[1.52] text-[var(--muted)]">
                <span>Hi Nada, I’m </span>
                <input
                  id="write-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="your name"
                  aria-label="Your name"
                  className="jk-madlib-input w-[9.5ch] sm:w-[11ch]"
                />
                <br />
                <span>and I’m from </span>
                <input
                  id="write-org"
                  name="organization"
                  type="text"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder="a studio, company"
                  aria-label="Your studio or company"
                  className="jk-madlib-input w-[14ch] sm:w-[17ch]"
                />
                <br />
                <span>I need </span>
                <select
                  id="write-need"
                  name="need"
                  value={need}
                  onChange={(e) => setNeed(e.target.value)}
                  aria-label="Project type"
                  className="jk-madlib-select cursor-pointer text-[var(--ink)]"
                >
                  <option value="a UI/UX design">a UI/UX design</option>
                  <option value="a web dashboard">a web dashboard</option>
                  <option value="an internship collab">an internship collab</option>
                  <option value="a mobile prototype">a mobile prototype</option>
                </select>
                <br />
                <span>and it should start </span>
                <select
                  id="write-timeline"
                  name="timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  aria-label="Preferred start timeline"
                  className="jk-madlib-select cursor-pointer text-[var(--ink)]"
                >
                  <option value="this month">this month</option>
                  <option value="next semester">next semester</option>
                  <option value="soon">soon</option>
                  <option value="when it’s good">when it’s good</option>
                </select>
                <span> .</span>
                <br />
                <span>Write back to </span>
                <input
                  id="write-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@mail.com"
                  aria-label="Your email address"
                  className="jk-madlib-input w-[13.5ch] sm:w-[16ch]"
                />
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <button type="submit" className="jk-cta">
                  <span>Send it to Nada</span>
                </button>
                <p className="text-[14px] text-[var(--muted)]">
                  I answer within two days. UMDP Semester 5 · Open for internship.
                </p>
              </div>
            </form>
          )}
        </div>

        {/* Right: 3D Avatar Holding Phone Reading "Hello?" */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <JunaAvatarRig
            sizeClassName="w-[min(82vw,540px)]"
            screenContent={
              <span className="jk-mono text-[clamp(10px,1.25vw,18px)] text-[var(--ink)]">
                Hello?
              </span>
            }
          />
        </div>
      </div>

      {/* Bottom-left Direct Verified Links */}
      <div className="mx-auto mt-10 flex w-full max-w-[1380px] flex-wrap items-center justify-between gap-4 text-[13.5px] text-[var(--muted)]">
        <div className="flex flex-wrap items-center gap-6">
          <a href={`mailto:${NADA_INFO.email}`} className="transition-colors hover:text-[var(--ink)]">
            {NADA_INFO.email}
          </a>
          <a
            href={NADA_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--ink)]"
          >
            WhatsApp
          </a>
          <a
            href={NADA_INFO.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--ink)]"
          >
            LinkedIn
          </a>
          <a
            href={NADA_INFO.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-[var(--ink)]"
          >
            GitHub
          </a>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="text-[var(--ink)] underline-offset-4 hover:underline"
        >
          ← Back to work
        </button>
      </div>
    </div>
  );
}
