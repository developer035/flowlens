'use client';

import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  glowAccent?: boolean;
}

export default function Card({ children, className = '', style, glowAccent = false }: CardProps) {
  return (
    <div
      className={`card ${glowAccent ? 'card-glow' : ''} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
