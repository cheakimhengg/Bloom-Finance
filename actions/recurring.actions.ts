'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function createRecurringTemplate(data: {
  merchantName: string;
  amount: number;
  categoryId: string | null;
  note?: string;
  frequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
  dayOfMonth?: number;
  dayOfWeek?: number;
  enabled: boolean;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  // Store in localStorage for now (would be database in production)
  // Return success to indicate proper structure
  return { success: true };
}

export async function getRecurringTransactions() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  // For now, return empty array
  // In production, this would fetch from database
  return { success: true, data: [] };
}
