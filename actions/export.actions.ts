'use server';

import { createClient } from '@/lib/supabase/server';

export async function getExportData(
  dataType: 'transactions' | 'goals' | 'all',
  dateRange?: { start?: string; end?: string }
) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  let transactions = null;
  let goals = null;

  // Fetch transactions
  if (dataType === 'transactions' || dataType === 'all') {
    let query = supabase
      .from('transactions')
      .select(`
        *,
        categories (
          name,
          emoji,
          type
        )
      `)
      .eq('user_id', user.id)
      .order('date', { ascending: false });

    if (dateRange?.start) {
      query = query.gte('date', dateRange.start);
    }
    if (dateRange?.end) {
      query = query.lte('date', dateRange.end);
    }

    const { data, error } = await query;

    if (error) {
      return { error: error.message };
    }

    transactions = data;
  }

  // Fetch goals
  if (dataType === 'goals' || dataType === 'all') {
    const { data, error } = await supabase
      .from('goals')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      return { error: error.message };
    }

    goals = data;
  }

  // Get profile for currency
  const { data: profile } = await supabase
    .from('profiles')
    .select('currency, display_name')
    .eq('user_id', user.id)
    .single();

  return {
    success: true,
    data: {
      transactions,
      goals,
      profile: {
        currency: profile?.currency || 'USD',
        displayName: profile?.display_name || 'User',
      },
      exportDate: new Date().toISOString(),
    },
  };
}
