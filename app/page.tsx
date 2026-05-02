'use client';

import { useRouter } from 'next/navigation';
import { Shield, Database, Cpu } from 'lucide-react';
import CSVUploader from '@/components/upload/CSVUploader';
import SampleDataButton from '@/components/upload/SampleDataButton';
import { SAMPLE_TRANSACTIONS } from '@/lib/sampleData';
import { Transaction } from '@/types';
import { useState } from 'react';

export default function LandingPage() {
  const router = useRouter();
  const [error, setError] = useState('');

  const handleTransactions = (transactions: Transaction[]) => {
    sessionStorage.setItem('flowlens_transactions', JSON.stringify(transactions));
    router.push('/dashboard');
  };

  const handleSampleData = () => {
    sessionStorage.setItem('flowlens_transactions', JSON.stringify(SAMPLE_TRANSACTIONS));
    router.push('/dashboard');
  };

  return (
    <div className="scanline-bg grid-bg" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Nav */}
      <nav style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 48px',
        borderBottom: '1px solid var(--border-default)',
        position: 'relative',
        zIndex: 1,
        background: 'rgba(9,12,15,0.8)',
        backdropFilter: 'blur(8px)',
      }}>
        <div className="logo-text">
          Flow<span className="logo-dot">●</span>Lens
        </div>
        <a
          href="#how-it-works"
          style={{ color: 'var(--text-secondary)', fontSize: '13px', fontFamily: 'var(--font-mono)', textDecoration: 'none', letterSpacing: '0.05em' }}
        >
          How it works
        </a>
      </nav>

      {/* Hero */}
      <main style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 24px',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Eyebrow */}
        <div style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '11px',
          color: 'var(--accent-green)',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          marginBottom: '24px',
          border: '1px solid var(--border-accent)',
          padding: '6px 16px',
        }}>
          [ AI-Powered Finance ]
        </div>

        {/* H1 */}
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(40px, 7vw, 72px)',
          fontWeight: 700,
          lineHeight: 1.1,
          textAlign: 'center',
          marginBottom: '8px',
          color: 'var(--text-primary)',
        }}>
          See where your money flows.
        </h1>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(40px, 7vw, 72px)',
          fontWeight: 700,
          lineHeight: 1.1,
          textAlign: 'center',
          marginBottom: '24px',
          color: 'var(--accent-green)',
        }}>
          Before it does.
        </h1>

        <p style={{
          color: 'var(--text-secondary)',
          fontSize: '16px',
          fontFamily: 'var(--font-body)',
          textAlign: 'center',
          maxWidth: '480px',
          lineHeight: 1.6,
          marginBottom: '48px',
        }}>
          Upload your bank statement. Get AI predictions and smart savings insights in seconds.
        </p>

        {/* Upload zone */}
        <CSVUploader onTransactions={handleTransactions} onError={setError} />

        {error && (
          <div className="error-card" style={{ marginTop: '16px' }}>
            ⚠ {error}
          </div>
        )}

        {/* Divider */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
          width: '100%',
          maxWidth: '500px',
          margin: '24px auto',
        }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-default)' }} />
          <span style={{ color: 'var(--text-tertiary)', fontSize: '12px', fontFamily: 'var(--font-mono)' }}>or</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-default)' }} />
        </div>

        <SampleDataButton onClick={handleSampleData} />

        {/* Trust strip */}
        <div className="trust-strip" style={{ marginTop: '48px' }}>
          <div className="trust-item">
            <Shield size={14} color="var(--accent-green)" />
            <span>Processed locally — never uploaded</span>
          </div>
          <div className="trust-item">
            <Database size={14} color="var(--accent-blue)" />
            <span>Supports all major Indian banks</span>
          </div>
          <div className="trust-item">
            <Cpu size={14} color="var(--accent-amber)" />
            <span>Powered by Claude AI</span>
          </div>
        </div>

        {/* How it works */}
        <div id="how-it-works" style={{ marginTop: '80px', textAlign: 'center', maxWidth: '720px' }}>
          <p className="section-heading" style={{ justifyContent: 'center' }}>How it works</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginTop: '24px' }}>
            {[
              { step: '01', title: 'Upload CSV', desc: 'Drop your SBI, HDFC, ICICI, or Axis bank statement.' },
              { step: '02', title: 'Auto-Categorize', desc: 'We detect Food, Transport, Shopping, and 5 more categories instantly.' },
              { step: '03', title: 'AI Predicts', desc: 'Claude AI analyzes patterns and forecasts your next month.' },
            ].map((item) => (
              <div key={item.step} className="card" style={{ padding: '24px', textAlign: 'left' }}>
                <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-green)', fontSize: '11px', marginBottom: '8px' }}>{item.step}</p>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>{item.title}</p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', lineHeight: 1.5 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: '20px',
        borderTop: '1px solid var(--border-default)',
        color: 'var(--text-tertiary)',
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        position: 'relative',
        zIndex: 1,
      }}>
        Built for NexForge 2025 · FlowLens · Powered by Claude AI
      </footer>
    </div>
  );
}
