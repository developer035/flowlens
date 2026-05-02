import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { transactions, monthlyData, totalSpent } = await req.json();

    const categoryBreakdown = Object.entries(
      transactions
        .filter((t: { amount: number }) => t.amount < 0)
        .reduce((acc: Record<string, number>, t: { category: string; amount: number }) => {
          acc[t.category] = (acc[t.category] || 0) + Math.abs(t.amount);
          return acc;
        }, {})
    )
      .sort(([, a], [, b]) => (b as number) - (a as number))
      .map(([cat, amt]) => `${cat}: ₹${Math.round(amt as number).toLocaleString('en-IN')}`)
      .join('\n');

    const monthlyTrend = monthlyData
      .map((m: { month: string; total: number }) => `${m.month}: ₹${Math.round(m.total).toLocaleString('en-IN')}`)
      .join(', ');

    const prompt = `You are a personal finance AI for an Indian user. Analyze this spending data and return ONLY valid JSON with no markdown, no code blocks, no explanation.

SPENDING DATA:
- Total spent (last 3 months): ₹${Math.round(totalSpent).toLocaleString('en-IN')}
- Monthly trend: ${monthlyTrend}
- Category breakdown:
${categoryBreakdown}

Return this exact JSON structure:
{
  "prediction": {
    "nextMonthTotal": <number: predicted spend for next month in rupees>,
    "confidence": <"low" | "medium" | "high">,
    "reasoning": <string: one punchy sentence explaining the prediction, max 15 words>
  },
  "insights": [
    {
      "title": <string: max 4 words, no punctuation>,
      "body": <string: max 20 words, specific and actionable, mention rupee amounts where possible>,
      "type": <"warning" | "tip" | "success">,
      "saving": <number: optional, rupees saveable per month>
    },
    { "title": "...", "body": "...", "type": "tip", "saving": 0 },
    { "title": "...", "body": "...", "type": "success" }
  ],
  "topCategory": <string: the highest spending category name>,
  "savingOpportunity": <number: total rupees user could realistically save>,
  "spendingPersonality": <string: a creative 3-word label like "The Weekend Splurger" or "The Delivery Addict">
}

Rules:
- All amounts in Indian Rupees (integers, no decimals)
- Be specific — mention actual categories and amounts
- Insights must be genuinely actionable, not generic
- One insight should be a warning, one a tip, one a success/positive observation`;

    const message = await client.messages.create({
      model: 'claude-sonnet-4-5',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    });

    const text = message.content[0].type === 'text' ? message.content[0].text : '';
    const cleaned = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const analysis = JSON.parse(cleaned);

    return NextResponse.json({ success: true, analysis });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Analysis failed';
    console.error('Analysis error:', error);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
