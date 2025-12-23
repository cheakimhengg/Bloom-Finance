import { createClient } from '@/lib/supabase/server';
import { BillSplitClient } from '@/components/bill-split/bill-split-client';

export default async function BillSplitPage() {
  const supabase = await createClient();

  const { data: profile } = await supabase
    .from('profiles')
    .select('currency')
    .single();

  return <BillSplitClient currency={profile?.currency || 'USD'} />;
}
