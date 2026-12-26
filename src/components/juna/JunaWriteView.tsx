import { useEffect, useState, type FormEvent } from 'react';
import { Check } from '@phosphor-icons/react';
import type { PortfolioCopy } from '../../data/junaI18n';
import { NADA_INFO } from '../../data/junaPortfolio';
import { JunaAvatarRig } from './JunaAvatarRig';

interface JunaWriteViewProps {
  copy: PortfolioCopy['write'];
  onBackHome: () => void;
}

export function JunaWriteView({ copy, onBackHome }: JunaWriteViewProps) {
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [needIdx, setNeedIdx] = useState(0);
  const [timelineIdx, setTimelineIdx] = useState(0);
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const selectedNeed = copy.needOptions[needIdx] ?? copy.needOptions[0];
  const selectedTimeline = copy.timelineOptions[timelineIdx] ?? copy.timelineOptions[0];

  useEffect(() => {
    if (needIdx >= copy.needOptions.length) setNeedIdx(0);
    if (timelineIdx >= copy.timelineOptions.length) setTimelineIdx(0);
  }, [copy.needOptions.length, copy.timelineOptions.length, needIdx, timelineIdx]);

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
                {copy.sentTitle}
              </h1>
              <p className="max-w-xl text-[17px] leading-relaxed text-[var(--muted)]">
                {copy.sentBody(name, selectedNeed, selectedTimeline, email)}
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
                  <span>{copy.writeAnother}</span>
                </button>
                <button type="button" onClick={onBackHome} className="jk-tone-btn h-11 px-5">
                  {copy.backPortfolio}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="jk-mono text-[clamp(22px,2.55vw,42px)] leading-[1.52] text-[var(--muted)]">
                <span>{copy.hi}</span>
                <input
                  id="write-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.namePlaceholder}
                  aria-label={copy.namePlaceholder}
                  className="jk-madlib-input w-[9.5ch] sm:w-[11ch]"
                />
                <br />
                <span>{copy.from}</span>
                <input
                  id="write-org"
                  name="organization"
                  type="text"
                  value={org}
                  onChange={(e) => setOrg(e.target.value)}
                  placeholder={copy.orgPlaceholder}
                  aria-label={copy.orgPlaceholder}
                  className="jk-madlib-input w-[14ch] sm:w-[17ch]"
                />
                <br />
                <span>{copy.need}</span>
                <select
                  id="write-need"
                  name="need"
                  value={needIdx}
                  onChange={(e) => setNeedIdx(Number(e.target.value))}
                  aria-label="Project type"
                  className="jk-madlib-select cursor-pointer text-[var(--ink)]"
                >
                  {copy.needOptions.map((opt, idx) => (
                    <option key={opt} value={idx}>
                      {opt}
                    </option>
                  ))}
                </select>
                <br />
                <span>{copy.start}</span>
                <select
                  id="write-timeline"
                  name="timeline"
                  value={timelineIdx}
                  onChange={(e) => setTimelineIdx(Number(e.target.value))}
                  aria-label="Preferred start timeline"
                  className="jk-madlib-select cursor-pointer text-[var(--ink)]"
                >
                  {copy.timelineOptions.map((opt, idx) => (
                    <option key={opt} value={idx}>
                      {opt}
                    </option>
                  ))}
                </select>
                <span> .</span>
                <br />
                <span>{copy.writeBack}</span>
                <input
                  id="write-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={copy.emailPlaceholder}
                  aria-label={copy.emailPlaceholder}
                  className="jk-madlib-input w-[13.5ch] sm:w-[16ch]"
                />
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-5">
                <button type="submit" className="jk-cta">
                  <span>{copy.submit}</span>
                </button>
                <p className="text-[14px] text-[var(--muted)]">{copy.helper}</p>
              </div>
            </form>
          )}
        </div>

        {/* Right: 3D Avatar Holding Phone Reading "Hello?" / "Halo?" */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <JunaAvatarRig
            sizeClassName="w-[min(82vw,540px)]"
            screenContent={
              <span className="jk-mono text-[clamp(10px,1.25vw,18px)] text-[var(--ink)]">
                {copy.phoneHello}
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
          {copy.backToWork}
        </button>
      </div>
    </div>
  );
}
