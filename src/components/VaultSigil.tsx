import type { SVGProps } from 'react';

/** Minimal feminine editorial monogram mark for Nada Salsabilah */
export function VaultSigil(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <rect
        x="3.5"
        y="3.5"
        width="29"
        height="29"
        rx="10"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeOpacity="0.88"
      />
      <path
        d="M12.5 24.5V11.5L23.5 24.5V11.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="7.5" r="1.15" fill="currentColor" opacity="0.7" />
    </svg>
  );
}
