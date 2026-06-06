import type { ReactNode } from 'react';

const BADGE_COLORS: Record<string, { bg: string; fg: string }> = {
  tip: { bg: 'rgba(34,197,94,0.15)', fg: '#16a34a' },
  note: { bg: 'rgba(59,130,246,0.15)', fg: '#2563eb' },
  info: { bg: 'rgba(59,130,246,0.15)', fg: '#2563eb' },
  caution: { bg: 'rgba(234,179,8,0.18)', fg: '#b45309' },
  warning: { bg: 'rgba(234,179,8,0.18)', fg: '#b45309' },
  danger: { bg: 'rgba(239,68,68,0.15)', fg: '#dc2626' },
  secondary: { bg: 'rgba(100,116,139,0.18)', fg: '#475569' },
};

/** Docusaurus 호환 Badge — changelog 등에서 사용. */
export function Badge({
  text,
  children,
  type = 'secondary',
}: {
  text?: string;
  children?: ReactNode;
  type?: string;
}) {
  const c = BADGE_COLORS[type] ?? BADGE_COLORS.secondary;
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '0.05rem 0.5rem',
        borderRadius: '9999px',
        fontSize: '0.72em',
        fontWeight: 600,
        verticalAlign: 'middle',
        background: c.bg,
        color: c.fg,
      }}
    >
      {text ?? children}
    </span>
  );
}

/** 공통 MDX 컴포넌트 맵 — 각 사이트의 getMDXComponents 에서 펼쳐 사용. */
export const mdxComponents = {
  Badge,
};
