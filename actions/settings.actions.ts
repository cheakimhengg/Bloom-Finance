'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

export async function updateProfile(data: {
  displayName?: string;
  currency?: string;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const updateData: { display_name?: string; currency?: string } = {};

  if (data.displayName !== undefined) {
    updateData.display_name = data.displayName;
  }

  if (data.currency !== undefined) {
    updateData.currency = data.currency;
  }

  const { error } = await supabase
    .from('profiles')
    .update(updateData)
    .eq('user_id', user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/settings');
  revalidatePath('/dashboard');
  return { success: true };
}

export async function updateNotificationSettings(data: {
  emailNotifications?: boolean;
  pushNotifications?: boolean;
  weeklyDigest?: boolean;
  goalMilestones?: boolean;
  billReminders?: boolean;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: 'Not authenticated' };
  }

  const { error } = await supabase
    .from('user_settings')
    .upsert({
      user_id: user.id,
      email_notifications: data.emailNotifications,
      push_notifications: data.pushNotifications,
      weekly_digest: data.weeklyDigest,
      goal_milestones: data.goalMilestones,
      bill_reminders: data.billReminders,
    })
    .eq('user_id', user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath('/settings');
  return { success: true };
}
