'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Wallet, TrendingUp, TrendingDown, Edit2, AlertCircle } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

interface Transaction {
  id: string;
  amount: number;
  categories: {
    id: string;
    name: string;
    emoji: string;
    color: string;
    type: string;
  } | null;
}

interface BudgetLimit {
  [categoryId: string]: number;
}

interface BudgetsClientProps {
  transactions: Transaction[];
  currency: string;
}

export function BudgetsClient({ transactions, currency }: BudgetsClientProps) {
  const [budgetLimits, setBudgetLimits] = useState<BudgetLimit>({});
  const [editCategory, setEditCategory] = useState<{
    id: string;
    name: string;
    emoji: string;
    color: string;
  } | null>(null);
  const [editAmount, setEditAmount] = useState('');

  // Load budget limits from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('bloom_budget_limits');
    if (stored) {
      try {
        setBudgetLimits(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse budget limits', e);
      }
    }
  }, []);

  // Save budget limits to localStorage
  function saveBudgetLimit(categoryId: string, amount: number) {
    const newLimits = { ...budgetLimits, [categoryId]: amount };
    setBudgetLimits(newLimits);
    localStorage.setItem('bloom_budget_limits', JSON.stringify(newLimits));
  }

  function handleEditBudget(category: { id: string; name: string; emoji: string; color: string }, currentLimit?: number) {
    setEditCategory(category);
    setEditAmount(currentLimit?.toString() || '');
  }

  function handleSaveBudget() {
    if (editCategory && editAmount) {
      saveBudgetLimit(editCategory.id, parseFloat(editAmount));
      setEditCategory(null);
      setEditAmount('');
    }
  }

  // Calculate spending by category
  const expenseTransactions = transactions.filter(t => t.categories?.type === 'expense');

  const categorySpending = new Map<string, {
    id: string;
    name: string;
    emoji: string;
    color: string;
    spent: number;
    count: number;
  }>();

  expenseTransactions.forEach(t => {
    if (t.categories) {
      const key = t.categories.id;
      const existing = categorySpending.get(key) || {
        id: t.categories.id,
        name: t.categories.name,
        emoji: t.categories.emoji,
        color: t.categories.color,
        spent: 0,
        count: 0,
      };
      existing.spent += Number(t.amount);
      existing.count += 1;
      categorySpending.set(key, existing);
    }
  });

  const categories = Array.from(categorySpending.values());
  const totalSpent = categories.reduce((sum, cat) => sum + cat.spent, 0);
  const totalBudget = Object.values(budgetLimits).reduce((sum, limit) => sum + limit, 0);
  const categoriesWithBudgets = categories.filter(cat => budgetLimits[cat.id]);
  const categoriesWithoutBudgets = categories.filter(cat => !budgetLimits[cat.id]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
    }).format(amount);
  };

  const getPercentage = (spent: number, limit: number) => {
    return Math.min((spent / limit) * 100, 100);
  };

  const getStatus = (spent: number, limit: number) => {
    const percentage = (spent / limit) * 100;
    if (percentage >= 100) return 'over';
    if (percentage >= 80) return 'warning';
    return 'good';
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Budget Planning 💰</h1>
        <p className="text-muted-foreground">
          Set monthly budgets and track your spending by category
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Budget</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalBudget > 0 ? formatCurrency(totalBudget) : 'Not set'}
            </div>
            <p className="text-xs text-muted-foreground">
              For this month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              {formatCurrency(totalSpent)}
            </div>
            <p className="text-xs text-muted-foreground">
              {expenseTransactions.length} transactions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Remaining</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${
              totalBudget - totalSpent >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {totalBudget > 0 ? formatCurrency(totalBudget - totalSpent) : '-'}
            </div>
            <p className="text-xs text-muted-foreground">
              {totalBudget > 0 ? `${((totalSpent / totalBudget) * 100).toFixed(0)}% used` : 'Set budgets to track'}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Categories with Budgets */}
      {categoriesWithBudgets.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Budget Tracking</CardTitle>
            <CardDescription>
              Your spending vs budget by category this month
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {categoriesWithBudgets.map(category => {
              const limit = budgetLimits[category.id];
              const percentage = getPercentage(category.spent, limit);
              const status = getStatus(category.spent, limit);

              return (
                <div key={category.id} className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{category.emoji}</span>
                      <div>
                        <div className="font-medium">{category.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {category.count} transaction{category.count !== 1 ? 's' : ''}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className={`font-semibold ${
                          status === 'over' ? 'text-red-600' :
                          status === 'warning' ? 'text-orange-600' :
                          'text-green-600'
                        }`}>
                          {formatCurrency(category.spent)} / {formatCurrency(limit)}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {percentage.toFixed(0)}% used
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleEditBudget(category, limit)}
                      >
                        <Edit2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Progress
                      value={percentage}
                      className={
                        status === 'over' ? '[&>div]:bg-red-600' :
                        status === 'warning' ? '[&>div]:bg-orange-500' :
                        '[&>div]:bg-green-600'
                      }
                    />
                    {status === 'over' && (
                      <div className="flex items-center gap-2 text-sm text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        Over budget by {formatCurrency(category.spent - limit)}
                      </div>
                    )}
                    {status === 'warning' && (
                      <div className="flex items-center gap-2 text-sm text-orange-600">
                        <AlertCircle className="h-4 w-4" />
                        Approaching limit ({formatCurrency(limit - category.spent)} left)
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {/* Categories without Budgets */}
      {categoriesWithoutBudgets.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Categories Without Budgets</CardTitle>
            <CardDescription>
              Set budget limits for these categories
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {categoriesWithoutBudgets.map(category => (
              <div
                key={category.id}
                className="flex items-center justify-between p-3 rounded-lg border"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{category.emoji}</span>
                  <div>
                    <div className="font-medium">{category.name}</div>
                    <div className="text-sm text-muted-foreground">
                      Spent: {formatCurrency(category.spent)} ({category.count} transactions)
                    </div>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleEditBudget(category)}
                >
                  Set Budget
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Empty State */}
      {categories.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="text-6xl mb-4">💰</div>
            <h3 className="text-lg font-semibold mb-2">No spending data yet</h3>
            <p className="text-sm text-muted-foreground max-w-sm">
              Start adding transactions to see your spending by category and set budgets.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Edit Budget Modal */}
      <Dialog open={!!editCategory} onOpenChange={(open) => !open && setEditCategory(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {editCategory && (
                <>
                  <span className="text-2xl">{editCategory.emoji}</span>
                  Set Budget for {editCategory.name}
                </>
              )}
            </DialogTitle>
            <DialogDescription>
              Set a monthly spending limit for this category
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Monthly Budget Limit</Label>
              <Input
                id="amount"
                type="number"
                placeholder="1000.00"
                min="0"
                step="0.01"
                value={editAmount}
                onChange={(e) => setEditAmount(e.target.value)}
                autoFocus
              />
              <p className="text-xs text-muted-foreground">
                Set to 0 to remove the budget limit
              </p>
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                variant="outline"
                onClick={() => setEditCategory(null)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveBudget}
                disabled={!editAmount}
                className="flex-1"
              >
                Save Budget
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Coming Soon */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950">
        <CardHeader>
          <CardTitle>🚀 Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li>
              📊 <strong>Historical Trends</strong> - Compare budgets across months
            </li>
            <li>
              🎯 <strong>Budget Recommendations</strong> - AI-suggested budget amounts
            </li>
            <li>
              📧 <strong>Budget Alerts</strong> - Email when approaching limits
            </li>
            <li>
              📅 <strong>Custom Periods</strong> - Weekly or bi-weekly budgets
            </li>
            <li>
              💾 <strong>Cloud Sync</strong> - Save budgets to your account
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
