import { createClient } from '@/lib/supabase/server';
import { BudgetsClient } from '@/components/budgets/budgets-client';

export default async function BudgetsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Get current month's transactions with categories
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

  const { data: transactions } = await supabase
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
    .eq('user_id', user?.id)
    .gte('date', startOfMonth.toISOString().split('T')[0])
    .lte('date', endOfMonth.toISOString().split('T')[0]);

  const { data: profile } = await supabase
    .from('profiles')
    .select('currency')
    .single();

  return (
    <BudgetsClient
      transactions={transactions || []}
      currency={profile?.currency || 'USD'}
    />
  );
}
