interface Transaction {
  amount: number;
  category: {
    name: string;
    emoji: string;
    color: string;
  };
}

export interface CategorySpending {
  name: string;
  emoji: string;
  amount: number;
  color: string;
  percentage: number;
}

/**
 * Aggregate spending by category
 */
export function aggregateCategorySpending(
  transactions: Transaction[]
): CategorySpending[] {
  const categoryMap = new Map<string, CategorySpending>();
  let total = 0;

  // Aggregate by category
  transactions.forEach((transaction) => {
    const { category, amount } = transaction;
    const existing = categoryMap.get(category.name);

    if (existing) {
      existing.amount += amount;
    } else {
      categoryMap.set(category.name, {
        name: category.name,
        emoji: category.emoji,
        amount,
        color: category.color,
        percentage: 0,
      });
    }
    total += amount;
  });

  // Calculate percentages
  const result = Array.from(categoryMap.values()).map((cat) => ({
    ...cat,
    percentage: total > 0 ? (cat.amount / total) * 100 : 0,
  }));

  // Sort by amount descending
  return result.sort((a, b) => b.amount - a.amount);
}
