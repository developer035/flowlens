import { MonthlyData } from '@/types';

/**
 * Simple OLS linear regression: predict next N months of spending
 * Based on historical monthly totals
 */
export function linearForecast(
  monthlyData: MonthlyData[],
  monthsOut: number = 6
): { month: string; predicted: number }[] {
  if (monthlyData.length < 2) {
    // If insufficient history, use average
    const avg = monthlyData.length > 0 ? monthlyData[0].total : 0;
    return Array.from({ length: monthsOut }, (_, i) => ({
      month: `M+${i + 1}`,
      predicted: avg,
    }));
  }

  // OLS: fit y = a + b*x where x = month index (0, 1, 2, ...) and y = total
  const n = monthlyData.length;
  const xVals = Array.from({ length: n }, (_, i) => i);
  const yVals = monthlyData.map((m) => m.total);

  const xMean = xVals.reduce((s, x) => s + x, 0) / n;
  const yMean = yVals.reduce((s, y) => s + y, 0) / n;

  const numerator = xVals.reduce((s, x, i) => s + (x - xMean) * (yVals[i] - yMean), 0);
  const denominator = xVals.reduce((s, x) => s + Math.pow(x - xMean, 2), 0);

  const slope = denominator !== 0 ? numerator / denominator : 0;
  const intercept = yMean - slope * xMean;

  // Predict next monthsOut months
  const result: { month: string; predicted: number }[] = [];
  for (let i = 0; i < monthsOut; i++) {
    const xNext = n + i;
    const predicted = Math.max(0, Math.round(intercept + slope * xNext));
    result.push({
      month: `M+${i + 1}`,
      predicted,
    });
  }

  return result;
}

/**
 * Predict next-month spending per category by scaling current shares
 * by the predicted total spending
 */
export function predictByCategory(
  categoryData: { name: string; value: number }[],
  predictedTotal: number,
  currentTotal: number
): { name: string; current: number; predicted: number }[] {
  if (currentTotal === 0) {
    return categoryData.map((c) => ({
      name: c.name,
      current: c.value,
      predicted: c.value,
    }));
  }

  const factor = predictedTotal / currentTotal;
  return categoryData.map((c) => ({
    name: c.name,
    current: c.value,
    predicted: Math.round(c.value * factor),
  }));
}

/**
 * Generate confidence interval bounds (simple approach: ±% of prediction)
 */
export function forecastConfidence(predicted: number, confidencePercent: number = 15) {
  const delta = Math.round((predicted * confidencePercent) / 100);
  return {
    lower: Math.max(0, predicted - delta),
    upper: predicted + delta,
  };
}
