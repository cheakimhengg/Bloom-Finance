interface Transaction {
  merchant_name: string;
  amount: number;
  date: string;
}

export interface HabitSpotlight {
  merchant: string;
  frequency: number;
  totalSpent: number;
  averageAmount: number;
  message: string;
}

/**
 * Detect spending habits and find recurring merchants
 */
export function detectHabits(
  transactions: Transaction[]
): HabitSpotlight | null {
  if (transactions.length === 0) return null;

  // Group by merchant
  const merchantMap = new Map<
    string,
    { count: number; total: number; dates: string[] }
  >();

  transactions.forEach((transaction) => {
    const existing = merchantMap.get(transaction.merchant_name);
    if (existing) {
      existing.count++;
      existing.total += transaction.amount;
      existing.dates.push(transaction.date);
    } else {
      merchantMap.set(transaction.merchant_name, {
        count: 1,
        total: transaction.amount,
        dates: [transaction.date],
      });
    }
  });

  // Find merchant with highest frequency
  let topMerchant: string | null = null;
  let maxFrequency = 0;

  merchantMap.forEach((data, merchant) => {
    if (data.count > maxFrequency) {
      maxFrequency = data.count;
      topMerchant = merchant;
    }
  });

  if (!topMerchant || maxFrequency < 2) return null;

  const data = merchantMap.get(topMerchant)!;
  const averageAmount = data.total / data.count;

  return {
    merchant: topMerchant,
    frequency: data.count,
    totalSpent: data.total,
    averageAmount,
    message: getHabitMessage(maxFrequency, topMerchant),
  };
}

function getHabitMessage(frequency: number, merchant: string): string {
  if (frequency >= 10) {
    return `You're a regular at ${merchant}! ☕`;
  }
  if (frequency >= 5) {
    return `${merchant} is becoming a habit 🔄`;
  }
  return `You visit ${merchant} often 🛍️`;
}
