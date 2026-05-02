'use client';

import { useMemo } from 'react';
import Card from '@/components/ui/Card';
import CountUp from '@/components/ui/CountUp';
import { predictByCategory } from '@/lib/forecast';

interface CategoryPredictionsProps {
  categoryData: { name: string; value: number }[];
  currentTotal: number;
  predictedTotal: number;
}

export default function CategoryPredictions({
  categoryData,
  currentTotal,
  predictedTotal,
}: CategoryPredictionsProps) {
  const predictions = useMemo(
    () => predictByCategory(categoryData, predictedTotal, currentTotal),
    [categoryData, predictedTotal, currentTotal]
  );

  const topCategories = predictions.slice(0, 6);

  return (
    <Card style={{ padding: 24, marginBottom: 16 }}>
      <p
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: 13,
          color: 'var(--text-primary)',
          textTransform: 'uppercase',
          letterSpacing: '0.12em',
          fontWeight: 700,
          marginBottom: 16,
        }}
      >
        Next Month by Category
      </p>

      <div style={{ display: 'grid', gap: 12 }}>
        {topCategories.map((cat) => {
          const change = cat.predicted - cat.current;
          const changePercent =
            cat.current > 0
              ? Math.round((change / cat.current) * 100)
              : 0;

          return (
            <div
              key={cat.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '12px 0',
                borderBottom: '1px solid var(--border-default)',
              }}
            >
              <div style={{ flex: 1 }}>
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 12,
                    color: 'var(--text-primary)',
                    margin: 0,
                    marginBottom: 4,
                  }}
                >
                  {cat.name}
                </p>
                <div
                  style={{
                    display: 'flex',
                    gap: 12,
                    alignItems: 'center',
                  }}
                >
                  <small style={{ color: 'var(--text-secondary)' }}>
                    Current: ₹{Math.round(cat.current).toLocaleString('en-IN')}
                  </small>
                  <small
                    style={{
                      color:
                        change < 0
                          ? 'var(--accent-green)'
                          : change > 0
                            ? 'var(--accent-red)'
                            : 'var(--text-secondary)',
                    }}
                  >
                    {change >= 0 ? '+' : ''}₹{Math.round(change).toLocaleString('en-IN')} ({changePercent}%)
                  </small>
                </div>
              </div>
              <div
                style={{
                  textAlign: 'right',
                  fontFamily: 'var(--font-mono)',
                  fontSize: 14,
                  fontWeight: 600,
                  color: 'var(--text-number)',
                }}
              >
                ₹<CountUp end={Math.round(cat.predicted)} duration={800} />
              </div>
            </div>
          );
        })}
      </div>

      <p
        style={{
          marginTop: 12,
          fontSize: 11,
          color: 'var(--text-tertiary)',
          fontStyle: 'italic',
        }}
      >
        Predictions based on linear regression of historical spending trends and proportional category scaling.
      </p>
    </Card>
  );
}
