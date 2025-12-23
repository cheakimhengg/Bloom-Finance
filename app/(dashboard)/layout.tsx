import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Check if onboarding is completed
  const { data: profile } = await supabase
    .from('profiles')
    .select('onboarding_completed')
    .eq('user_id', user.id)
    .single();

  if (profile && !profile.onboarding_completed) {
    redirect('/onboarding/welcome');
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-8">{children}</div>
    </div>
  );
}
