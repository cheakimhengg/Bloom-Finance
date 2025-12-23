'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { updateGoalProgress } from '@/actions/goals.actions';
import { TrendingUp, Sparkles } from 'lucide-react';

interface ContributeGoalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  goal: {
    id: string;
    name: string;
    target_amount: number;
    current_amount: number;
  };
  currency: string;
  onSuccess?: () => void;
}

export function ContributeGoalModal({
  open,
  onOpenChange,
  goal,
  currency,
  onSuccess,
}: ContributeGoalModalProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [amount, setAmount] = useState('');

  const remaining = goal.target_amount - goal.current_amount;
  const progress = (goal.current_amount / goal.target_amount) * 100;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    try {
      const contributionAmount = parseFloat(amount);

      if (contributionAmount <= 0) {
        toast({
          variant: 'destructive',
          title: 'Invalid amount',
          description: 'Please enter a positive amount.',
        });
        setIsLoading(false);
        return;
      }

      const result = await updateGoalProgress(goal.id, contributionAmount);

      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Failed to add contribution',
          description: result.error,
        });
      } else {
        const newAmount = goal.current_amount + contributionAmount;
        const isCompleted = result.completed;

        if (isCompleted) {
          toast({
            title: '🎉 Goal Completed!',
            description: `Congratulations! You've reached your ${goal.name} goal!`,
          });
        } else {
          const newProgress = (newAmount / goal.target_amount) * 100;
          toast({
            title: 'Contribution added! 💰',
            description: `Your goal is now ${newProgress.toFixed(0)}% complete.`,
          });
        }

        setAmount('');
        onOpenChange(false);
        if (onSuccess) onSuccess();
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Something went wrong',
        description: 'Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  function handleQuickAmount(value: number) {
    setAmount(value.toString());
  }

  const quickAmounts = [
    { label: '10', value: 10 },
    { label: '25', value: 25 },
    { label: '50', value: 50 },
    { label: '100', value: 100 },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Contribute to Goal
          </DialogTitle>
          <DialogDescription>Add money to "{goal.name}"</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Current Progress */}
          <div className="rounded-lg bg-muted p-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Current Progress</span>
              <span className="font-semibold">{progress.toFixed(0)}%</span>
            </div>

            <div className="h-2 bg-background rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${Math.min(progress, 100)}%` }}
              />
            </div>

            <div className="flex justify-between text-sm">
              <div>
                <div className="text-muted-foreground">Current</div>
                <div className="font-semibold">
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency,
                  }).format(goal.current_amount)}
                </div>
              </div>
              <div className="text-right">
                <div className="text-muted-foreground">Target</div>
                <div className="font-semibold">
                  {new Intl.NumberFormat('en-US', {
                    style: 'currency',
                    currency,
                  }).format(goal.target_amount)}
                </div>
              </div>
            </div>

            <div className="text-center pt-2 border-t">
              <div className="text-sm text-muted-foreground">Remaining</div>
              <div className="text-xl font-bold text-primary">
                {new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency,
                }).format(remaining)}
              </div>
            </div>
          </div>

          {/* Contribution Amount */}
          <div className="space-y-2">
            <Label htmlFor="amount">Contribution Amount</Label>
            <Input
              id="amount"
              type="number"
              placeholder="0.00"
              min="0.01"
              step="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              disabled={isLoading}
              autoFocus
            />
          </div>

          {/* Quick Amounts */}
          <div className="space-y-2">
            <Label>Quick Amounts</Label>
            <div className="grid grid-cols-4 gap-2">
              {quickAmounts.map((qa) => (
                <Button
                  key={qa.value}
                  type="button"
                  variant="outline"
                  onClick={() => handleQuickAmount(qa.value)}
                  disabled={isLoading}
                  className="h-12"
                >
                  {currency === 'USD' ? '$' : ''}{qa.label}
                </Button>
              ))}
            </div>
          </div>

          {/* Goal Completion Preview */}
          {amount && parseFloat(amount) > 0 && (
            <div className="rounded-lg bg-green-50 dark:bg-green-950 p-3 text-sm">
              {goal.current_amount + parseFloat(amount) >= goal.target_amount ? (
                <div className="flex items-center gap-2 text-green-700 dark:text-green-400">
                  <Sparkles className="h-4 w-4" />
                  <span className="font-semibold">
                    This will complete your goal! 🎉
                  </span>
                </div>
              ) : (
                <div className="text-green-700 dark:text-green-400">
                  New progress:{' '}
                  <span className="font-semibold">
                    {(
                      ((goal.current_amount + parseFloat(amount)) /
                        goal.target_amount) *
                      100
                    ).toFixed(0)}
                    %
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Submit Button */}
          <div className="flex gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setAmount('');
                onOpenChange(false);
              }}
              disabled={isLoading}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="flex-1">
              {isLoading ? 'Adding...' : 'Add Contribution'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
