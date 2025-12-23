'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Calendar,
  PieChart,
} from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface InsightsData {
  totalExpenses: number;
  totalIncome: number;
  netIncome: number;
  transactionCount: number;
  categoryBreakdown: {
    name: string;
    emoji: string;
    color: string;
    total: number;
    count: number;
    percentage: number;
  }[];
  dailySpending: { date: string; amount: number }[];
  topMerchants: { name: string; total: number; count: number }[];
  avgDailySpending: number;
  timeRange: string;
}

interface InsightsClientProps {
  insights: InsightsData;
  currency: string;
}

export function InsightsClient({ insights, currency }: InsightsClientProps) {
  const router = useRouter();
  const [selectedRange, setSelectedRange] = useState(insights.timeRange);

  function handleRangeChange(range: string) {
    setSelectedRange(range);
    router.push(`/insights?range=${range}`);
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    }).format(amount);
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Spending Insights 📊</h1>
          <p className="text-muted-foreground">
            Understand your spending patterns and trends
          </p>
        </div>

        <Select value={selectedRange} onValueChange={handleRangeChange}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">Last 7 Days</SelectItem>
            <SelectItem value="month">Last 30 Days</SelectItem>
            <SelectItem value="year">Last Year</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Expenses</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {formatCurrency(insights.totalExpenses)}
            </div>
            <p className="text-xs text-muted-foreground">
              {insights.transactionCount} transactions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {formatCurrency(insights.totalIncome)}
            </div>
            <p className="text-xs text-muted-foreground">
              Income received
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Net Income</CardTitle>
            <DollarSign className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${
              insights.netIncome >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {formatCurrency(insights.netIncome)}
            </div>
            <p className="text-xs text-muted-foreground">
              {insights.netIncome >= 0 ? 'Surplus' : 'Deficit'}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Daily Average</CardTitle>
            <Calendar className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {formatCurrency(insights.avgDailySpending)}
            </div>
            <p className="text-xs text-muted-foreground">
              Average spending per day
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Category Breakdown */}
      {insights.categoryBreakdown.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              <CardTitle>Spending by Category</CardTitle>
            </div>
            <CardDescription>
              Where your money is going
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {insights.categoryBreakdown.map((category, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{category.emoji}</span>
                      <div>
                        <div className="font-medium">{category.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {category.count} transaction{category.count !== 1 ? 's' : ''}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold">
                        {formatCurrency(category.total)}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {category.percentage.toFixed(1)}%
                      </div>
                    </div>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full transition-all duration-300"
                      style={{
                        width: `${category.percentage}%`,
                        backgroundColor: category.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {/* Top Merchants */}
        {insights.topMerchants.length > 0 && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5" />
                <CardTitle>Top Merchants</CardTitle>
              </div>
              <CardDescription>
                Where you spend the most
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {insights.topMerchants.map((merchant, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg border"
                  >
                    <div>
                      <div className="font-medium">{merchant.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {merchant.count} transaction{merchant.count !== 1 ? 's' : ''}
                      </div>
                    </div>
                    <div className="font-semibold">
                      {formatCurrency(merchant.total)}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Daily Spending Trend */}
        {insights.dailySpending.length > 0 && (
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                <CardTitle>Daily Spending</CardTitle>
              </div>
              <CardDescription>
                Recent spending activity
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {insights.dailySpending.slice(-10).reverse().map((day, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted-foreground">
                      {formatDate(day.date)}
                    </span>
                    <span className="font-semibold">
                      {formatCurrency(day.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Empty State */}
      {insights.transactionCount === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="text-6xl mb-4">📊</div>
            <h3 className="text-lg font-semibold mb-2">No data yet</h3>
            <p className="text-sm text-muted-foreground max-w-sm mb-4">
              Start adding transactions to see your spending insights and patterns.
            </p>
            <Button onClick={() => router.push('/transactions')}>
              Add Transactions
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Coming Soon */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950">
        <CardHeader>
          <CardTitle>🚀 More Insights Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li>
              📈 <strong>Interactive Charts</strong> - Visual graphs and trends
            </li>
            <li>
              🔮 <strong>Spending Predictions</strong> - AI-powered forecasts
            </li>
            <li>
              🎯 <strong>Budget Tracking</strong> - Compare actual vs planned spending
            </li>
            <li>
              📅 <strong>Monthly Comparisons</strong> - See how spending changes over time
            </li>
            <li>
              💡 <strong>Smart Suggestions</strong> - Personalized money-saving tips
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
