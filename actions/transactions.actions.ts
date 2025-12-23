'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function createTransaction(data: {
  amount: number;
  merchant: string;
  categoryId: string;
  date: string;
  note?: string;
  type: 'income' | 'expense';
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const { error } = await supabase.from('transactions').insert({
    user_id: user.id,
    amount: data.amount,
    merchant: data.merchant,
    category_id: data.categoryId,
    date: data.date,
    note: data.note,
    type: data.type,
    source: 'manual',
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/dashboard');
  revalidatePath('/transactions');
  return { success: true };
}

export async function updateTransaction(
  transactionId: string,
  data: {
    amount?: number;
    merchant?: string;
    categoryId?: string;
    date?: string;
    note?: string;
    type?: 'income' | 'expense';
  }
) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const updateData: Record<string, unknown> = {};
  if (data.amount !== undefined) updateData.amount = data.amount;
  if (data.merchant !== undefined) updateData.merchant = data.merchant;
  if (data.categoryId !== undefined) updateData.category_id = data.categoryId;
  if (data.date !== undefined) updateData.date = data.date;
  if (data.note !== undefined) updateData.note = data.note;
  if (data.type !== undefined) updateData.type = data.type;

  const { error } = await supabase
    .from('transactions')
    .update(updateData)
    .eq('id', transactionId)
    .eq('user_id', user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/dashboard');
  revalidatePath('/transactions');
  return { success: true };
}

export async function deleteTransaction(transactionId: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const { error } = await supabase
    .from('transactions')
    .delete()
    .eq('id', transactionId)
    .eq('user_id', user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/dashboard');
  revalidatePath('/transactions');
  return { success: true };
}

export async function getMerchantSuggestions() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated', data: [] };
  }

  const { data, error } = await supabase
    .from('transactions')
    .select('merchant')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) {
    return { error: error.message, data: [] };
  }

  // Get unique merchants
  const uniqueMerchants = Array.from(
    new Set(data.map((t) => t.merchant))
  ).filter(Boolean);

  return { data: uniqueMerchants, error: null };
}
