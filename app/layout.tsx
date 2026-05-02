import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FlowLens — AI-Powered Predictive Budget Tracker',
  description: 'See where your money flows. Before it does. Upload your Indian bank statement and get AI-powered spending predictions and actionable savings insights.',
  keywords: 'budget tracker, AI finance, bank statement analyzer, India, spending predictions, Claude AI',
  openGraph: {
    title: 'FlowLens — AI-Powered Predictive Budget Tracker',
    description: 'See where your money flows. Before it does.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
