'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { MonthlyData } from '@/types';

interface ForecastChartProps {
  monthlyData: MonthlyData[];
  forecastData: { month: string; predicted: number }[];
}

export default function ForecastChart({ monthlyData, forecastData }: ForecastChartProps) {
  // Merge historical and forecast data for display
  const historicalWithLabel = monthlyData.map((m) => ({
    month: m.month,
    actual: m.total,
    predicted: null,
    type: 'historical',
  }));

  const forecastWithActual = forecastData.map((f) => ({
    month: f.month,
    actual: null,
    predicted: f.predicted,
    type: 'forecast',
  }));

  const chartData = [...historicalWithLabel, ...forecastWithActual];

  return (
    <div style={{ width: '100%', height: 400 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={chartData}
          margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
        >
          <defs>
            <linearGradient id="colorActual" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--accent-green)" stopOpacity={0.8} />
              <stop offset="95%" stopColor="var(--accent-green)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-default)" />
          <XAxis
            dataKey="month"
            stroke="var(--text-tertiary)"
            style={{ fontSize: 12 }}
          />
          <YAxis
            stroke="var(--text-tertiary)"
            style={{ fontSize: 12 }}
            tickFormatter={(value) => `₹${Math.round(value / 1000)}k`}
          />
          <Tooltip
            contentStyle={{
              background: 'var(--bg-card)',
              border: `1px solid var(--border-default)`,
              borderRadius: '4px',
              color: 'var(--text-primary)',
            }}
            formatter={(value: any) =>
              value !== null && value !== undefined ? `₹${value.toLocaleString('en-IN')}` : '-'
            }
          />
          <Legend
            wrapperStyle={{ color: 'var(--text-secondary)', fontSize: 12 }}
            iconType="line"
          />
          <Line
            type="monotone"
            dataKey="actual"
            stroke="var(--accent-green)"
            strokeWidth={2}
            dot={{ r: 4, fill: 'var(--accent-green)' }}
            isAnimationActive={true}
            name="Historical Spending"
          />
          <Line
            type="monotone"
            dataKey="predicted"
            stroke="var(--accent-blue)"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ r: 4, fill: 'var(--accent-blue)' }}
            isAnimationActive={true}
            name="Forecast (6 months)"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
