import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CategoryPieChart } from './category-pie-chart';
import type { CategorySpending } from '@/lib/utils/category-spending';
import { formatCurrency } from '@/lib/utils/safe-to-spend';

interface SpendingBreakdownCardProps {
  data: CategorySpending[];
  currency?: string;
}

export function SpendingBreakdownCard({
  data,
  currency = 'USD',
}: SpendingBreakdownCardProps) {
  const total = data.reduce((sum, cat) => sum + cat.amount, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending Breakdown 📊</CardTitle>
        <CardDescription>
          Where your money went this month
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <CategoryPieChart data={data} />

        {data.length > 0 && (
          <div className="space-y-2">
            <div className="text-sm font-medium">Top Categories:</div>
            {data.slice(0, 3).map((category) => (
              <div
                key={category.name}
                className="flex items-center justify-between rounded-lg border p-2"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{category.emoji}</span>
                  <span className="text-sm font-medium">{category.name}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold">
                    {formatCurrency(category.amount, currency)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {category.percentage.toFixed(0)}%
                  </div>
                </div>
              </div>
            ))}
            <div className="border-t pt-2">
              <div className="flex justify-between font-bold">
                <span>Total Spent</span>
                <span>{formatCurrency(total, currency)}</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
