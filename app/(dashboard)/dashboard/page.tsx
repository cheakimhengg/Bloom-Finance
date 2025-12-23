import { createClient } from '@/lib/supabase/server';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { signOut } from '@/actions/auth.actions';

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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Welcome back, {profile?.display_name}! 👋
          </h1>
          <p className="text-muted-foreground">
            Let's make today financially awesome
          </p>
        </div>
        <form action={signOut}>
          <Button variant="outline" type="submit">
            Sign Out
          </Button>
        </form>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Active Goals</CardTitle>
            <CardDescription>Your financial targets</CardDescription>
          </CardHeader>
          <CardContent>
            {goals && goals.length > 0 ? (
              <div className="space-y-2">
                {goals.map((goal) => (
                  <div
                    key={goal.id}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <div>
                      <div className="font-medium">{goal.name}</div>
                      <div className="text-sm text-muted-foreground">
                        ${goal.current_amount} / ${goal.target_amount}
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
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                No active goals yet. Create your first goal to get started!
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>What would you like to do?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button className="w-full" disabled>
              Add Transaction
            </Button>
            <Button variant="outline" className="w-full" disabled>
              Set New Goal
            </Button>
            <Button variant="outline" className="w-full" disabled>
              Link Bank Account
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Coming Soon</CardTitle>
            <CardDescription>Features in development</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              <li>📊 Spending breakdown</li>
              <li>💡 AI-powered tips</li>
              <li>🏆 Badges & achievements</li>
              <li>🧾 Bill splitting</li>
              <li>📈 Financial insights</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-gradient-to-r from-green-50 to-emerald-50">
        <CardHeader>
          <CardTitle>🎉 You've completed onboarding!</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Great job! Phase 3 implementation is complete. The dashboard and
            other features will be built in the next phases.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
