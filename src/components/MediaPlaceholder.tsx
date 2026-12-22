import { Image as ImageIcon, User } from '@phosphor-icons/react';

interface MediaPlaceholderProps {
  src?: string | null;
  alt: string;
  positionLabel: string;
  description: string;
  ratioHint?: string;
  variant?: 'portrait' | 'landscape' | 'compact';
  className?: string;
}

/**
 * Clean editorial placeholder frame with explicit position label on its border.
 * Automatically swaps to the real <img> as soon as a photo/mockup URL is added.
 */
export function MediaPlaceholder({
  src,
  alt,
  positionLabel,
  description,
  ratioHint,
  variant = 'landscape',
  className = '',
}: MediaPlaceholderProps) {
  if (src) {
    return (
      <div className={`relative overflow-hidden rounded-[14px] border border-[var(--color-border)] ${className}`}>
        <img src={src} alt={alt} className="h-full w-full object-cover object-top" />
      </div>
    );
  }

  const Icon = variant === 'portrait' ? User : ImageIcon;

  return (
    <div className={`media-slot ${className}`}>
      {/* Border Position Label Pill */}
      <span className="absolute left-3.5 top-3 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-3 py-0.5 text-[10.5px] font-semibold tracking-[0.04em] text-[var(--color-accent)]">
        {positionLabel}
      </span>

      {ratioHint && (
        <span className="absolute right-3.5 top-3 rounded-full bg-[var(--color-surface)]/80 px-2.5 py-0.5 text-[10px] font-medium text-[var(--color-foreground-subtle)]">
          {ratioHint}
        </span>
      )}

      <div className="mt-5 flex flex-col items-center px-3">
        <div
          className={`flex items-center justify-center rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-accent)] ${
            variant === 'compact' ? 'h-10 w-10' : 'h-14 w-14'
          }`}
        >
          <Icon size={variant === 'compact' ? 18 : 24} weight="light" aria-hidden="true" />
        </div>
        <p
          className={`mt-3 font-medium text-[var(--color-foreground)] ${
            variant === 'compact' ? 'text-xs' : 'text-sm'
          }`}
        >
          {description}
        </p>
        {variant !== 'compact' && (
          <p className="mt-1 text-xs text-[var(--color-foreground-subtle)]">
            Siap diganti foto / mockup asli
          </p>
        )}
      </div>
    </div>
  );
}
