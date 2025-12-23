'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function updateCurrency(currency: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const { error } = await supabase
    .from('profiles')
    .update({ currency })
    .eq('user_id', user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/onboarding');
  return { success: true };
}

export async function saveFirstGoal(data: {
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

  // Create the goal
  const { error: goalError } = await supabase.from('goals').insert({
    user_id: user.id,
    goal_type: data.goalType,
    name: data.name,
    target_amount: data.targetAmount,
    current_amount: 0,
    journey_theme: data.journeyTheme,
    completed: false,
  });

  if (goalError) {
    return { error: goalError.message };
  }

  // Mark onboarding as completed
  const { error: profileError } = await supabase
    .from('profiles')
    .update({ onboarding_completed: true })
    .eq('user_id', user.id);

  if (profileError) {
    return { error: profileError.message };
  }

  // Award "First Goal" badge
  await supabase.from('badges').insert({
    user_id: user.id,
    badge_type: 'first_goal',
  });

  revalidatePath('/');
  return { success: true };
}

export async function completeOnboarding() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const { error } = await supabase
    .from('profiles')
    .update({ onboarding_completed: true })
    .eq('user_id', user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/');
  return { success: true };
}
