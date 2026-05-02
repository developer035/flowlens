'use client';

type BadgeType = 'warning' | 'tip' | 'success' | 'info' | 'low' | 'medium' | 'high';

interface BadgeProps {
  type: BadgeType;
  label: string;
}

const TYPE_STYLES: Record<BadgeType, { bg: string; color: string }> = {
  warning: { bg: 'rgba(245,166,35,0.15)', color: 'var(--accent-amber)' },
  tip: { bg: 'rgba(74,158,255,0.15)', color: 'var(--accent-blue)' },
  success: { bg: 'rgba(0,255,148,0.15)', color: 'var(--accent-green)' },
  info: { bg: 'rgba(74,158,255,0.15)', color: 'var(--accent-blue)' },
  low: { bg: 'rgba(255,68,68,0.15)', color: 'var(--accent-red)' },
  medium: { bg: 'rgba(245,166,35,0.15)', color: 'var(--accent-amber)' },
  high: { bg: 'rgba(0,255,148,0.15)', color: 'var(--accent-green)' },
};

export default function Badge({ type, label }: BadgeProps) {
  const style = TYPE_STYLES[type] || TYPE_STYLES.info;
  return (
    <span
      style={{
        background: style.bg,
        color: style.color,
        fontFamily: 'var(--font-mono)',
        fontSize: '10px',
        fontWeight: 500,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        padding: '3px 8px',
        borderRadius: '2px',
        display: 'inline-block',
        border: `1px solid ${style.color}40`,
      }}
    >
      {label}
    </span>
  );
}
