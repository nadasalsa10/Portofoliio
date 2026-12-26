import { ArrowUpRight, Code, FolderSimple, Stack } from '@phosphor-icons/react';
import type { FolderCopyItem, PortfolioCopy } from '../../data/junaI18n';

interface InteractiveFolderDeckProps {
  copy: PortfolioCopy['folders'];
  onJumpToWork: () => void;
}

/**
 * Floating 3D Peeking Glassmorphic Folder Cards supporting EN & ID language switch
 */
export function InteractiveFolderDeck({ copy, onJumpToWork }: InteractiveFolderDeckProps) {
  const handleSelect = (href: string) => {
    if (href === '#work') {
      onJumpToWork();
      return;
    }
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const renderIcon = (kind: FolderCopyItem['icon']) => {
    if (kind === 'folder') return <FolderSimple size={20} weight="duotone" aria-hidden="true" />;
    if (kind === 'layers') return <Stack size={20} weight="duotone" aria-hidden="true" />;
    return <Code size={20} weight="bold" aria-hidden="true" />;
  };

  return (
    <div className="mx-auto mt-8 w-full max-w-[1060px] sm:mt-10">
      <div className="mb-6 text-center">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--accent)]">
          {copy.eyebrow}
        </p>
        <p className="mt-1.5 text-[13.5px] text-[var(--muted)] sm:text-[14.5px]">
          {copy.hint}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-8">
        {copy.items.map((folder, idx) => (
          <div key={folder.id} className="relative flex flex-col items-center pb-5">
            <button
              type="button"
              onClick={() => handleSelect(folder.targetHref)}
              className={`jk-folder-float-${idx} group relative flex w-full flex-col text-left will-change-transform focus-visible:outline-none`}
            >
              {/* Top-Left Folder Tab */}
              <div
                aria-hidden="true"
                className="h-[22px] w-[94px] rounded-t-[13px] border border-b-0 transition-all duration-300 group-hover:brightness-110"
                style={{
                  background: folder.accentSoft,
                  borderColor: `${folder.accent}66`,
                }}
              />

              {/* Back Folder Body + 3 Stacked Peeking White Paper Cards */}
              <div
                className="relative h-[196px] w-full overflow-visible rounded-[20px] rounded-tl-none border transition-transform duration-300 group-hover:-translate-y-2 group-hover:scale-[1.02]"
                style={{
                  background: `linear-gradient(180deg, ${folder.accentSoft} 0%, var(--glass-surface) 100%)`,
                  borderColor: `${folder.accent}48`,
                  boxShadow: '0 22px 48px -18px rgba(34, 6, 21, 0.34)',
                }}
              >
                {/* Back Paper Card (#3) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[10%] right-[8%] top-[10px] h-[94px] rounded-[13px] bg-white/85 px-4 pt-3 shadow-sm transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:rotate(4deg)] group-hover:[transform:translateY(-22px)_rotate(7.5deg)]"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em]"
                      style={{ color: folder.accent }}
                    >
                      {folder.cards[2]}
                    </span>
                    <span className="h-2 w-2 rounded-full" style={{ background: folder.accent }} />
                  </div>
                </div>

                {/* Middle Paper Card (#2) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[8%] right-[10%] top-[14px] h-[96px] rounded-[13px] bg-white/92 px-4 pt-3 shadow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:rotate(1.2deg)] group-hover:[transform:translateY(-30px)_rotate(1.5deg)]"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.12em]"
                      style={{ color: folder.accent }}
                    >
                      {folder.cards[1]}
                    </span>
                    <span className="h-2 w-2 rounded-full" style={{ background: folder.accent }} />
                  </div>
                </div>

                {/* Front Paper Card (#1) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[6.5%] right-[12%] top-[18px] h-[98px] rounded-[13px] bg-white px-4 pt-3 shadow-[0_8px_22px_rgba(34,6,21,0.16)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [transform:rotate(-2.8deg)] group-hover:[transform:translateY(-18px)_rotate(-5.5deg)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="truncate font-mono text-[10px] font-semibold uppercase tracking-[0.12em]"
                      style={{ color: folder.accent }}
                    >
                      {folder.cards[0]}
                    </span>
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: folder.accent }} />
                  </div>
                </div>

                {/* Frosted Glass Front Pocket */}
                <div
                  className="absolute inset-x-0 bottom-0 z-10 flex h-[138px] flex-col justify-between rounded-[20px] border-t px-5 py-4 backdrop-blur-xl transition-all duration-300"
                  style={{
                    background: 'var(--folder-pocket)',
                    borderColor: 'var(--folder-rim)',
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-[12px] text-white shadow-sm transition-transform duration-300 group-hover:scale-105"
                      style={{ background: folder.accent }}
                    >
                      {renderIcon(folder.icon)}
                    </span>

                    <ArrowUpRight
                      size={18}
                      weight="regular"
                      className="text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--ink)]"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-sans text-[30px] font-bold leading-none tracking-[-0.03em] text-[var(--ink)]">
                        {folder.count}
                      </span>
                      <span className="text-[15px] font-medium text-[var(--ink)]">
                        {folder.label}
                      </span>
                    </div>
                    <p className="mt-1.5 truncate text-[12.5px] text-[var(--muted)]">
                      {folder.itemsLine}
                    </p>
                  </div>
                </div>
              </div>
            </button>

            {/* Synced Ground Shadow */}
            <div
              aria-hidden="true"
              className={`jk-folder-shadow-${idx} pointer-events-none mt-4 h-3.5 w-[72%] rounded-full blur-md`}
              style={{
                background: 'radial-gradient(closest-side, rgba(40, 6, 24, 0.45), transparent 100%)',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
