'use server';

import { createClient } from '@/lib/supabase/server';

export async function getSpendingInsights(timeRange: 'week' | 'month' | 'year' = 'month') {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  // Calculate date range
  const now = new Date();
  const startDate = new Date();

  switch (timeRange) {
    case 'week':
      startDate.setDate(now.getDate() - 7);
      break;
    case 'month':
      startDate.setMonth(now.getMonth() - 1);
      break;
    case 'year':
      startDate.setFullYear(now.getFullYear() - 1);
      break;
  }

  // Fetch transactions with categories
  const { data: transactions, error } = await supabase
    .from('transactions')
    .select(`
      *,
      categories (
        id,
        name,
        emoji,
        color,
        type
      )
    `)
    .eq('user_id', user.id)
    .gte('date', startDate.toISOString().split('T')[0])
    .order('date', { ascending: false });

  if (error) {
    return { error: error.message };
  }

  // Calculate insights
  const expenseTransactions = transactions?.filter(
    (t) => t.categories?.type === 'expense' && t.amount > 0
  ) || [];

  const incomeTransactions = transactions?.filter(
    (t) => t.categories?.type === 'income' && t.amount > 0
  ) || [];

  const totalExpenses = expenseTransactions.reduce((sum, t) => sum + Number(t.amount), 0);
  const totalIncome = incomeTransactions.reduce((sum, t) => sum + Number(t.amount), 0);

  // Category breakdown
  const categoryMap = new Map<string, {
    name: string;
    emoji: string;
    color: string;
    total: number;
    count: number;
  }>();

  expenseTransactions.forEach((t) => {
    if (t.categories) {
      const key = t.categories.id;
      const existing = categoryMap.get(key) || {
        name: t.categories.name,
        emoji: t.categories.emoji,
        color: t.categories.color,
        total: 0,
        count: 0,
      };

      existing.total += Number(t.amount);
      existing.count += 1;
      categoryMap.set(key, existing);
    }
  });

  const categoryBreakdown = Array.from(categoryMap.values())
    .sort((a, b) => b.total - a.total)
    .map(cat => ({
      ...cat,
      percentage: totalExpenses > 0 ? (cat.total / totalExpenses) * 100 : 0,
    }));

  // Daily spending trend
  const dailyMap = new Map<string, number>();
  expenseTransactions.forEach((t) => {
    const date = t.date;
    dailyMap.set(date, (dailyMap.get(date) || 0) + Number(t.amount));
  });

  const dailySpending = Array.from(dailyMap.entries())
    .map(([date, amount]) => ({ date, amount }))
    .sort((a, b) => a.date.localeCompare(b.date));

  // Top merchants
  const merchantMap = new Map<string, { name: string; total: number; count: number }>();
  expenseTransactions.forEach((t) => {
    const existing = merchantMap.get(t.merchant_name) || {
      name: t.merchant_name,
      total: 0,
      count: 0,
    };
    existing.total += Number(t.amount);
    existing.count += 1;
    merchantMap.set(t.merchant_name, existing);
  });

  const topMerchants = Array.from(merchantMap.values())
    .sort((a, b) => b.total - a.total)
    .slice(0, 10);

  // Calculate averages
  const daysInPeriod = Math.ceil((now.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const avgDailySpending = totalExpenses / Math.max(daysInPeriod, 1);

  return {
    success: true,
    data: {
      totalExpenses,
      totalIncome,
      netIncome: totalIncome - totalExpenses,
      transactionCount: transactions?.length || 0,
      categoryBreakdown,
      dailySpending,
      topMerchants,
      avgDailySpending,
      timeRange,
    },
  };
}
