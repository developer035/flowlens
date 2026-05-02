'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard, ArrowLeftRight, TrendingUp, ArrowLeft,
} from 'lucide-react';
import { Transaction, AIAnalysis, MonthlyData } from '@/types';
import { aggregateByMonth, aggregateByCategory } from '@/lib/aggregateData';
import { linearForecast } from '@/lib/forecast';
import MetricBar from '@/components/dashboard/MetricBar';
import SpendingBreakdown from '@/components/dashboard/SpendingBreakdown';
import CategoryDonut from '@/components/dashboard/CategoryDonut';
import MonthlyTrend from '@/components/dashboard/MonthlyTrend';
import PredictionPanel from '@/components/dashboard/PredictionPanel';
import SavingsSimulator from '@/components/dashboard/SavingsSimulator';
import InsightCards from '@/components/dashboard/InsightCards';
import TransactionTable from '@/components/dashboard/TransactionTable';
import ForecastChart from '@/components/dashboard/ForecastChart';
import CategoryPredictions from '@/components/dashboard/CategoryPredictions';
import SavingsGoal from '@/components/dashboard/SavingsGoal';

const FALLBACK_ANALYSIS: AIAnalysis = {
  prediction: {
    nextMonthTotal: 42000,
    confidence: 'medium',
    reasoning: 'Based on your 3-month average spending pattern.',
  },
  insights: [
    {
      title: 'Food Spend High',
      body: 'You spent ₹15,000+ on food delivery. Cooking 3 meals/week could save significantly.',
      type: 'warning',
      saving: 3000,
    },
    {
      title: 'Bundle Subscriptions',
      body: 'You have 4 active streaming subs. Consolidate to 2 and save ₹1,200/month.',
      type: 'tip',
      saving: 1200,
    },
    {
      title: 'Transport Efficient',
      body: 'Your transport costs are well below average for your income bracket. Keep it up.',
      type: 'success',
    },
  ],
  topCategory: 'Food & Dining',
  savingOpportunity: 6200,
  spendingPersonality: 'The Delivery Addict',
};

export default function DashboardPage() {
  const router = useRouter();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>([]);
  const [categoryData, setCategoryData] = useState<{ name: string; value: number }[]>([]);
  const [analysis, setAnalysis] = useState<AIAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isCached, setIsCached] = useState(false);
  const [activeNav, setActiveNav] = useState('Overview');
  const [simulatedPrediction, setSimulatedPrediction] = useState<number | null>(null);
  const [simulatedSavingOpportunity, setSimulatedSavingOpportunity] = useState<number | null>(null);

  const totalSpent = transactions
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const totalIncome = transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const runAnalysis = useCallback(async (txns: Transaction[], monthly: MonthlyData[], spent: number) => {
    // Check cache
    const cached = sessionStorage.getItem('flowlens_analysis');
    if (cached) {
      try {
        setAnalysis(JSON.parse(cached));
        setIsCached(true);
        return;
      } catch { /* ignore */ }
    }

    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ transactions: txns, monthlyData: monthly, totalSpent: spent }),
      });
      const data = await res.json();
      if (data.success) {
        setAnalysis(data.analysis);
        sessionStorage.setItem('flowlens_analysis', JSON.stringify(data.analysis));
      } else {
        console.warn('API failed, using fallback');
        setAnalysis(FALLBACK_ANALYSIS);
      }
    } catch {
      console.warn('Network error, using fallback');
      setAnalysis(FALLBACK_ANALYSIS);
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  useEffect(() => {
    const stored = sessionStorage.getItem('flowlens_transactions');
    if (!stored) {
      router.replace('/');
      return;
    }
    const txns: Transaction[] = JSON.parse(stored);
    const monthly = aggregateByMonth(txns);
    const category = aggregateByCategory(txns);
    const spent = txns.filter(t => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);

    setTransactions(txns);
    setMonthlyData(monthly);
    setCategoryData(category);

    runAnalysis(txns, monthly, spent);
  }, [router, runAnalysis]);

  const navItems = [
    { icon: <LayoutDashboard size={18} />, label: 'Overview' },
    { icon: <ArrowLeftRight size={18} />, label: 'Transactions' },
    { icon: <TrendingUp size={18} />, label: 'Predictions' },
  ];

  if (transactions.length === 0) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-text" style={{ fontSize: '18px' }}>
            Flow<span className="logo-dot">●</span><span>Lens</span>
          </div>
        </div>

        <nav style={{ flex: 1 }}>
          {navItems.map((item) => (
            <div
              key={item.label}
              className={`nav-item ${activeNav === item.label ? 'active' : ''}`}
              onClick={() => setActiveNav(item.label)}
              id={`nav-${item.label.toLowerCase()}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </div>
          ))}
        </nav>

        <div style={{ padding: '0 24px', borderTop: '1px solid var(--border-default)', paddingTop: '16px' }}>
          <p style={{ color: 'var(--text-tertiary)', fontSize: '10px', fontFamily: 'var(--font-mono)', lineHeight: 1.5 }}>
            <span>Analyzed</span>
            <br />
            <span style={{ color: 'var(--accent-green)' }}>{transactions.length}</span>
            <span> transactions</span>
          </p>
          {isCached && (
            <div className="cached-badge" style={{ marginTop: '8px' }}>
              Using cached analysis
            </div>
          )}
        </div>
      </aside>

      {/* Main content */}
      <main className="dashboard-main">
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <div>
            <p className="section-heading">Dashboard</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 700 }}>
              {activeNav === 'Overview' ? 'Spending Overview' : activeNav === 'Transactions' ? 'Transaction History' : activeNav === 'Predictions' ? 'Spend Forecasts' : activeNav}
            </h2>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <button
              onClick={() => window.print()}
              className="btn-primary"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px' }}
              id="download-report-btn"
            >
              Download Report
            </button>

            <button
              onClick={() => { sessionStorage.removeItem('flowlens_analysis'); router.push('/'); }}
              className="btn-outline"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px' }}
              id="back-btn"
            >
              <ArrowLeft size={14} />
              New upload
            </button>
          </div>
        </div>

        {/* Transactions View */}
        {activeNav === 'Transactions' && (
          <div>
            <div style={{ marginBottom: '8px' }}>
              <p className="section-heading">All Transactions</p>
            </div>
            <TransactionTable transactions={transactions} />
          </div>
        )}

        {/* Overview View (default) */}
        {activeNav === 'Overview' && (
          <>
            {/* Section A: Metrics */}
            <MetricBar
              transactions={transactions}
              monthlyData={monthlyData}
              totalSpent={totalSpent}
              totalIncome={totalIncome}
            />

            {/* Section B: Charts */}
            <div className="charts-row" style={{ marginBottom: '16px' }}>
              <SpendingBreakdown data={categoryData} totalSpent={totalSpent} />
              <CategoryDonut data={categoryData} total={totalSpent} />
            </div>

            {/* Section C: Monthly trend */}
            <div style={{ marginBottom: '16px' }}>
              <MonthlyTrend data={monthlyData} />
            </div>

            {/* Section D: Prediction panel */}
            <div style={{ marginBottom: '8px' }}>
              <p className="section-heading">
                <span style={{ color: 'var(--accent-green)' }}>✦</span> AI Forecast
              </p>
            </div>
            <PredictionPanel analysis={analysis} isLoading={isAnalyzing} simulatedPrediction={simulatedPrediction} simulatedSavingOpportunity={simulatedSavingOpportunity} />

            {/* What-If Simulator (live client-side) */}
            <SavingsSimulator
              analysis={analysis}
              categoryData={categoryData}
              monthlyData={monthlyData}
              onSimulate={({ simulatedPrediction: sp, simulatedSavingOpportunity: sso }) => {
                setSimulatedPrediction(sp);
                setSimulatedSavingOpportunity(sso);
              }}
            />
            {/* Section E: Insight cards */}
            <div style={{ marginBottom: '8px' }}>
              <p className="section-heading">Personalized Insights</p>
            </div>
            <InsightCards insights={analysis?.insights ?? null} isLoading={isAnalyzing} />
          </>
        )}

        {/* Predictions View */}
        {activeNav === 'Predictions' && (
          <>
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
              <ForecastChart monthlyData={monthlyData} forecastData={linearForecast(monthlyData, 6)} />
            </div>

            {/* Category Predictions */}
            <CategoryPredictions
              categoryData={categoryData}
              currentTotal={monthlyData.length > 0 ? monthlyData[monthlyData.length - 1].total : 0}
              predictedTotal={linearForecast(monthlyData, 6).length > 0 ? linearForecast(monthlyData, 6)[0].predicted : 0}
            />

            {/* Savings Goal Tracker */}
            <SavingsGoal
              currentMonthTotal={monthlyData.length > 0 ? monthlyData[monthlyData.length - 1].total : 0}
              predictedNextMonth={linearForecast(monthlyData, 6).length > 0 ? linearForecast(monthlyData, 6)[0].predicted : 0}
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
          </>
        )}

        {/* Footer */}
        <div style={{ textAlign: 'center', padding: '32px 0 8px', color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.1em' }}>
          FLOWLENS · NEXFORGE 2025 · POWERED BY CLAUDE AI
        </div>
      </main>
    </div>
  );
}
