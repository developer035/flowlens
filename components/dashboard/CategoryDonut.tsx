'use client';

import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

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

interface CategoryDonutProps {
  data: { name: string; value: number }[];
  total: number;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ name: string; value: number }>;
}

const CustomTooltip = ({ active, payload }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border-default)',
        padding: '10px 14px',
        fontSize: '13px',
      }}>
        <p style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)', fontSize: '11px' }}>{payload[0].name}</p>
        <p style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-mono)' }}>₹{Math.round(payload[0].value).toLocaleString('en-IN')}</p>
      </div>
    );
  }
  return null;
};

const renderLegend = (props: any) => {
  const { payload } = props;
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginTop: '8px' }}>
      {payload?.map((entry: any, i: number) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <span style={{ width: '8px', height: '8px', background: entry.color, display: 'inline-block' }} />
          <span style={{ color: 'var(--text-secondary)', fontSize: '10px', fontFamily: 'var(--font-mono)' }}>{entry.value}</span>
        </div>
      ))}
    </div>
  );
};

export default function CategoryDonut({ data, total }: CategoryDonutProps) {
  return (
    <div className="card chart-fade-in" style={{ padding: '24px', height: '320px', position: 'relative' }}>
      <h3 className="chart-title">Category Split</h3>
      <ResponsiveContainer width="100%" height="80%">
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="45%"
            innerRadius={55}
            outerRadius={85}
            dataKey="value"
            stroke="none"
          >
            {data.map((entry, i) => (
              <Cell key={i} fill={CATEGORY_COLORS[entry.name] ?? '#475569'} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={renderLegend} />
        </PieChart>
      </ResponsiveContainer>
      {/* Center label */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -68%)',
        textAlign: 'center',
        pointerEvents: 'none',
      }}>
        <p style={{ color: 'var(--text-tertiary)', fontSize: '9px', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Total</p>
        <p style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-mono)', fontSize: '14px', fontWeight: 500 }}>
          ₹{Math.round(total).toLocaleString('en-IN')}
        </p>
      </div>
    </div>
  );
}
