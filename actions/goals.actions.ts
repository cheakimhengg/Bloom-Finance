'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function createGoal(data: {
  goalType: string;
  name: string;
  targetAmount: number;
  journeyTheme: 'money_tree' | 'dream_island' | 'rocket';
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const { error } = await supabase.from('goals').insert({
    user_id: user.id,
    goal_type: data.goalType,
    name: data.name,
    target_amount: data.targetAmount,
    current_amount: 0,
    journey_theme: data.journeyTheme,
    completed: false,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/goals');
  return { success: true };
}

export async function updateGoalProgress(goalId: string, amount: number) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  // Get current goal
  const { data: goal, error: fetchError } = await supabase
    .from('goals')
    .select('*')
    .eq('id', goalId)
    .eq('user_id', user.id)
    .single();

  if (fetchError || !goal) {
    return { error: 'Goal not found' };
  }

  const newAmount = goal.current_amount + amount;
  const isCompleted = newAmount >= goal.target_amount;

  const { error } = await supabase
    .from('goals')
    .update({
      current_amount: newAmount,
      completed: isCompleted,
    })
    .eq('id', goalId)
    .eq('user_id', user.id);

  if (error) {
    return { error: error.message };
  }

  // Award badge if completed
  if (isCompleted && !goal.completed) {
    await supabase.from('badges').insert({
      user_id: user.id,
      badge_type: 'goal_completed',
    });
  }

  revalidatePath('/goals');
  revalidatePath('/dashboard');
  return { success: true, completed: isCompleted };
}

export async function updateGoal(
  goalId: string,
  data: {
    name?: string;
    targetAmount?: number;
    journeyTheme?: 'money_tree' | 'dream_island' | 'rocket';
  }
) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const updateData: {
    name?: string;
    target_amount?: number;
    journey_theme?: string;
  } = {};

  if (data.name !== undefined) {
    updateData.name = data.name;
  }

  if (data.targetAmount !== undefined) {
    updateData.target_amount = data.targetAmount;
  }

  if (data.journeyTheme !== undefined) {
    updateData.journey_theme = data.journeyTheme;
  }

  const { error } = await supabase
    .from('goals')
    .update(updateData)
    .eq('id', goalId)
    .eq('user_id', user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/goals');
  revalidatePath('/dashboard');
  return { success: true };
}

export async function deleteGoal(goalId: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const { error } = await supabase
    .from('goals')
    .delete()
    .eq('id', goalId)
    .eq('user_id', user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/goals');
  revalidatePath('/dashboard');
  return { success: true };
}
