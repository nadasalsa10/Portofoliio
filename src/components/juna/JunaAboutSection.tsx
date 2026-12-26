import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  BookOpenText,
  Check,
  Copy,
  EnvelopeSimple,
  GithubLogo,
  GraduationCap,
  LinkedinLogo,
  MapPin,
  Sparkle,
  Student,
  WhatsappLogo,
} from '@phosphor-icons/react';
import type { Lang } from '../../data/junaI18n';
import { NADA_INFO } from '../../data/junaPortfolio';
import { VariableHoverText } from './VariableHoverText';

interface JunaAboutSectionProps {
  lang: Lang;
  tone: 'pink' | 'light';
}

/**
 * Original Editorial About Me section (#about) placed right BEFORE Projects (#work):
 * Inspired by warm personal studio profiles while staying 100% cohesive with Nada's
 * Geist Mono + Velvet Pink / Light Blush design language:
 * - Signature variable-hover Geist Mono display statement
 * - Left: Interactive magnetic-tilt studio portrait card with smooth Profile / Milestones glass drawer
 * - Right: Frosted bio narrative + 2x2 quick-fact tiles + signature .jk-go CTA, Copy Email & socials
 */
export function JunaAboutSection({ lang, tone }: JunaAboutSectionProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [inView, setInView] = useState(false);
  const [tilt, setTilt] = useState<{ rx: number; ry: number; active: boolean }>({
    rx: 0,
    ry: 0,
    active: false,
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const isId = lang === 'id';
  const isLight = tone === 'light';

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCardMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 8, active: true });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(NADA_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${NADA_INFO.email}`;
    }
  };

  const jumpToWork = () => {
    document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
  };

  const factCards = [
    {
      icon: <GraduationCap size={17} weight="duotone" aria-hidden="true" />,
      label: isId ? 'Kampus' : 'University',
      title: 'UMDP Palembang',
      sub: isId ? 'S1 Sistem Informasi' : 'Information Systems',
      accent: '#f472b6',
    },
    {
      icon: <Student size={17} weight="duotone" aria-hidden="true" />,
      label: isId ? 'Akademik' : 'Academic',
      title: isId ? 'IPK 3,55 / 4,00' : 'GPA 3.55 / 4.00',
      sub: 'Semester 5',
      accent: '#c084fc',
    },
    {
      icon: <Sparkle size={17} weight="duotone" aria-hidden="true" />,
      label: isId ? 'Fokus Utama' : 'Core Craft',
      title: 'UI/UX & Web',
      sub: 'Figma · Dashboard · React',
      accent: '#38bdf8',
    },
    {
      icon: <BookOpenText size={17} weight="duotone" aria-hidden="true" />,
      label: isId ? 'Publikasi' : 'Research',
      title: 'DOI 10.35957',
      sub: 'MDP Student Conf.',
      accent: '#34d399',
    },
  ];

  const milestones = [
    {
      year: '2026',
      title: isId ? 'Kerja Praktik UI/UX · CV Xentra' : 'UI/UX Intern · CV Xentra',
      desc: isId
        ? 'Merancang sistem manajemen stok gudang end-to-end & monitoring owner.'
        : 'Designed end-to-end warehouse stock dashboard & owner monitoring.',
    },
    {
      year: '2026',
      title: isId ? 'Publikasi Riset · Museum Al-Qur’an Akbar' : 'Published Paper · Museum Al-Qur’an Akbar',
      desc: isId
        ? 'Website pariwisata & pemesanan tiket QRIS (MDP Student Conference 5(2)).'
        : 'Digital tourism & QRIS ticketing web platform (MDP Student Conf. 5(2)).',
    },
    {
      year: '2025',
      title: isId ? 'Tim Kreatif · UKM Sendrata UMDP' : 'Creative Lead · UKM Sendrata UMDP',
      desc: isId
        ? 'Memimpin arahan visual, kampanye digital, dan dokumentasi kreatif kampus.'
        : 'Leading visual direction, digital campaigns, and campus showcase media.',
    },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-20 overflow-hidden px-5 py-20 sm:px-8 lg:px-14 lg:py-28"
      style={{ background: 'var(--screen-gradient)' }}
    >
      {/* Subtle Ambient Soft-Rose Glow Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full blur-3xl"
        style={{
          background: isLight
            ? 'radial-gradient(circle, rgba(244, 114, 182, 0.2), transparent 70%)'
            : 'radial-gradient(circle, rgba(255, 166, 211, 0.14), transparent 70%)',
        }}
      />

      <div
        className="relative z-10 mx-auto max-w-[1320px] transition-all duration-700 ease-out"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translate3d(0, 0, 0)' : 'translate3d(0, 26px, 0)',
        }}
      >
        {/* ================= TOP EDITORIAL INTRO HEADER ================= */}
        <div className="max-w-[920px]">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--line)] bg-[var(--glass-surface)] px-3.5 py-1.5 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
              {isId
                ? 'Tentang Saya · Terbuka untuk Magang & Kolaborasi'
                : 'About Me · Open for Internships & Collaboration'}
            </span>
          </div>

          <h2 className="jk-mono mt-5 text-[clamp(30px,4.3vw,60px)] leading-[1.08] tracking-[-0.055em] text-[var(--ink)]">
            <VariableHoverText
              text={isId ? 'Halo, saya Nada Salsabilah.' : 'Hi, I’m Nada Salsabilah.'}
              radius={220}
              maxWeight={700}
              maxScaleX={1.04}
            />
          </h2>
          <p className="mt-2.5 text-[clamp(18px,2vw,24px)] font-light leading-[1.4] tracking-[-0.02em] text-[var(--muted)]">
            {isId
              ? 'Merancang antarmuka yang tenang, jelas, dan membangunnya menjadi produk web yang terasa ringan dipakai.'
              : 'Designing calm, clear interfaces and turning them into web experiences that feel effortless to use.'}
          </p>
        </div>

        {/* ================= 12-COLUMN EDITORIAL BENTO SPLIT ================= */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-7 lg:grid-cols-12 lg:gap-8">
          {/* LEFT (5 cols): Interactive Magnetic-Tilt Studio Portrait + Slide-Up Milestones Drawer */}
          <div className="lg:col-span-5">
            <div
              onMouseMove={handleCardMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0, active: false })}
              className="relative flex h-full min-h-[450px] flex-col justify-between overflow-hidden rounded-[30px] border transition-transform duration-300 ease-out"
              style={{
                borderColor: 'var(--line)',
                background: isLight
                  ? 'linear-gradient(155deg, rgba(255,255,255,0.92) 0%, #ffe1ef 54%, #f7bdd8 100%)'
                  : 'linear-gradient(155deg, rgba(96, 26, 63, 0.85) 0%, rgba(56, 13, 36, 0.92) 55%, rgba(28, 6, 18, 0.98) 100%)',
                boxShadow: isLight
                  ? '0 26px 60px -24px rgba(157, 45, 98, 0.24)'
                  : '0 30px 68px -24px rgba(14, 2, 10, 0.68)',
                transform: tilt.active
                  ? `perspective(950px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`
                  : 'perspective(950px) rotateX(0deg) rotateY(0deg)',
              }}
            >
              {/* Soft Studio Radial Backlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-10 mx-auto h-64 w-64 rounded-full blur-3xl"
                style={{
                  background: isLight
                    ? 'radial-gradient(circle, rgba(255,255,255,0.85), transparent 72%)'
                    : 'radial-gradient(circle, rgba(255,170,214,0.34), transparent 72%)',
                }}
              />

              {/* Top Bar Inside Card: Location + Mode Toggle */}
              <div className="relative z-20 flex items-center justify-between gap-2 p-5">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12px] font-medium backdrop-blur-md"
                  style={{
                    background: isLight
                      ? 'rgba(255, 255, 255, 0.78)'
                      : 'rgba(26, 6, 17, 0.56)',
                    borderColor: 'var(--line)',
                    color: 'var(--ink)',
                  }}
                >
                  <MapPin size={13} weight="duotone" aria-hidden="true" />
                  <span>Palembang, ID</span>
                </span>

                {/* Clean 2-Tab Studio Switcher: Portrait | Highlights */}
                <div
                  className="inline-flex items-center rounded-full border p-0.5 backdrop-blur-md"
                  style={{
                    background: isLight
                      ? 'rgba(255, 255, 255, 0.78)'
                      : 'rgba(26, 6, 17, 0.58)',
                    borderColor: 'var(--line)',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="rounded-full px-3 py-1 text-[11.5px] font-medium transition-colors"
                    style={{
                      background: !drawerOpen
                        ? isLight
                          ? '#d43279'
                          : 'var(--accent)'
                        : 'transparent',
                      color: !drawerOpen
                        ? isLight
                          ? '#ffffff'
                          : 'var(--accent-text)'
                        : 'var(--muted)',
                    }}
                  >
                    {isId ? 'Profil' : 'Portrait'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(true)}
                    className="rounded-full px-3 py-1 text-[11.5px] font-medium transition-colors"
                    style={{
                      background: drawerOpen
                        ? isLight
                          ? '#d43279'
                          : 'var(--accent)'
                        : 'transparent',
                      color: drawerOpen
                        ? isLight
                          ? '#ffffff'
                          : 'var(--accent-text)'
                        : 'var(--muted)',
                    }}
                  >
                    {isId ? 'Jejak' : 'Milestones'}
                  </button>
                </div>
              </div>

              {/* HD Memoji Portrait Visual */}
              <div className="relative z-10 flex flex-1 items-end justify-center px-4 pt-2">
                <img
                  src="/images/juna/avatar_nada_memoji_hd.png"
                  alt="Nada Salsabilah studio portrait"
                  className="max-h-[340px] w-auto object-contain transition-all duration-500"
                  style={{
                    transform: drawerOpen
                      ? 'scale(0.92) translateY(-10px)'
                      : 'scale(1) translateY(0px)',
                    opacity: drawerOpen ? 0.22 : 1,
                    filter: drawerOpen ? 'blur(3px)' : 'none',
                  }}
                />
              </div>

              {/* Portrait Bottom Caption (visible when drawer closed) */}
              <div
                className="relative z-20 px-6 pb-6 pt-8 transition-opacity duration-300"
                style={{
                  opacity: drawerOpen ? 0 : 1,
                  pointerEvents: drawerOpen ? 'none' : 'auto',
                  background: isLight
                    ? 'linear-gradient(to top, rgba(64, 15, 42, 0.88) 0%, rgba(64, 15, 42, 0.45) 60%, transparent 100%)'
                    : 'linear-gradient(to top, rgba(22, 4, 14, 0.92) 0%, rgba(22, 4, 14, 0.48) 62%, transparent 100%)',
                }}
              >
                <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-pink-200/90">
                  S1 SISTEM INFORMASI · UMDP
                </p>
                <p className="mt-1 text-[23px] font-semibold tracking-[-0.025em] text-white">
                  {NADA_INFO.fullName}
                </p>
                <p className="mt-0.5 text-[13.5px] text-pink-100/80">
                  {isId ? 'UI/UX Designer & Pengembang Web' : 'UI/UX Designer & Web Developer'}
                </p>
              </div>

              {/* Interactive Frosted Milestones Sheet (slides up smoothly on "Milestones" tab) */}
              <div
                aria-hidden={!drawerOpen}
                className="absolute inset-x-3 bottom-3 top-[68px] z-30 flex flex-col justify-between rounded-[22px] border p-5 backdrop-blur-xl transition-all duration-500 ease-out"
                style={{
                  background: isLight
                    ? 'rgba(255, 250, 253, 0.94)'
                    : 'rgba(38, 9, 24, 0.92)',
                  borderColor: 'var(--line)',
                  opacity: drawerOpen ? 1 : 0,
                  transform: drawerOpen
                    ? 'translate3d(0, 0, 0)'
                    : 'translate3d(0, 26px, 0)',
                  pointerEvents: drawerOpen ? 'auto' : 'none',
                }}
              >
                <div className="space-y-3">
                  <p
                    className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em]"
                    style={{ color: isLight ? '#d43279' : 'var(--accent)' }}
                  >
                    {isId ? 'RINGKASAN PENGALAMAN' : 'RECENT MILESTONES'}
                  </p>
                  {milestones.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border p-3.5"
                      style={{
                        borderColor: 'var(--line)',
                        background: isLight
                          ? 'rgba(255, 255, 255, 0.85)'
                          : 'rgba(255, 225, 238, 0.05)',
                      }}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[13.5px] font-semibold text-[var(--ink)]">
                          {item.title}
                        </p>
                        <span className="font-mono text-[11px] text-[var(--muted)]">
                          {item.year}
                        </span>
                      </div>
                      <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--muted)]">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="pt-2 text-center font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  {isId ? 'Pilih tab Profil untuk kembali' : 'Switch to Portrait to return'}
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT (7 cols): Frosted Narrative Card + 2x2 Fact Bento + Unified Action Bar */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-7">
            {/* Frosted Editorial Story Card with Subtle Rose Top Accent Hairline */}
            <div
              className="relative overflow-hidden rounded-[28px] border p-6 sm:p-8"
              style={{
                background: isLight
                  ? 'rgba(255, 255, 255, 0.9)'
                  : 'rgba(54, 13, 35, 0.62)',
                borderColor: 'var(--line)',
                boxShadow: isLight
                  ? '0 22px 52px -24px rgba(157, 45, 98, 0.14)'
                  : '0 26px 60px -24px rgba(18, 3, 12, 0.5)',
                backdropFilter: 'blur(18px)',
              }}
            >
              {/* Delicate pink-pearl top accent shimmer line */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px]"
                style={{
                  background: isLight
                    ? 'linear-gradient(90deg, transparent, #e13b84, #f9a8d4, transparent)'
                    : 'linear-gradient(90deg, transparent, #ffc2de, #f472b6, transparent)',
                }}
              />

              <div className="space-y-4 text-[16px] leading-[1.72] text-[var(--muted)] sm:text-[16.5px]">
                {isId ? (
                  <>
                    <p>
                      Saya mahasiswi <strong className="font-semibold text-[var(--ink)]">S1 Sistem Informasi semester 5</strong> di{' '}
                      <strong className="font-semibold text-[var(--ink)]">Universitas Multi Data Palembang (UMDP)</strong> dengan fokus pada{' '}
                      <strong className="font-semibold text-[var(--ink)]">UI/UX Design</strong> dan{' '}
                      <strong className="font-semibold text-[var(--ink)]">Web Development</strong>. Saya menikmati proses mengubah kebutuhan bisnis yang kompleks menjadi alur antarmuka yang rapi, responsif, dan mudah dipahami.
                    </p>
                    <p>
                      Melalui kerja praktik di <strong className="font-semibold text-[var(--ink)]">CV Xentra</strong>, publikasi ilmiah sistem wisata QRIS <strong className="font-semibold text-[var(--ink)]">Museum Al-Qur’an Akbar</strong>, aplikasi budaya <strong className="font-semibold text-[var(--ink)]">NUSALEKA</strong>, serta tim kreatif <strong className="font-semibold text-[var(--ink)]">UKM Sendrata</strong>, saya terbiasa bekerja mulai dari riset pengguna, wireframe Figma, hingga implementasi antarmuka dan API.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      I’m a 5th-semester <strong className="font-semibold text-[var(--ink)]">Information Systems</strong> student at{' '}
                      <strong className="font-semibold text-[var(--ink)]">Universitas Multi Data Palembang (UMDP)</strong> focusing on{' '}
                      <strong className="font-semibold text-[var(--ink)]">UI/UX Design</strong> and{' '}
                      <strong className="font-semibold text-[var(--ink)]">Web Development</strong>. I love turning real operational needs into structured, responsive interfaces that feel clear from the very first click.
                    </p>
                    <p>
                      Across my warehouse dashboard internship at <strong className="font-semibold text-[var(--ink)]">CV Xentra</strong>, published QRIS tourism research for <strong className="font-semibold text-[var(--ink)]">Museum Al-Qur’an Akbar</strong>, the <strong className="font-semibold text-[var(--ink)]">NUSALEKA</strong> mobile app, and creative leadership at <strong className="font-semibold text-[var(--ink)]">UKM Sendrata</strong>, I work smoothly from user flows and Figma prototypes to clean frontend &amp; API integration.
                    </p>
                  </>
                )}
              </div>
            </div>

            {/* 2x2 Quick-Facts Bento Tiles */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {factCards.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-center gap-3.5 rounded-2xl border px-4 py-4 transition-transform duration-200 hover:-translate-y-0.5"
                  style={{
                    background: isLight
                      ? 'rgba(255, 255, 255, 0.88)'
                      : 'rgba(54, 13, 35, 0.52)',
                    borderColor: 'var(--line)',
                    backdropFilter: 'blur(14px)',
                  }}
                >
                  <span
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      background: isLight ? '#2a0f1f' : '#260918',
                      color: fact.accent,
                    }}
                  >
                    {fact.icon}
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
                      {fact.label}
                    </p>
                    <p className="truncate text-[15px] font-semibold text-[var(--ink)]">
                      {fact.title}
                    </p>
                    <p className="truncate text-[12px] text-[var(--muted)]">{fact.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Action Bar: Signature .jk-go Button + Copy Email + Circular Social Links */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <button type="button" onClick={jumpToWork} className="jk-go">
                  <span className="jk-go-track">
                    <span>{isId ? 'Lihat proyek' : 'See projects'}</span>
                    <span aria-hidden="true">{isId ? 'Lihat proyek' : 'See projects'}</span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex h-12 items-center gap-2 rounded-lg border px-4 text-[14px] font-medium text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5"
                  style={{
                    background: isLight
                      ? 'rgba(255, 255, 255, 0.9)'
                      : 'rgba(255, 225, 238, 0.08)',
                    borderColor: 'var(--line)',
                  }}
                >
                  {copied ? (
                    <>
                      <Check size={16} weight="bold" className="text-emerald-500" aria-hidden="true" />
                      <span>{isId ? 'Email Tersalin' : 'Email Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy size={16} weight="regular" aria-hidden="true" />
                      <span>{isId ? 'Salin Email' : 'Copy Email'}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2">
                {[
                  {
                    href: NADA_INFO.githubUrl,
                    label: 'GitHub',
                    icon: <GithubLogo size={18} weight="regular" aria-hidden="true" />,
                  },
                  {
                    href: NADA_INFO.linkedinUrl,
                    label: 'LinkedIn',
                    icon: <LinkedinLogo size={18} weight="regular" aria-hidden="true" />,
                  },
                  {
                    href: NADA_INFO.whatsappUrl,
                    label: 'WhatsApp',
                    icon: <WhatsappLogo size={18} weight="regular" aria-hidden="true" />,
                  },
                  {
                    href: `mailto:${NADA_INFO.email}`,
                    label: 'Email',
                    icon: <EnvelopeSimple size={18} weight="regular" aria-hidden="true" />,
                  },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
                    style={{
                      background: isLight
                        ? 'rgba(255, 255, 255, 0.9)'
                        : 'rgba(255, 225, 238, 0.08)',
                      borderColor: 'var(--line)',
                    }}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
