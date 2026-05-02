import { Category } from '@/types';

const RULES: Array<{ keywords: string[]; category: Category }> = [
  { keywords: ['swiggy', 'zomato', 'restaurant', 'cafe', 'food', 'pizza', 'burger', 'dhaba', 'hotel', 'biryani', 'dominos', 'kfc', 'mcdonalds', 'starbucks', 'blinkit', 'zepto', 'instamart', 'bigbasket', 'grocer'], category: 'Food & Dining' },
  { keywords: ['uber', 'ola', 'rapido', 'metro', 'irctc', 'railway', 'bus', 'petrol', 'fuel', 'parking', 'toll', 'indigo', 'airindia', 'spicejet', 'makemytrip', 'redbus'], category: 'Transport' },
  { keywords: ['amazon', 'flipkart', 'myntra', 'meesho', 'ajio', 'nykaa', 'snapdeal', 'shopping', 'mall', 'store', 'fashion', 'clothes', 'shoes'], category: 'Shopping' },
  { keywords: ['netflix', 'spotify', 'youtube', 'prime', 'hotstar', 'disney', 'zee5', 'sonyliv', 'movie', 'pvr', 'inox', 'bookmyshow', 'game', 'steam'], category: 'Entertainment' },
  { keywords: ['electricity', 'water', 'broadband', 'jio', 'airtel', 'vi', 'bsnl', 'recharge', 'bill', 'dth', 'tata', 'reliance', 'gas', 'cylinder'], category: 'Utilities' },
  { keywords: ['pharmacy', 'medical', 'hospital', 'doctor', 'clinic', 'apollo', 'fortis', 'medplus', 'netmeds', 'practo', 'health', 'medicine'], category: 'Health' },
  { keywords: ['rent', 'housing', 'pg', 'paying guest', 'maintenance', 'society'], category: 'Rent' },
  { keywords: ['salary', 'credit', 'neft', 'imps', 'rtgs', 'refund', 'cashback', 'interest', 'dividend', 'freelance', 'payment received'], category: 'Income' },
];

export function categorize(description: string): Category {
  const lower = description.toLowerCase();
  for (const rule of RULES) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return rule.category;
    }
  }
  return 'Others';
}
