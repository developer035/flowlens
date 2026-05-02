'use client';

import { useState, useEffect } from 'react';
import Card from '@/components/ui/Card';
import CountUp from '@/components/ui/CountUp';

interface SavingsGoalProps {
  currentMonthTotal: number;
  predictedNextMonth: number;
}

export default function SavingsGoal({
  currentMonthTotal,
  predictedNextMonth,
}: SavingsGoalProps) {
  const [goal, setGoal] = useState<number | null>(null);
  const [inputValue, setInputValue] = useState('');

  // Load goal from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('flowlens_savings_goal');
      if (saved) {
        const g = parseInt(saved, 10);
        setGoal(g);
        setInputValue(g.toString());
      }
    }
  }, []);

  const handleSetGoal = () => {
    const parsed = parseInt(inputValue, 10);
    if (!isNaN(parsed) && parsed > 0) {
      setGoal(parsed);
      if (typeof window !== 'undefined') {
        localStorage.setItem('flowlens_savings_goal', parsed.toString());
      }
    }
  };

  const potentialSavings = Math.max(0, currentMonthTotal - predictedNextMonth);
  const progress = goal ? Math.min(100, (potentialSavings / goal) * 100) : 0;
  const remaining = goal ? Math.max(0, goal - potentialSavings) : 0;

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
        Monthly Savings Goal
      </p>

      {/* Goal input section */}
      <div
        style={{
          display: 'flex',
          gap: 12,
          marginBottom: 20,
          alignItems: 'flex-end',
        }}
      >
        <div style={{ flex: 1 }}>
          <label
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: 'var(--text-tertiary)',
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              display: 'block',
              marginBottom: 6,
            }}
          >
            Target Monthly Savings (₹)
          </label>
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="e.g., 10000"
            style={{
              width: '100%',
              padding: '10px 12px',
              fontFamily: 'var(--font-mono)',
              fontSize: 14,
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-default)',
              color: 'var(--text-primary)',
              borderRadius: '4px',
              outline: 'none',
              transition: 'border-color 0.2s',
            }}
            onFocus={(e) => (e.currentTarget.style.borderColor = 'var(--accent-green)')}
            onBlur={(e) => (e.currentTarget.style.borderColor = 'var(--border-default)')}
          />
        </div>
        <button
          onClick={handleSetGoal}
          style={{
            background: 'var(--accent-green)',
            color: '#090C0F',
            border: 'none',
            padding: '10px 20px',
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            fontWeight: 600,
            cursor: 'pointer',
            borderRadius: '4px',
            transition: 'opacity 0.2s',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.88')}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
        >
          Set Goal
        </button>
      </div>

      {/* Progress bar section */}
      {goal ? (
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: 8,
            }}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)' }}>
              Progress
            </span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                color:
                  progress >= 100
                    ? 'var(--accent-green)'
                    : progress >= 75
                      ? 'var(--accent-amber)'
                      : 'var(--text-secondary)',
              }}
            >
              <CountUp end={Math.round(progress)} duration={1000} />%
            </span>
          </div>

          {/* Animated progress bar */}
          <div
            style={{
              width: '100%',
              height: 12,
              background: 'var(--bg-secondary)',
              borderRadius: '6px',
              overflow: 'hidden',
              border: '1px solid var(--border-default)',
              marginBottom: 12,
            }}
          >
            <div
              style={{
                height: '100%',
                background: progress >= 100 ? 'var(--accent-green)' : 'var(--accent-blue)',
                width: `${Math.min(progress, 100)}%`,
                transition: 'width 0.6s ease-out',
                boxShadow:
                  progress > 0
                    ? `0 0 20px ${progress >= 100 ? 'rgba(0,255,148,0.4)' : 'rgba(74,158,255,0.3)'}`
                    : 'none',
              }}
            />
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: 12,
              background: 'rgba(74,158,255,0.06)',
              border: '1px solid rgba(74,158,255,0.2)',
              borderRadius: '4px',
              marginBottom: 12,
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--text-tertiary)',
                  margin: 0,
                  marginBottom: 4,
                }}
              >
                Projected Savings This Month
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 18,
                  fontWeight: 700,
                  color: 'var(--accent-green)',
                  margin: 0,
                }}
              >
                ₹<CountUp end={potentialSavings} duration={1200} />
              </p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11,
                  color: 'var(--text-tertiary)',
                  margin: 0,
                  marginBottom: 4,
                }}
              >
                Remaining
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 18,
                  fontWeight: 700,
                  color: remaining > 0 ? 'var(--accent-amber)' : 'var(--accent-green)',
                  margin: 0,
                }}
              >
                ₹<CountUp end={remaining} duration={1200} />
              </p>
            </div>
          </div>

          {progress >= 100 ? (
            <p
              style={{
                fontSize: 12,
                color: 'var(--accent-green)',
                margin: 0,
                padding: '8px 12px',
                background: 'rgba(0,255,148,0.08)',
                borderRadius: '4px',
                textAlign: 'center',
              }}
            >
              ✓ Goal achieved! You're on track to save ₹
              <CountUp end={potentialSavings} duration={800} /> this month.
            </p>
          ) : (
            <p
              style={{
                fontSize: 12,
                color: 'var(--text-secondary)',
                margin: 0,
                padding: '8px 12px',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: '4px',
              }}
            >
              Adjust spending in the simulator to reach your goal.
            </p>
          )}
        </div>
      ) : (
        <p
          style={{
            fontSize: 12,
            color: 'var(--text-tertiary)',
            margin: 0,
            padding: '8px 12px',
            background: 'rgba(255,255,255,0.03)',
            borderRadius: '4px',
            fontStyle: 'italic',
          }}
        >
          Set a savings goal above to track your progress toward your financial target.
        </p>
      )}
    </Card>
  );
}
