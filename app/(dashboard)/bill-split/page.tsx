import { createClient } from '@/lib/supabase/server';
import { BillSplitClient } from '@/components/bill-split/bill-split-client';

export default async function BillSplitPage() {
  const supabase = await createClient();

  const { data: profile, error } = await supabase
    .from('profiles')
    .select('currency')
    .single();

  // Use USD as default if profile doesn't exist or error occurred
  const currency = profile?.currency || 'USD';

  return <BillSplitClient currency={currency} />;
}
