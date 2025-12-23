import { createClient } from '@/lib/supabase/server';
import { ExportClient } from '@/components/export/export-client';

export default async function ExportPage() {
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from('profiles')
    .select('currency, display_name')
    .single();

  return (
    <ExportClient
      currency={profile?.currency || 'USD'}
      displayName={profile?.display_name || 'User'}
    />
  );
}
