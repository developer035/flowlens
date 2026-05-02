import { Transaction, MonthlyData, Category } from '@/types';

export function aggregateByMonth(transactions: Transaction[]): MonthlyData[] {
  const map = new Map<string, MonthlyData>();

  transactions.forEach((t) => {
    if (t.amount > 0) return; // skip income for spending analysis
    const date = new Date(t.date);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    const label = date.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' });

    if (!map.has(key)) {
      map.set(key, { month: label, total: 0, byCategory: {} as Record<Category, number> });
    }
    const entry = map.get(key)!;
    entry.total += Math.abs(t.amount);
    entry.byCategory[t.category] = (entry.byCategory[t.category] || 0) + Math.abs(t.amount);
  });

  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, v]) => v);
}

export function aggregateByCategory(transactions: Transaction[]) {
  const map: Record<string, number> = {};
  transactions
    .filter((t) => t.amount < 0)
    .forEach((t) => {
      map[t.category] = (map[t.category] || 0) + Math.abs(t.amount);
    });
  return Object.entries(map)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}
