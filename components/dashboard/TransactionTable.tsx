'use client';

import { useState } from 'react';
import { Transaction } from '@/types';
import { Search } from 'lucide-react';

const CATEGORY_COLORS: Record<string, string> = {
  'Food & Dining': '#00FF94',
  'Transport': '#4A9EFF',
  'Shopping': '#F5A623',
  'Entertainment': '#C084FC',
  'Utilities': '#34D399',
  'Health': '#FB7185',
  'Rent': '#94A3B8',
  'Income': '#00FF94',
  'Others': '#475569',
};

interface TransactionTableProps {
  transactions: Transaction[];
}

export default function TransactionTable({ transactions }: TransactionTableProps) {
  const [search, setSearch] = useState('');

  const filtered = transactions
    .filter((t) => t.description.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="card" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
        <h3 className="chart-title" style={{ margin: 0 }}>Transactions</h3>
        <div style={{ position: 'relative' }}>
          <Search size={14} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
          <input
            id="transaction-search"
            type="text"
            placeholder="Search transactions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-default)',
              color: 'var(--text-primary)',
              padding: '6px 10px 6px 30px',
              fontSize: '12px',
              fontFamily: 'var(--font-body)',
              outline: 'none',
              width: '220px',
            }}
          />
        </div>
      </div>

      <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ position: 'sticky', top: 0, background: 'var(--bg-card)', zIndex: 1 }}>
            <tr>
              {['Date', 'Description', 'Category', 'Amount'].map((col) => (
                <th key={col} style={{
                  padding: '8px 12px',
                  textAlign: col === 'Amount' ? 'right' : 'left',
                  color: 'var(--text-tertiary)',
                  fontSize: '10px',
                  fontFamily: 'var(--font-mono)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  borderBottom: '1px solid var(--border-default)',
                  fontWeight: 400,
                }}>
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((t, i) => (
              <tr
                key={i}
                style={{ background: i % 2 === 0 ? 'var(--bg-card)' : 'var(--bg-secondary)' }}
              >
                <td style={{ padding: '10px 12px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)', fontSize: '12px', whiteSpace: 'nowrap' }}>
                  {new Date(t.date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                </td>
                <td style={{ padding: '10px 12px', color: 'var(--text-primary)', fontSize: '13px', maxWidth: '280px' }}>
                  <span style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {t.description}
                  </span>
                </td>
                <td style={{ padding: '10px 12px' }}>
                  <span style={{
                    background: `${CATEGORY_COLORS[t.category] ?? '#475569'}18`,
                    color: CATEGORY_COLORS[t.category] ?? '#475569',
                    border: `1px solid ${CATEGORY_COLORS[t.category] ?? '#475569'}40`,
                    padding: '2px 8px',
                    fontSize: '10px',
                    fontFamily: 'var(--font-mono)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    whiteSpace: 'nowrap',
                  }}>
                    {t.category}
                  </span>
                </td>
                <td style={{
                  padding: '10px 12px',
                  textAlign: 'right',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13px',
                  color: t.amount < 0 ? 'var(--accent-red)' : 'var(--accent-green)',
                  whiteSpace: 'nowrap',
                }}>
                  {t.amount < 0 ? '-' : '+'}₹{Math.abs(t.amount).toLocaleString('en-IN')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)', fontSize: '13px' }}>
            No transactions match &quot;{search}&quot;
          </div>
        )}
      </div>
    </div>
  );
}
