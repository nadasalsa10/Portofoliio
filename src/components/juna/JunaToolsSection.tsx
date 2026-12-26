import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import {
  BracketsCurly,
  Browsers,
  ChartBar,
  Code,
  Database,
  DeviceMobile,
  FileCsv,
  FileDoc,
  FilePdf,
  FigmaLogo,
  FlowArrow,
  GitBranch,
  Key,
  Layout,
  PaintBrushBroad,
  Palette,
  PaperPlaneTilt,
  Sparkle,
  SquaresFour,
  UsersThree,
  Waves,
  Wind,
} from '@phosphor-icons/react';
import type { Lang } from '../../data/junaI18n';

type ToolCategory = 'all' | 'design' | 'web' | 'docs';
type ViewMode = 'stream' | 'grid';

interface ToolPillItem {
  id: string;
  name: string;
  roleEn: string;
  roleId: string;
  category: Exclude<ToolCategory, 'all'>;
  iconColor: string;
  iconKey:
    | 'figma'
    | 'canva'
    | 'drawio'
    | 'uiux'
    | 'dashboard'
    | 'mobile'
    | 'userflow'
    | 'wireframe'
    | 'prototype'
    | 'rest'
    | 'nosql'
    | 'jwt'
    | 'postman'
    | 'react'
    | 'tailwind'
    | 'git'
    | 'designdocs'
    | 'csv'
    | 'pdf'
    | 'team';
}

const TOOLS_DATA: ToolPillItem[] = [
  // Design & UI/UX (Verified CV)
  { id: 'figma', name: 'Figma', roleEn: 'UI & Prototyping', roleId: 'UI & Prototipe', category: 'design', iconColor: '#f472b6', iconKey: 'figma' },
  { id: 'canva', name: 'Canva', roleEn: 'Visual Design', roleId: 'Desain Visual', category: 'design', iconColor: '#38bdf8', iconKey: 'canva' },
  { id: 'drawio', name: 'draw.io', roleEn: 'Flow Diagrams', roleId: 'Diagram Alur', category: 'design', iconColor: '#fb923c', iconKey: 'drawio' },
  { id: 'uiux', name: 'UI/UX Design', roleEn: 'Core Discipline', roleId: 'Bidang Utama', category: 'design', iconColor: '#e879f9', iconKey: 'uiux' },
  { id: 'dashboard', name: 'Dashboard UI', roleEn: 'Admin Systems', roleId: 'Sistem Admin', category: 'design', iconColor: '#818cf8', iconKey: 'dashboard' },
  { id: 'mobile', name: 'Mobile UI', roleEn: 'App Screens', roleId: 'Layar Aplikasi', category: 'design', iconColor: '#34d399', iconKey: 'mobile' },
  { id: 'userflow', name: 'User Flow', roleEn: 'Information Arch', roleId: 'Arsitektur Alur', category: 'design', iconColor: '#facc15', iconKey: 'userflow' },
  { id: 'wireframe', name: 'Wireframing', roleEn: 'Low-Fi Structure', roleId: 'Struktur Awal', category: 'design', iconColor: '#a78bfa', iconKey: 'wireframe' },
  { id: 'prototype', name: 'Prototyping', roleEn: 'Interactive Flow', roleId: 'Alur Interaktif', category: 'design', iconColor: '#fb7185', iconKey: 'prototype' },

  // Web & API (Verified CV + Portfolio Stack)
  { id: 'rest', name: 'RESTful API', roleEn: 'Web Backend', roleId: 'Backend Web', category: 'web', iconColor: '#38bdf8', iconKey: 'rest' },
  { id: 'nosql', name: 'NoSQL Database', roleEn: 'Data Storage', roleId: 'Basis Data', category: 'web', iconColor: '#34d399', iconKey: 'nosql' },
  { id: 'jwt', name: 'JWT Auth', roleEn: 'Authentication', roleId: 'Autentikasi', category: 'web', iconColor: '#fbbf24', iconKey: 'jwt' },
  { id: 'postman', name: 'Postman', roleEn: 'API Testing', roleId: 'Pengujian API', category: 'web', iconColor: '#fb923c', iconKey: 'postman' },
  { id: 'react', name: 'React & Vite', roleEn: 'Frontend Web', roleId: 'Frontend Web', category: 'web', iconColor: '#60a5fa', iconKey: 'react' },
  { id: 'tailwind', name: 'Tailwind CSS', roleEn: 'UI Styling', roleId: 'Styling UI', category: 'web', iconColor: '#2dd4bf', iconKey: 'tailwind' },
  { id: 'git', name: 'Git & GitHub', roleEn: 'Version Control', roleId: 'Kontrol Versi', category: 'web', iconColor: '#f87171', iconKey: 'git' },

  // Docs & Collaboration (Verified CV)
  { id: 'designdocs', name: 'Design Docs', roleEn: 'Handoff Specs', roleId: 'Spesifikasi UI', category: 'docs', iconColor: '#c084fc', iconKey: 'designdocs' },
  { id: 'csv', name: 'Excel / CSV', roleEn: 'Data Workflows', roleId: 'Alur Data', category: 'docs', iconColor: '#4ade80', iconKey: 'csv' },
  { id: 'pdf', name: 'PDF Reporting', roleEn: 'System Reports', roleId: 'Laporan Sistem', category: 'docs', iconColor: '#fb7185', iconKey: 'pdf' },
  { id: 'team', name: 'Cross-Team', roleEn: 'Creative Lead', roleId: 'Kolaborasi Tim', category: 'docs', iconColor: '#f472b6', iconKey: 'team' },
];

// 3 curated alternating lanes for continuous kinetic flow
const STREAM_LANES: Array<{ items: ToolPillItem[]; direction: 'left' | 'right'; duration: string }> = [
  { items: TOOLS_DATA.slice(0, 7), direction: 'left', duration: '30s' },
  { items: TOOLS_DATA.slice(7, 14), direction: 'right', duration: '34s' },
  { items: TOOLS_DATA.slice(14, 20), direction: 'left', duration: '28s' },
];

function renderToolIcon(key: ToolPillItem['iconKey']) {
  const props = { size: 19, weight: 'duotone' as const, 'aria-hidden': true };
  switch (key) {
    case 'figma':
      return <FigmaLogo {...props} />;
    case 'canva':
      return <Palette {...props} />;
    case 'drawio':
      return <FlowArrow {...props} />;
    case 'uiux':
      return <Sparkle {...props} />;
    case 'dashboard':
      return <ChartBar {...props} />;
    case 'mobile':
      return <DeviceMobile {...props} />;
    case 'userflow':
      return <Browsers {...props} />;
    case 'wireframe':
      return <Layout {...props} />;
    case 'prototype':
      return <PaintBrushBroad {...props} />;
    case 'rest':
      return <BracketsCurly {...props} />;
    case 'nosql':
      return <Database {...props} />;
    case 'jwt':
      return <Key {...props} />;
    case 'postman':
      return <PaperPlaneTilt {...props} />;
    case 'react':
      return <Code {...props} />;
    case 'tailwind':
      return <Wind {...props} />;
    case 'git':
      return <GitBranch {...props} />;
    case 'designdocs':
      return <FileDoc {...props} />;
    case 'csv':
      return <FileCsv {...props} />;
    case 'pdf':
      return <FilePdf {...props} />;
    case 'team':
      return <UsersThree {...props} />;
  }
}

interface ToolPillCardProps {
  tool: ToolPillItem;
  isId: boolean;
  isLight: boolean;
  compactWidth?: boolean;
  staggerIndex?: number;
  floating?: boolean;
}

function ToolPillCard({
  tool,
  isId,
  isLight,
  compactWidth = false,
  staggerIndex,
  floating = false,
}: ToolPillCardProps) {
  const [hoverPos, setHoverPos] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setHoverPos({ x, y, active: true });
  };

  const tiltX = hoverPos.active ? (hoverPos.y - 50) * -0.14 : 0;
  const tiltY = hoverPos.active ? (hoverPos.x - 50) * 0.14 : 0;

  const wrapperClass = floating ? 'jk-tool-bob' : '';
  const wrapperStyle: CSSProperties | undefined =
    floating && typeof staggerIndex === 'number'
      ? { animationDelay: `${(staggerIndex % 5) * 0.35 + Math.floor(staggerIndex / 5) * 0.22}s` }
      : undefined;

  return (
    <div className={wrapperClass} style={wrapperStyle}>
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverPos((prev) => ({ ...prev, active: false }))}
        className={`jk-tool-card group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border px-4 py-3.5 transition-all duration-300 ${
          compactWidth ? 'w-[244px] shrink-0 sm:w-[258px]' : 'w-full'
        } ${typeof staggerIndex === 'number' ? 'jk-tool-pop' : ''}`}
        style={{
          background: isLight ? '#fdf7fa' : 'rgba(255, 228, 240, 0.075)',
          borderColor: hoverPos.active
            ? `${tool.iconColor}88`
            : isLight
              ? 'rgba(157, 45, 98, 0.14)'
              : 'rgba(255, 212, 232, 0.16)',
          transform: hoverPos.active
            ? `perspective(600px) translate3d(0, -4px, 0) rotateX(${tiltX.toFixed(2)}deg) rotateY(${tiltY.toFixed(2)}deg) scale(1.025)`
            : 'perspective(600px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale(1)',
          boxShadow: hoverPos.active
            ? isLight
              ? `0 16px 32px -14px ${tool.iconColor}66, 0 4px 12px -4px rgba(157, 45, 98, 0.12)`
              : `0 18px 36px -14px rgba(14, 2, 10, 0.72), 0 0 22px -6px ${tool.iconColor}55`
            : 'none',
          animationDelay: typeof staggerIndex === 'number' ? `${staggerIndex * 34}ms` : undefined,
        }}
      >
        {/* Cursor-following colored radial spotlight */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: hoverPos.active ? (isLight ? 0.18 : 0.24) : 0,
            background: `radial-gradient(140px circle at ${hoverPos.x}% ${hoverPos.y}%, ${tool.iconColor}, transparent 72%)`,
          }}
        />

        {/* Dark Rounded-Square Icon Tile Matching Reference */}
        <span
          className="jk-tool-icon-badge relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300"
          style={{
            background: isLight ? '#1f1021' : '#260918',
            color: tool.iconColor,
            boxShadow: hoverPos.active
              ? `0 0 18px -2px ${tool.iconColor}77, inset 0 0 0 1px ${tool.iconColor}55`
              : 'inset 0 0 0 1px rgba(255, 255, 255, 0.08)',
          }}
        >
          {renderToolIcon(tool.iconKey)}
        </span>

        <div className="relative z-10 min-w-0">
          <p className="truncate text-[14px] font-semibold leading-snug text-[var(--ink)]">
            {tool.name}
          </p>
          <p className="truncate text-[12px] text-[var(--muted)]">
            {isId ? tool.roleId : tool.roleEn}
          </p>
        </div>
      </div>
    </div>
  );
}

interface JunaToolsSectionProps {
  lang: Lang;
  tone: 'pink' | 'light';
}

/**
 * Kinetic Tech Stack & Tools Section modeled after the user's reference:
 * - Rounded elevated glass panel with drifting ambient glow & cursor spotlight
 * - Sliding liquid pill indicator across domain filters (All | UI/UX & Design | Web & API | Docs & Collab)
 * - Live Stream mode (3 alternating continuous infinite marquee lanes, pause-on-hover + 3D tilt + colored halo)
 *   plus Grid mode (staggered spring-pop reveal + gentle organic wave levitation)
 */
export function JunaToolsSection({ lang, tone }: JunaToolsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ToolCategory>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('stream');
  const [inView, setInView] = useState(false);
  const [panelSpot, setPanelSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const tabsWrapRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<ToolCategory, HTMLButtonElement | null>>({
    all: null,
    design: null,
    web: null,
    docs: null,
  });
  const [pillRect, setPillRect] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    ready: boolean;
  }>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
    ready: false,
  });

  const isId = lang === 'id';
  const isLight = tone === 'light';

  const categories: Array<{ id: ToolCategory; label: string }> = [
    { id: 'all', label: isId ? 'Semua' : 'All' },
    { id: 'design', label: isId ? 'UI/UX & Desain' : 'UI/UX & Design' },
    { id: 'web', label: 'Web & API' },
    { id: 'docs', label: isId ? 'Dokumentasi & Tim' : 'Docs & Collab' },
  ];

  // Scroll-triggered entrance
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
      { threshold: 0.14 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Measure active tab pill for smooth sliding indicator
  useLayoutEffect(() => {
    const updatePill = () => {
      const wrap = tabsWrapRef.current;
      const btn = tabRefs.current[activeCategory];
      if (!wrap || !btn) return;
      const wrapRect = wrap.getBoundingClientRect();
      const btnRect = btn.getBoundingClientRect();
      setPillRect({
        left: btnRect.left - wrapRect.left,
        top: btnRect.top - wrapRect.top,
        width: btnRect.width,
        height: btnRect.height,
        ready: true,
      });
    };

    updatePill();
    window.addEventListener('resize', updatePill);
    return () => window.removeEventListener('resize', updatePill);
  }, [activeCategory, lang]);

  const showStream = activeCategory === 'all' && viewMode === 'stream';
  const visibleTools =
    activeCategory === 'all'
      ? TOOLS_DATA
      : TOOLS_DATA.filter((tool) => tool.category === activeCategory);

  const handlePanelMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPanelSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <section
      ref={sectionRef}
      id="tools"
      className="relative z-20 px-5 py-20 sm:px-8 lg:px-14 lg:py-28"
      style={{ background: 'var(--screen-gradient)' }}
    >
      <div
        className="mx-auto max-w-[1380px] transition-all duration-700 ease-out"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translate3d(0, 0, 0)' : 'translate3d(0, 28px, 0)',
        }}
      >
        {/* Crisp Rounded Panel Matching Reference with Ambient Kinetic Glow */}
        <div
          onMouseMove={handlePanelMove}
          onMouseLeave={() => setPanelSpot((prev) => ({ ...prev, active: false }))}
          className="relative overflow-hidden rounded-[28px] border p-6 transition-colors duration-500 sm:p-9 lg:p-11"
          style={{
            background: isLight
              ? 'rgba(255, 255, 255, 0.94)'
              : 'rgba(54, 13, 35, 0.64)',
            borderColor: 'var(--line)',
            boxShadow: isLight
              ? '0 24px 64px -24px rgba(157, 45, 98, 0.16)'
              : '0 28px 72px -24px rgba(24, 4, 15, 0.55)',
            backdropFilter: 'blur(18px)',
          }}
        >
          {/* Ambient drifting rose-blush light orbs */}
          <div
            aria-hidden="true"
            className="jk-tools-orb-a pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full blur-3xl"
            style={{
              background: isLight
                ? 'radial-gradient(circle, rgba(244, 114, 182, 0.18), transparent 70%)'
                : 'radial-gradient(circle, rgba(255, 166, 211, 0.16), transparent 70%)',
            }}
          />
          <div
            aria-hidden="true"
            className="jk-tools-orb-b pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full blur-3xl"
            style={{
              background: isLight
                ? 'radial-gradient(circle, rgba(192, 132, 252, 0.15), transparent 70%)'
                : 'radial-gradient(circle, rgba(212, 50, 121, 0.2), transparent 70%)',
            }}
          />

          {/* Subtle panel-wide cursor aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              opacity: panelSpot.active ? 1 : 0,
              background: isLight
                ? `radial-gradient(420px circle at ${panelSpot.x}px ${panelSpot.y}px, rgba(236, 72, 153, 0.08), transparent 65%)`
                : `radial-gradient(460px circle at ${panelSpot.x}px ${panelSpot.y}px, rgba(255, 194, 222, 0.1), transparent 65%)`,
            }}
          />

          {/* Header Row: Left Eyebrow & Subtitle | Right Sliding Filter Pills + Stream/Grid Toggle */}
          <div className="relative z-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div>
              <p
                className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.2em]"
                style={{ color: isLight ? '#d43279' : 'var(--accent)' }}
              >
                {isId ? 'TEKNOLOGI & TOOLS' : 'TECH STACK & TOOLS'}
              </p>
              <p className="mt-1.5 text-[15px] text-[var(--muted)]">
                {isId
                  ? 'Filter tools berdasarkan bidang keahlian.'
                  : 'Filter tools by design & engineering domain.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Sliding Domain Filter Tabs */}
              <div
                ref={tabsWrapRef}
                role="tablist"
                aria-label={isId ? 'Filter kategori tools' : 'Filter tools category'}
                className="relative flex flex-wrap items-center gap-1.5 rounded-full border p-1"
                style={{
                  background: isLight ? '#fff5fa' : 'rgba(255, 225, 238, 0.05)',
                  borderColor: 'var(--line)',
                }}
              >
                {/* Sliding liquid active pill */}
                {pillRect.ready && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute rounded-full transition-all duration-300 ease-out"
                    style={{
                      left: `${pillRect.left}px`,
                      top: `${pillRect.top}px`,
                      width: `${pillRect.width}px`,
                      height: `${pillRect.height}px`,
                      background: isLight ? '#d43279' : 'var(--accent)',
                      boxShadow: isLight
                        ? '0 8px 20px -6px rgba(212, 50, 121, 0.48)'
                        : '0 8px 20px -6px rgba(255, 194, 222, 0.35)',
                    }}
                  />
                )}

                {categories.map((cat) => {
                  const selected = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      ref={(el) => {
                        tabRefs.current[cat.id] = el;
                      }}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveCategory(cat.id)}
                      className="relative z-10 min-h-[34px] rounded-full px-4 text-[13px] font-medium transition-colors duration-200"
                      style={{
                        color: selected
                          ? isLight
                            ? '#ffffff'
                            : 'var(--accent-text)'
                          : 'var(--muted)',
                      }}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {/* Stream / Grid Motion Toggle (visible when viewing All) */}
              {activeCategory === 'all' && (
                <button
                  type="button"
                  onClick={() => setViewMode((prev) => (prev === 'stream' ? 'grid' : 'stream'))}
                  aria-label={
                    viewMode === 'stream'
                      ? isId
                        ? 'Ubah ke tampilan Grid'
                        : 'Switch to Grid layout'
                      : isId
                        ? 'Ubah ke animasi Mengalir'
                        : 'Switch to Live Stream animation'
                  }
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border px-3.5 text-[12.5px] font-medium text-[var(--ink)] transition-all duration-200 hover:scale-[1.03]"
                  style={{
                    background: isLight ? '#fff8fb' : 'rgba(255, 225, 238, 0.08)',
                    borderColor: 'var(--line)',
                  }}
                >
                  {viewMode === 'stream' ? (
                    <>
                      <SquaresFour size={15} weight="duotone" aria-hidden="true" />
                      <span>Grid</span>
                    </>
                  ) : (
                    <>
                      <Waves size={15} weight="duotone" aria-hidden="true" />
                      <span>{isId ? 'Mengalir' : 'Motion'}</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>

          {/* Content Area: Continuous Alternating Kinetic Marquee OR Staggered Floating Grid */}
          {showStream ? (
            <div className="jk-tools-mask relative z-10 mt-8 space-y-3.5 overflow-hidden py-1.5">
              {STREAM_LANES.map((lane, laneIdx) => {
                const trackClass =
                  lane.direction === 'left'
                    ? 'jk-marquee-track-left'
                    : 'jk-marquee-track-right';

                return (
                  <div key={laneIdx} className="jk-marquee-lane overflow-hidden py-1">
                    <div
                      className={trackClass}
                      style={{ '--marquee-duration': lane.duration } as CSSProperties}
                    >
                      {[0, 1].map((dupIdx) => (
                        <div
                          key={dupIdx}
                          aria-hidden={dupIdx === 1}
                          className="flex shrink-0 items-center gap-3.5 pr-3.5"
                        >
                          {lane.items.map((tool) => (
                            <ToolPillCard
                              key={`${tool.id}-${dupIdx}`}
                              tool={tool}
                              isId={isId}
                              isLight={isLight}
                              compactWidth
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div
              key={`${activeCategory}-${viewMode}`}
              className="relative z-10 mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
            >
              {visibleTools.map((tool, index) => (
                <ToolPillCard
                  key={tool.id}
                  tool={tool}
                  isId={isId}
                  isLight={isLight}
                  staggerIndex={index}
                  floating
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
