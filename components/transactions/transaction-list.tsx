'use client';

import { TransactionCard } from './transaction-card';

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

interface TransactionListProps {
  transactions: Transaction[];
  currency?: string;
  onRefresh?: () => void;
}

export function TransactionList({
  transactions,
  currency = 'USD',
  onRefresh,
}: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="text-6xl mb-4">📝</div>
        <h3 className="text-lg font-semibold mb-2">No transactions yet</h3>
        <p className="text-sm text-muted-foreground max-w-sm">
          Start tracking your finances by adding your first transaction!
        </p>
      </div>
    );
  }

  // Group transactions by date
  const groupedTransactions: Record<string, Transaction[]> = {};

  transactions.forEach((transaction) => {
    const dateKey = new Date(transaction.date).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });

    if (!groupedTransactions[dateKey]) {
      groupedTransactions[dateKey] = [];
    }

    groupedTransactions[dateKey].push(transaction);
  });

  return (
    <div className="space-y-6">
      {Object.entries(groupedTransactions).map(([date, dayTransactions]) => (
        <div key={date} className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-muted-foreground">
              {date}
            </h3>
            <div className="text-sm text-muted-foreground">
              {dayTransactions.length} transaction{dayTransactions.length !== 1 ? 's' : ''}
            </div>
          </div>

          <div className="space-y-2">
            {dayTransactions.map((transaction) => (
              <TransactionCard
                key={transaction.id}
                transaction={transaction}
                currency={currency}
                onDelete={onRefresh}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
