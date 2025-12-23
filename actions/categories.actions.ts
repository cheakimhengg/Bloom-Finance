'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function createCategory(data: {
  name: string;
  emoji: string;
  color: string;
  type: 'income' | 'expense';
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const { error } = await supabase.from('categories').insert({
    name: data.name,
    emoji: data.emoji,
    color: data.color,
    type: data.type,
    is_custom: true,
    user_id: user.id,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/transactions');
  revalidatePath('/dashboard');
  return { success: true };
}

export async function updateCategory(
  categoryId: string,
  data: {
    name?: string;
    emoji?: string;
    color?: string;
  }
) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const { error } = await supabase
    .from('categories')
    .update(data)
    .eq('id', categoryId)
    .eq('user_id', user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/transactions');
  revalidatePath('/dashboard');
  return { success: true };
}

export async function deleteCategory(categoryId: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  // Check if category is in use
  const { count } = await supabase
    .from('transactions')
    .select('*', { count: 'exact', head: true })
    .eq('category_id', categoryId)
    .eq('user_id', user.id);

  if (count && count > 0) {
    return {
      error: `Cannot delete category. It's used by ${count} transaction${
        count > 1 ? 's' : ''
      }.`,
    };
  }

  const { error } = await supabase
    .from('categories')
    .delete()
    .eq('id', categoryId)
    .eq('user_id', user.id)
    .eq('is_custom', true);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/transactions');
  revalidatePath('/dashboard');
  return { success: true };
}

export async function getUserCategories() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { data: null, error: 'Not authenticated' };
  }

  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .or(`user_id.is.null,user_id.eq.${user.id}`)
    .order('name');

  if (error) {
    return { data: null, error: error.message };
  }

  return { data, error: null };
}
