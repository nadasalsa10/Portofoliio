import type { SVGProps } from 'react';

/** Architectural pediment & keyhole emblem inspired by Corvane Vault */
export function VaultSigil(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M5 13.5L18 5L31 13.5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="square"
      />
      <path
        d="M7.5 14V31H28.5V14"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.82"
      />
      <line
        x1="4.5"
        y1="31"
        x2="31.5"
        y2="31"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <circle cx="18" cy="19.5" r="2.8" fill="currentColor" />
      <path d="M16.4 21.4L15.3 27.5H20.7L19.6 21.4H16.4Z" fill="currentColor" />
    </svg>
  );
}
