/**
 * Calculate Safe-to-Spend amount
 * Formula: Current Balance - Upcoming Bills - Goal Allocations
 */
export function calculateSafeToSpend(params: {
  balance: number;
  upcomingBills: number;
  goalAllocations: number;
}): number {
  const { balance, upcomingBills, goalAllocations } = params;
  return Math.max(0, balance - upcomingBills - goalAllocations);
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Get playful message based on Safe-to-Spend amount
 */
export function getSafeToSpendMessage(amount: number): string {
  if (amount === 0) {
    return "You're all allocated! Time to save or earn more 💪";
  }
  if (amount < 50) {
    return 'Almost there! Keep saving 🌱';
  }
  if (amount < 200) {
    return 'Looking good! Stay on track 🎯';
  }
  if (amount < 500) {
    return "Nice cushion! You're doing great 🌟";
  }
  return 'Excellent! You have healthy spending room 🎉';
}
