import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  formatCurrency,
  getSafeToSpendMessage,
} from '@/lib/utils/safe-to-spend';

interface SafeToSpendCardProps {
  amount: number;
  currency?: string;
  balance: number;
  upcomingBills: number;
  goalAllocations: number;
}

export function SafeToSpendCard({
  amount,
  currency = 'USD',
  balance,
  upcomingBills,
  goalAllocations,
}: SafeToSpendCardProps) {
  return (
    <Card className="bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-950 dark:to-emerald-950">
      <CardHeader>
        <CardTitle className="text-lg">Safe-to-Spend 💰</CardTitle>
        <CardDescription>What you can spend guilt-free</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="text-4xl font-bold text-primary">
            {formatCurrency(amount, currency)}
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            {getSafeToSpendMessage(amount)}
          </p>
        </div>

        <div className="space-y-2 rounded-lg bg-background/50 p-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Total Balance</span>
            <span className="font-medium">
              {formatCurrency(balance, currency)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">- Upcoming Bills</span>
            <span className="font-medium">
              {formatCurrency(upcomingBills, currency)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">- Goal Savings</span>
            <span className="font-medium">
              {formatCurrency(goalAllocations, currency)}
            </span>
          </div>
          <div className="border-t pt-2">
            <div className="flex justify-between font-bold">
              <span>Safe-to-Spend</span>
              <span className="text-primary">
                {formatCurrency(amount, currency)}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
