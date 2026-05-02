'use client';

import { MonthlyData, Transaction } from '@/types';
import CountUp from '@/components/ui/CountUp';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const CATEGORY_COLORS: Record<string, string> = {
  'Food & Dining': '#00FF94',
  'Transport': '#4A9EFF',
  'Shopping': '#F5A623',
  'Entertainment': '#C084FC',
  'Utilities': '#34D399',
  'Health': '#FB7185',
  'Rent': '#94A3B8',
  'Others': '#475569',
};

interface MetricBarProps {
  transactions: Transaction[];
  monthlyData: MonthlyData[];
  totalSpent: number;
  totalIncome: number;
}

export default function MetricBar({ transactions, monthlyData, totalSpent, totalIncome }: MetricBarProps) {
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalSpent) / totalIncome) * 100 : 0;

  // Top spending category
  const catMap: Record<string, number> = {};
  transactions.filter(t => t.amount < 0).forEach(t => {
    catMap[t.category] = (catMap[t.category] || 0) + Math.abs(t.amount);
  });
  const topCat = Object.entries(catMap).sort(([, a], [, b]) => b - a)[0];

  // Month-over-month delta
  const lastMonth = monthlyData[monthlyData.length - 1]?.total ?? 0;
  const prevMonth = monthlyData[monthlyData.length - 2]?.total ?? 0;
  const delta = prevMonth > 0 ? ((lastMonth - prevMonth) / prevMonth) * 100 : 0;

  const metrics = [
    {
      label: 'TOTAL SPENT',
      value: totalSpent,
      prefix: '₹',
      color: 'var(--accent-red)',
      sub: delta !== 0 ? (
        <span style={{ color: delta > 0 ? 'var(--accent-red)' : 'var(--accent-green)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px' }}>
          {delta > 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {Math.abs(delta).toFixed(1)}% vs last month
        </span>
      ) : <span style={{ color: 'var(--text-tertiary)', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}><Minus size={12} /> First month</span>,
    },
    {
      label: 'TOTAL INCOME',
      value: totalIncome,
      prefix: '₹',
      color: 'var(--accent-green)',
      sub: <span style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>3-month total</span>,
    },
    {
      label: 'SAVINGS RATE',
      value: Math.max(0, savingsRate),
      prefix: '',
      suffix: '%',
      color: savingsRate >= 20 ? 'var(--accent-green)' : savingsRate >= 10 ? 'var(--accent-amber)' : 'var(--accent-red)',
      sub: (
        <span style={{ color: savingsRate >= 20 ? 'var(--accent-green)' : 'var(--accent-amber)', fontSize: '12px' }}>
          {savingsRate >= 20 ? '✓ Healthy' : savingsRate >= 10 ? '⚠ Below target' : '↑ Needs work'}
        </span>
      ),
    },
    {
      label: 'TOP CATEGORY',
      isText: true,
      textValue: topCat?.[0] ?? '—',
      textSub: topCat ? `₹${Math.round(topCat[1]).toLocaleString('en-IN')}` : '',
      dotColor: CATEGORY_COLORS[topCat?.[0]] ?? '#475569',
    },
  ];

  return (
    <div className="metric-bar">
      {metrics.map((m, i) => (
        <div key={i} className="metric-card" style={{ animationDelay: `${i * 100}ms` }}>
          <p className="metric-label">{m.label}</p>
          {m.isText ? (
            <>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '8px 0' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: m.dotColor, display: 'inline-block', flexShrink: 0 }} />
                <span className="metric-value" style={{ fontSize: '20px', color: 'var(--text-primary)' }}>{m.textValue}</span>
              </div>
              <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-green)', fontSize: '13px' }}>{m.textSub}</p>
            </>
          ) : (
            <>
              <p className="metric-value" style={{ color: m.color }}>
                <CountUp end={m.value!} prefix={m.prefix} suffix={m.suffix} />
              </p>
              <div style={{ marginTop: '4px' }}>{m.sub}</div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}
