import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import type { HabitSpotlight } from '@/lib/utils/habit-detector';
import { formatCurrency } from '@/lib/utils/safe-to-spend';

interface HabitSpotlightCardProps {
  habit: HabitSpotlight | null;
  currency?: string;
}

export function HabitSpotlightCard({
  habit,
  currency = 'USD',
}: HabitSpotlightCardProps) {
  if (!habit) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Habit Spotlight 🔍</CardTitle>
          <CardDescription>
            We'll highlight your spending patterns
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            No patterns detected yet. Keep tracking your spending!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Habit Spotlight 🔍</CardTitle>
        <CardDescription>{habit.message}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-xl font-bold">{habit.merchant}</div>
            <div className="text-sm text-muted-foreground">
              Most frequent merchant
            </div>
          </div>
          <Badge variant="secondary">{habit.frequency}x</Badge>
        </div>

        <div className="space-y-2 rounded-lg bg-muted/50 p-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Visits this month</span>
            <span className="font-medium">{habit.frequency} times</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total spent</span>
            <span className="font-medium">
              {formatCurrency(habit.totalSpent, currency)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Average per visit</span>
            <span className="font-medium">
              {formatCurrency(habit.averageAmount, currency)}
            </span>
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          💡 Tip: Small, frequent purchases add up! Consider if this aligns
          with your goals.
        </p>
      </CardContent>
    </Card>
  );
}
