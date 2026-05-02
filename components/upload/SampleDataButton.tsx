'use client';

import { Zap } from 'lucide-react';

interface SampleDataButtonProps {
  onClick: () => void;
}

export default function SampleDataButton({ onClick }: SampleDataButtonProps) {
  return (
    <button
      id="sample-data-btn"
      onClick={onClick}
      className="btn-primary"
      style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '0 auto' }}
    >
      <Zap size={16} />
      Try with sample data →
    </button>
  );
}
