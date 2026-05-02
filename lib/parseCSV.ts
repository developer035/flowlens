import Papa from 'papaparse';
import { Transaction } from '@/types';
import { categorize } from './categorize';

export function parseCSV(file: File): Promise<Transaction[]> {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const transactions = normalizeRows(results.data as Record<string, string>[]);
          if (transactions.length < 5) {
            reject(new Error('NOT_ENOUGH_DATA'));
          } else {
            resolve(transactions);
          }
        } catch (e) {
          reject(new Error('PARSE_ERROR'));
        }
      },
      error: () => reject(new Error('PARSE_ERROR')),
    });
  });
}

function normalizeRows(rows: Record<string, string>[]): Transaction[] {
  return rows
    .map((row) => {
      const date = row['Date'] || row['Transaction Date'] || row['Txn Date'] || '';
      const description = row['Description'] || row['Narration'] || row['Particulars'] || '';
      const debit =
        parseFloat(row['Debit'] || row['Debit Amount'] || row['Withdrawal'] || '0') || 0;
      const credit =
        parseFloat(row['Credit'] || row['Credit Amount'] || row['Deposit'] || '0') || 0;
      const amount = credit > 0 ? credit : -debit;

      return {
        date: normalizeDate(date),
        description: description.trim(),
        amount,
        category: categorize(description),
        merchant: extractMerchant(description),
      };
    })
    .filter((t) => t.date && t.amount !== 0)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

function normalizeDate(raw: string): string {
  const parts = raw.split(/[\/\-]/);
  if (parts.length !== 3) return raw;
  if (parts[0].length === 4) return raw; // already YYYY-MM-DD
  return `${parts[2]}-${parts[1].padStart(2, '0')}-${parts[0].padStart(2, '0')}`;
}

function extractMerchant(desc: string): string {
  return desc.split(/[\*\/\-]/)[0].trim().slice(0, 30);
}
