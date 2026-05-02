'use client';

interface LoadingPulseProps {
  width?: string;
  height?: string;
  className?: string;
}

export default function LoadingPulse({ width = '100%', height = '80px', className = '' }: LoadingPulseProps) {
  return (
    <div
      className={`loading-pulse ${className}`}
      style={{ width, height }}
    />
  );
}

export function LoadingCard() {
  return (
    <div className="card" style={{ padding: '24px' }}>
      <LoadingPulse height="12px" width="60%" className="mb-3" />
      <LoadingPulse height="36px" width="80%" className="mb-2" />
      <LoadingPulse height="12px" width="40%" />
    </div>
  );
}

export function LoadingInsightCard() {
  return (
    <div className="insight-card" style={{ borderLeftColor: 'var(--bg-hover)' }}>
      <LoadingPulse height="16px" width="50%" className="mb-3" />
      <LoadingPulse height="12px" width="100%" className="mb-2" />
      <LoadingPulse height="12px" width="75%" />
    </div>
  );
}
