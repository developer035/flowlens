'use client';

import { useEffect, useState } from 'react';
import { Transaction, AIAnalysis } from '@/types';
import { aggregateByMonth, aggregateByCategory } from '@/lib/aggregateData';
import { linearForecast } from '@/lib/forecast';
import { SAMPLE_TRANSACTIONS } from '@/lib/sampleData';
import ForecastChart from '@/components/dashboard/ForecastChart';
import CategoryPredictions from '@/components/dashboard/CategoryPredictions';
import SavingsGoal from '@/components/dashboard/SavingsGoal';
import LoadingPulse from '@/components/ui/LoadingPulse';

export default function PredictionsPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Load transactions from sessionStorage or use sample data
    const stored = sessionStorage.getItem('flowlens_transactions');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setTransactions(parsed);
      } catch (e) {
        console.error('Failed to parse stored transactions:', e);
        setTransactions(SAMPLE_TRANSACTIONS);
      }
    } else {
      setTransactions(SAMPLE_TRANSACTIONS);
    }
    setIsLoading(false);
  }, []);

  if (isLoading) {
    return (
      <div style={{ padding: '32px' }}>
        <LoadingPulse />
      </div>
    );
  }

  if (transactions.length === 0) {
    return (
      <div style={{ padding: '32px' }}>
        <p style={{ color: 'var(--text-secondary)' }}>No transactions found. Upload a CSV or try sample data.</p>
      </div>
    );
  }

  // Aggregate data
  const monthlyData = aggregateByMonth(transactions);
  const categoryData = aggregateByCategory(transactions);

  // Generate 6-month forecast
  const forecast = linearForecast(monthlyData, 6);

  // Get current and predicted totals
  const currentMonthTotal =
    monthlyData.length > 0 ? monthlyData[monthlyData.length - 1].total : 0;
  const predictedNextMonth =
    forecast.length > 0 ? forecast[0].predicted : currentMonthTotal;

  return (
    <div style={{ padding: '32px' }}>
      {/* Header */}
      <div style={{ marginBottom: '32px' }}>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 32,
            fontWeight: 700,
            color: 'var(--text-primary)',
            margin: 0,
            marginBottom: 8,
          }}
        >
          Spend Forecasts
        </h1>
        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: 14,
            color: 'var(--text-secondary)',
            margin: 0,
          }}
        >
          6-month spending forecast and category-level predictions to help you plan ahead.
        </p>
      </div>

      {/* Forecast Chart */}
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-default)',
          borderRadius: '4px',
          padding: '20px',
          marginBottom: '24px',
        }}
      >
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
          6-Month Spending Trend
        </p>
        <ForecastChart monthlyData={monthlyData} forecastData={forecast} />
      </div>

      {/* Category Predictions */}
      <CategoryPredictions
        categoryData={categoryData}
        currentTotal={currentMonthTotal}
        predictedTotal={predictedNextMonth}
      />

      {/* Savings Goal Tracker */}
      <SavingsGoal
        currentMonthTotal={currentMonthTotal}
        predictedNextMonth={predictedNextMonth}
      />

      {/* Info section */}
      <div
        style={{
          background: 'rgba(74,158,255,0.08)',
          border: '1px solid rgba(74,158,255,0.2)',
          borderRadius: '4px',
          padding: '16px',
          marginTop: '24px',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 11,
            color: 'var(--text-secondary)',
            margin: 0,
          }}
        >
          <strong>How it works:</strong> Forecasts are generated using linear regression on your historical monthly spending. 
          Category predictions scale proportionally based on the predicted monthly total. These estimates assume current spending patterns continue.
        </p>
      </div>
    </div>
  );
}
