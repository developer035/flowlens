'use client';

import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, Dot,
} from 'recharts';
import { MonthlyData } from '@/types';

interface MonthlyTrendProps {
  data: MonthlyData[];
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-accent)',
        padding: '10px 14px',
      }}>
        <p style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: '11px', marginBottom: '4px' }}>{label}</p>
        <p style={{ color: 'var(--accent-green)', fontFamily: 'var(--font-mono)', fontWeight: 500 }}>
          ₹{Math.round(payload[0].value).toLocaleString('en-IN')}
        </p>
      </div>
    );
  }
  return null;
};

export default function MonthlyTrend({ data }: MonthlyTrendProps) {
  if (data.length < 2) return null;

  const last = data[data.length - 1].total;
  const prev = data[data.length - 2].total;
  const pct = prev > 0 ? ((last - prev) / prev) * 100 : 0;
  const trendText = pct > 0
    ? `↑ ${pct.toFixed(1)}% vs previous month`
    : `↓ ${Math.abs(pct).toFixed(1)}% vs previous month`;

  return (
    <div className="card chart-fade-in" style={{ padding: '24px', height: '260px' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h3 className="chart-title" style={{ margin: 0 }}>Monthly Spending Trend</h3>
        <span style={{
          color: pct > 0 ? 'var(--accent-amber)' : 'var(--accent-green)',
          fontFamily: 'var(--font-mono)',
          fontSize: '12px',
        }}>
          {trendText}
        </span>
      </div>
      <ResponsiveContainer width="100%" height="80%">
        <AreaChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="greenGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00FF94" stopOpacity={0.15} />
              <stop offset="95%" stopColor="#00FF94" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="month"
            tick={{ fill: 'var(--text-tertiary)', fontSize: 10, fontFamily: 'var(--font-mono)' }}
            axisLine={{ stroke: 'var(--border-default)' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: 'var(--text-tertiary)', fontSize: 10, fontFamily: 'var(--font-mono)' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="total"
            stroke="#00FF94"
            strokeWidth={2}
            fill="url(#greenGradient)"
            dot={<Dot r={4} fill="#00FF94" stroke="#090C0F" strokeWidth={2} />}
            activeDot={{ r: 6, fill: '#00FF94', stroke: '#090C0F', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
