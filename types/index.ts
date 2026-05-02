export interface Transaction {
  date: string;           // "2024-01-15"
  description: string;    // "SWIGGY ORDER #123"
  amount: number;         // negative = debit, positive = credit
  category: Category;
  merchant?: string;
}

export type Category =
  | 'Food & Dining'
  | 'Transport'
  | 'Shopping'
  | 'Entertainment'
  | 'Utilities'
  | 'Health'
  | 'Rent'
  | 'Income'
  | 'Others';

export interface MonthlyData {
  month: string;          // "Jan 2024"
  total: number;
  byCategory: Record<Category, number>;
}

export interface AIAnalysis {
  prediction: {
    nextMonthTotal: number;
    confidence: 'low' | 'medium' | 'high';
    reasoning: string;
  };
  insights: Array<{
    title: string;       // max 5 words
    body: string;        // max 25 words
    type: 'warning' | 'tip' | 'success';
    saving?: number;     // optional rupee amount saveable
  }>;
  topCategory: Category;
  savingOpportunity: number;
  spendingPersonality: string; // e.g. "The Weekend Splurger"
}

export interface DashboardState {
  transactions: Transaction[];
  monthlyData: MonthlyData[];
  analysis: AIAnalysis | null;
  isAnalyzing: boolean;
  totalSpent: number;
  totalIncome: number;
  currentMonth: string;
}
