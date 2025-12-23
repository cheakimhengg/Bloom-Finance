import { createClient } from '@/lib/supabase/server';
import { TransactionsClient } from '@/components/transactions/transactions-client';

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

  // Fetch all categories for filtering
  const { data: categories } = await supabase
    .from('categories')
    .select('id, name, emoji')
    .order('name');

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
    <TransactionsClient
      initialTransactions={transformedTransactions}
      categories={categories || []}
      currency={profile?.currency || 'USD'}
    />
  );
}
