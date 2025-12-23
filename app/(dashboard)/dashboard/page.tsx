import { createClient } from '@/lib/supabase/server';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { SafeToSpendCard } from '@/components/dashboard/safe-to-spend-card';
import { SpendingBreakdownCard } from '@/components/dashboard/spending-breakdown-card';
import { HabitSpotlightCard } from '@/components/dashboard/habit-spotlight-card';
import { QuickActionsCard } from '@/components/dashboard/quick-actions-card';
import { calculateSafeToSpend } from '@/lib/utils/safe-to-spend';
import { aggregateCategorySpending } from '@/lib/utils/category-spending';
import { detectHabits } from '@/lib/utils/habit-detector';

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', user?.id)
    .single();

  const { data: goals } = await supabase
    .from('goals')
    .select('*')
    .eq('user_id', user?.id)
    .eq('completed', false);

  // Fetch transactions for analytics (last 30 days)
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const { data: transactions } = await supabase
    .from('transactions')
    .select('*, categories(name, emoji, color)')
    .eq('user_id', user?.id)
    .gte('date', thirtyDaysAgo.toISOString())
    .order('date', { ascending: false });

  const { data: categories } = await supabase
    .from('categories')
    .select('*')
    .eq('user_id', user?.id);

  // Calculate Safe-to-Spend (mock data for now - will integrate real bank data in Phase 5)
  const mockBalance = 2500;
  const goalAllocations = goals?.reduce((sum, goal) => {
    const monthlyAllocation = (goal.target_amount - goal.current_amount) / 12;
    return sum + monthlyAllocation;
  }, 0) || 0;

  const safeToSpend = calculateSafeToSpend({
    balance: mockBalance,
    upcomingBills: 450, // Mock upcoming bills
    goalAllocations,
  });

  // Aggregate category spending
  const categorySpending = transactions
    ? aggregateCategorySpending(
        transactions.map((t) => ({
          ...t,
          category: {
            name: t.categories?.name || 'Uncategorized',
            emoji: t.categories?.emoji || '❓',
            color: t.categories?.color || '#6B7280',
          },
        }))
      )
    : [];

  // Detect spending habits
  const habit = transactions ? detectHabits(transactions) : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Welcome back, {profile?.display_name}! 👋
        </h1>
        <p className="text-muted-foreground">
          Let&apos;s make today financially awesome
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <SafeToSpendCard
          amount={safeToSpend}
          currency={profile?.currency || 'USD'}
          balance={mockBalance}
          upcomingBills={450}
          goalAllocations={goalAllocations}
        />

        <SpendingBreakdownCard data={categorySpending} />

        <HabitSpotlightCard
          habit={habit}
          currency={profile?.currency || 'USD'}
        />

        <Card>
          <CardHeader>
            <CardTitle>Active Goals</CardTitle>
            <CardDescription>Your financial targets</CardDescription>
          </CardHeader>
          <CardContent>
            {goals && goals.length > 0 ? (
              <div className="space-y-2">
                {goals.map((goal) => {
                  const progress = (goal.current_amount / goal.target_amount) * 100;
                  return (
                    <div
                      key={goal.id}
                      className="rounded-lg border p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">{goal.name}</div>
                          <div className="text-sm text-muted-foreground">
                            ${goal.current_amount.toFixed(2)} / ${goal.target_amount.toFixed(2)}
                          </div>
                        </div>
                        <div className="text-2xl">
                          {goal.journey_theme === 'money_tree'
                            ? '🌳'
                            : goal.journey_theme === 'dream_island'
                            ? '🏝️'
                            : '🚀'}
                        </div>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary transition-all"
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No active goals yet. Create your first goal to get started!
              </p>
            )}
          </CardContent>
        </Card>

        <QuickActionsCard />
      </div>
    </div>
  );
}
