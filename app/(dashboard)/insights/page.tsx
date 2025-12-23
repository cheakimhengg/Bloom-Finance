import { createClient } from '@/lib/supabase/server';
import { InsightsClient } from '@/components/insights/insights-client';
import { getSpendingInsights } from '@/actions/insights.actions';

export default async function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>;
}) {
  const supabase = await createClient();
  const params = await searchParams;

  const { data: profile } = await supabase
    .from('profiles')
    .select('currency')
    .single();

  const timeRange = (params.range as 'week' | 'month' | 'year') || 'month';
  const insights = await getSpendingInsights(timeRange);

  if (insights.error) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <p className="text-muted-foreground">{insights.error}</p>
      </div>
    );
  }

  return (
    <InsightsClient
      insights={insights.data!}
      currency={profile?.currency || 'USD'}
    />
  );
}
