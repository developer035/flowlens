'use client';

import { AIAnalysis } from '@/types';
import Badge from '@/components/ui/Badge';
import CountUp from '@/components/ui/CountUp';
import { LoadingCard } from '@/components/ui/LoadingPulse';
import { Sparkles, TrendingDown } from 'lucide-react';

interface PredictionPanelProps {
  analysis: AIAnalysis | null;
  isLoading: boolean;
  simulatedPrediction?: number | null;
  simulatedSavingOpportunity?: number | null;
}

export default function PredictionPanel({ analysis, isLoading, simulatedPrediction = null, simulatedSavingOpportunity = null }: PredictionPanelProps) {
  if (isLoading) {
    return (
      <div className="prediction-panel">
        <div style={{ flex: 1 }}><LoadingCard /><div style={{ marginTop: 16 }}><LoadingCard /></div></div>
        <div style={{ flex: 1 }}><LoadingCard /></div>
      </div>
    );
  }

  if (!analysis) return null;

  const { prediction, spendingPersonality, savingOpportunity, insights } = analysis;

  const displayPrediction = simulatedPrediction ?? prediction.nextMonthTotal;
  const displaySavingOpportunity = simulatedSavingOpportunity ?? savingOpportunity;

  const savingBreakdown = insights
    .filter((i) => i.saving && i.saving > 0)
    .slice(0, 3);

  return (
    <div className="prediction-panel slide-in-right">
      {/* Left column */}
      <div style={{ flex: 1 }}>
        <p style={{
          fontFamily: 'var(--font-mono)',
          color: 'var(--accent-green)',
          fontSize: '11px',
          letterSpacing: '0.15em',
          textTransform: 'uppercase',
          marginBottom: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}>
          <Sparkles size={12} />
          Next Month Forecast
        </p>

          <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '48px',
          fontWeight: 700,
          color: 'var(--text-number)',
          lineHeight: 1,
          marginBottom: '12px',
        }}>
          ₹<CountUp end={displayPrediction} duration={1400} />
        </p>

        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '12px' }}>
          <Badge type={prediction.confidence} label={`${prediction.confidence.toUpperCase()} CONFIDENCE`} />
        </div>

        <p style={{ color: 'var(--text-secondary)', fontSize: '13px', fontFamily: 'var(--font-body)', marginBottom: '16px', lineHeight: 1.5 }}>
          {prediction.reasoning}
        </p>

        <div style={{
          background: 'rgba(245,166,35,0.08)',
          border: '1px solid rgba(245,166,35,0.2)',
          padding: '8px 12px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
        }}>
          <span style={{ fontSize: '14px' }}>✦</span>
          <span style={{ color: 'var(--accent-amber)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
            You are: {spendingPersonality}
          </span>
        </div>
      </div>

      {/* Divider */}
      <div style={{ width: '1px', background: 'var(--border-default)', margin: '0 24px', flexShrink: 0 }} />

      {/* Right column */}
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <TrendingDown size={16} color="var(--accent-green)" />
          <p style={{ color: 'var(--text-secondary)', fontSize: '12px', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Saving Opportunity
          </p>
        </div>

        <p style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '36px',
          fontWeight: 700,
          color: 'var(--accent-green)',
          marginBottom: '16px',
        }}>
          ₹<CountUp end={displaySavingOpportunity} duration={1600} />
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)', fontWeight: 400 }}>/mo</span>
        </p>

        {savingBreakdown.length > 0 && (
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {savingBreakdown.map((ins, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>• {ins.title}</span>
                <span style={{ color: 'var(--accent-green)', fontFamily: 'var(--font-mono)', fontSize: '12px' }}>
                  ₹{ins.saving?.toLocaleString('en-IN')}
                </span>
              </li>
            ))}
          </ul>
        )}

        <button className="btn-outline" id="get-full-plan-btn">
          Get full plan →
        </button>
      </div>
    </div>
  );
}
