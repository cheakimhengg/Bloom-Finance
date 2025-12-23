import { createClient } from '@/lib/supabase/server';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { TransactionList } from '@/components/transactions/transaction-list';
import { AddTransactionButton } from '@/components/transactions/add-transaction-button';

export default async function TransactionsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from('profiles')
    .select('currency')
    .eq('user_id', user?.id)
    .single();

  // Fetch transactions with category info
  const { data: transactions } = await supabase
    .from('transactions')
    .select('*, categories(name, emoji, color)')
    .eq('user_id', user?.id)
    .order('date', { ascending: false })
    .limit(100);

  // Transform data for TransactionList component
  const transformedTransactions = transactions?.map((t) => ({
    id: t.id,
    amount: t.amount,
    merchant: t.merchant,
    date: t.date,
    note: t.note,
    type: t.type as 'income' | 'expense',
    category_id: t.category_id,
    category: {
      name: t.categories?.name || 'Uncategorized',
      emoji: t.categories?.emoji || '❓',
      color: t.categories?.color || '#6B7280',
    },
  })) || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Transactions 💸</h1>
          <p className="text-muted-foreground">
            Track all your income and expenses
          </p>
        </div>

        <AddTransactionButton />
      </div>

      <TransactionList
        transactions={transformedTransactions}
        currency={profile?.currency || 'USD'}
      />
    </div>
  );
}
