import { createClient } from '@/lib/supabase/server';
import { SettingsClient } from '@/components/settings/settings-client';

export default async function SettingsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', user?.id)
    .single();

  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', user?.id)
    .single();

  const tier = subscription?.tier || 'free';

  return (
    <SettingsClient
      user={{
        email: user?.email,
        created_at: user?.created_at,
      }}
      profile={{
        display_name: profile?.display_name,
        currency: profile?.currency,
      }}
      tier={tier}
    />
  );
}
