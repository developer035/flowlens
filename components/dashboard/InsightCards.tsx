'use client';

import { AIAnalysis } from '@/types';
import Badge from '@/components/ui/Badge';
import { LoadingInsightCard } from '@/components/ui/LoadingPulse';
import { AlertTriangle, CheckCircle, Lightbulb } from 'lucide-react';

interface InsightCardsProps {
  insights: AIAnalysis['insights'] | null;
  isLoading: boolean;
}

const ICON_MAP = {
  warning: <AlertTriangle size={16} color="var(--accent-amber)" />,
  success: <CheckCircle size={16} color="var(--accent-green)" />,
  tip: <Lightbulb size={16} color="var(--accent-blue)" />,
};

const BORDER_MAP = {
  warning: 'var(--accent-amber)',
  success: 'var(--accent-green)',
  tip: 'var(--accent-blue)',
};

export default function InsightCards({ insights, isLoading }: InsightCardsProps) {
  if (isLoading) {
    return (
      <div className="insights-grid">
        <LoadingInsightCard />
        <LoadingInsightCard />
        <LoadingInsightCard />
      </div>
    );
  }

  if (!insights || insights.length === 0) return null;

  return (
    <div className="insights-grid">
      {insights.map((insight, i) => (
        <div
          key={i}
          className="insight-card"
          style={{
            borderLeftColor: BORDER_MAP[insight.type],
            animationDelay: `${i * 150}ms`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
            {ICON_MAP[insight.type]}
            <p style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '13px',
              fontWeight: 500,
              color: 'var(--text-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
            }}>
              {insight.title}
            </p>
          </div>

          <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5, marginBottom: insight.saving ? '12px' : 0 }}>
            {insight.body}
          </p>

          {insight.saving && insight.saving > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '8px' }}>
              <Badge type={insight.type} label={`Save ₹${insight.saving.toLocaleString('en-IN')}/month`} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
