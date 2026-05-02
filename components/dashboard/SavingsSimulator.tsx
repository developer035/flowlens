"use client";

import { useMemo, useState, useEffect } from 'react';
import Card from '@/components/ui/Card';
import CountUp from '@/components/ui/CountUp';
import { AIAnalysis } from '@/types';

type Cat = { name: string; value: number };

interface Props {
  analysis: AIAnalysis | null;
  categoryData: Cat[];
  monthlyData: { month: string; total: number }[];
  onSimulate: (sim: { simulatedPrediction: number; simulatedSavingOpportunity: number; simulatedTotal: number }) => void;
}

export default function SavingsSimulator({ analysis, categoryData, monthlyData, onSimulate }: Props) {
  const topCats = categoryData.slice(0, 6);
  const [sliders, setSliders] = useState<Record<string, number>>(() => Object.fromEntries(topCats.map(c => [c.name, 0])));

  useEffect(() => {
    // reset when analysis changes
    setSliders(Object.fromEntries(topCats.map(c => [c.name, 0])));
  }, [analysis]);

  const historicalAvg = useMemo(() => {
    if (!monthlyData || monthlyData.length === 0) return 0;
    return monthlyData.reduce((s, m) => s + m.total, 0) / monthlyData.length;
  }, [monthlyData]);

  const originalPrediction = analysis?.prediction.nextMonthTotal ?? 0;
  const originalSavingOpportunity = analysis?.savingOpportunity ?? 0;

  const { simulatedTotal, simulatedPrediction, simulatedSavingOpportunity, totalDelta } = useMemo(() => {
    const deltas = topCats.map((c) => {
      const pct = sliders[c.name] ?? 0; // -100..100 where negative reduces spend
      const adj = c.value * (1 - pct / 100);
      return { name: c.name, orig: c.value, adj, delta: Math.max(0, c.value - adj) };
    });

    const totalDelta = deltas.reduce((s, d) => s + d.delta, 0);
    const simulatedTotal = Math.max(0, historicalAvg - totalDelta);
    const factor = historicalAvg > 0 ? simulatedTotal / historicalAvg : 1;
    const simulatedPrediction = Math.round(originalPrediction * factor);
    const simulatedSavingOpportunity = Math.round(originalSavingOpportunity * factor);

    return { simulatedTotal, simulatedPrediction, simulatedSavingOpportunity, totalDelta };
  }, [sliders, topCats, historicalAvg, originalPrediction, originalSavingOpportunity]);

  useEffect(() => {
    onSimulate({ simulatedPrediction, simulatedSavingOpportunity, simulatedTotal });
  }, [simulatedPrediction, simulatedSavingOpportunity, simulatedTotal, onSimulate]);

  const handleChange = (name: string, value: number) => {
    setSliders((s) => ({ ...s, [name]: value }));
  };

  return (
    <Card className="savings-simulator" style={{ marginBottom: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, gap: 24 }}>
        <div style={{ flex: 1 }}>
          <p className="sim-title">What-If Savings Simulator</p>
          <p className="sim-subtitle">Adjust category spend with sliders and see instant prediction updates.</p>
        </div>
        <div className="sim-save-box">
          <p className="sim-save-label">You'd save</p>
          <p className="sim-save-amount">₹<CountUp end={Math.max(0, Math.round(originalPrediction - simulatedPrediction))} duration={900} /></p>
          <p className="sim-save-note">next month</p>
        </div>
      </div>

      <div style={{ display: 'grid', gap: 12 }}>
        {topCats.map((c) => (
          <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 160 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span className="sim-cat-name">{c.name}</span>
                <span className="sim-cat-value">₹{Math.round(c.value).toLocaleString('en-IN')}</span>
              </div>
              <input
                aria-label={`Adjust ${c.name}`}
                type="range"
                min={-100}
                max={50}
                value={sliders[c.name] ?? 0}
                onChange={(e) => handleChange(c.name, Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <small className="sim-slider-pct">{sliders[c.name] ?? 0}%</small>
                <small className="sim-slider-saved">₹{Math.round(Math.max(0, c.value - (c.value * (1 - (sliders[c.name] ?? 0) / 100))))}</small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
