'use client';

import { useState, useMemo } from 'react';
import { TransactionFilters } from './transaction-filters';
import { TransactionList } from './transaction-list';
import { AddTransactionButton } from './add-transaction-button';
import { RecurringInfoCard } from './recurring-info-card';
import { BulkActionsCard } from './bulk-actions-card';

interface Transaction {
  id: string;
  amount: number;
  merchant: string;
  date: string;
  note?: string;
  type: 'income' | 'expense';
  category_id: string;
  category: {
    name: string;
    emoji: string;
    color: string;
  };
}

interface Category {
  id: string;
  name: string;
  emoji: string;
}

interface TransactionsClientProps {
  initialTransactions: Transaction[];
  categories: Category[];
  currency: string;
}

export function TransactionsClient({
  initialTransactions,
  categories,
  currency,
}: TransactionsClientProps) {
  const [filters, setFilters] = useState({
    search: '',
    type: 'all' as 'all' | 'income' | 'expense',
    dateRange: 'all' as 'all' | '7days' | '30days' | '90days' | 'year',
    categoryId: 'all',
  });

  const filteredTransactions = useMemo(() => {
    let filtered = [...initialTransactions];

    // Search filter
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.merchant.toLowerCase().includes(searchLower) ||
          t.note?.toLowerCase().includes(searchLower)
      );
    }

    // Type filter
    if (filters.type !== 'all') {
      filtered = filtered.filter((t) => t.type === filters.type);
    }

    // Category filter
    if (filters.categoryId !== 'all') {
      filtered = filtered.filter((t) => t.category_id === filters.categoryId);
    }

    // Date range filter
    if (filters.dateRange !== 'all') {
      const now = new Date();
      const cutoffDate = new Date();

      switch (filters.dateRange) {
        case '7days':
          cutoffDate.setDate(now.getDate() - 7);
          break;
        case '30days':
          cutoffDate.setDate(now.getDate() - 30);
          break;
        case '90days':
          cutoffDate.setDate(now.getDate() - 90);
          break;
        case 'year':
          cutoffDate.setFullYear(now.getFullYear(), 0, 1);
          break;
      }

      filtered = filtered.filter(
        (t) => new Date(t.date) >= cutoffDate
      );
    }

    return filtered;
  }, [initialTransactions, filters]);

  const totalAmount = useMemo(() => {
    return filteredTransactions.reduce((sum, t) => {
      return sum + (t.type === 'income' ? t.amount : -t.amount);
    }, 0);
  }, [filteredTransactions]);

  const stats = useMemo(() => {
    const income = filteredTransactions
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = filteredTransactions
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return { income, expense, net: income - expense };
  }, [filteredTransactions]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Transactions 💸</h1>
          <p className="text-muted-foreground">
            Track all your income and expenses
          </p>
        </div>
        <AddTransactionButton />
      </div>

      {/* Stats Summary */}
      {initialTransactions.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="rounded-lg border bg-card p-4">
            <div className="text-sm text-muted-foreground">Total Income</div>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              +{new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency,
              }).format(stats.income)}
            </div>
          </div>

          <div className="rounded-lg border bg-card p-4">
            <div className="text-sm text-muted-foreground">Total Expenses</div>
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              -{new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency,
              }).format(stats.expense)}
            </div>
          </div>

          <div className="rounded-lg border bg-card p-4">
            <div className="text-sm text-muted-foreground">Net</div>
            <div className={`text-2xl font-bold ${
              stats.net >= 0
                ? 'text-green-600 dark:text-green-400'
                : 'text-red-600 dark:text-red-400'
            }`}>
              {stats.net >= 0 ? '+' : ''}{new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency,
              }).format(stats.net)}
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <TransactionFilters
        onFilterChange={setFilters}
        categories={categories}
      />

      {/* Results count */}
      {filters.search || filters.type !== 'all' || filters.dateRange !== 'all' || filters.categoryId !== 'all' ? (
        <div className="text-sm text-muted-foreground">
          Showing {filteredTransactions.length} of {initialTransactions.length} transactions
        </div>
      ) : null}

      {/* Transaction List */}
      <TransactionList transactions={filteredTransactions as any} currency={currency} />

      {/* Recurring Transactions */}
      <RecurringInfoCard />

      {/* Bulk Actions */}
      <BulkActionsCard />
    </div>
  );
}
