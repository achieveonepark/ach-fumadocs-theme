import type { SVGProps } from 'react';

/** Achieveone 공통 로고 마크 (블루 'A'). */
export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      width={24}
      height={24}
      aria-hidden
      {...props}
    >
      <rect width="64" height="64" rx="12" fill="#1a1a2e" />
      <path
        d="M12 48 L32 16 L52 48"
        stroke="#5d9ecc"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M20 36 L44 36" stroke="#5d9ecc" strokeWidth="4" strokeLinecap="round" />
      <circle cx="32" cy="32" r="5" fill="#5d9ecc" opacity="0.3" />
    </svg>
  );
}
