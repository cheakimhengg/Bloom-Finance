'use client';

import { useState, useEffect } from 'react';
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
import { updateGoal } from '@/actions/goals.actions';

const journeyThemes = [
  {
    value: 'money_tree',
    label: 'Money Tree',
    emoji: '🌳',
    description: 'Watch your savings grow like a mighty tree',
  },
  {
    value: 'dream_island',
    label: 'Dream Island',
    emoji: '🏝️',
    description: 'Build a bridge to your dream island',
  },
  {
    value: 'rocket',
    label: 'Rocket Launch',
    emoji: '🚀',
    description: 'Launch your goals into orbit',
  },
];

interface EditGoalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  goal: {
    id: string;
    name: string;
    target_amount: number;
    current_amount: number;
    journey_theme: 'money_tree' | 'dream_island' | 'rocket';
  } | null;
  onSuccess?: () => void;
}

export function EditGoalModal({
  open,
  onOpenChange,
  goal,
  onSuccess,
}: EditGoalModalProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    goalName: '',
    targetAmount: '',
    journeyTheme: 'money_tree' as 'money_tree' | 'dream_island' | 'rocket',
  });

  useEffect(() => {
    if (goal) {
      setFormData({
        goalName: goal.name,
        targetAmount: goal.target_amount.toString(),
        journeyTheme: goal.journey_theme,
      });
    }
  }, [goal]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!goal) return;

    const newTargetAmount = parseFloat(formData.targetAmount);

    // Validate target amount is not less than current amount
    if (newTargetAmount < goal.current_amount) {
      toast({
        variant: 'destructive',
        title: 'Invalid target amount',
        description: `Target amount cannot be less than current progress (${goal.current_amount}).`,
      });
      return;
    }

    setIsLoading(true);

    try {
      const result = await updateGoal(goal.id, {
        name: formData.goalName,
        targetAmount: newTargetAmount,
        journeyTheme: formData.journeyTheme,
      });

      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Failed to update goal',
          description: result.error,
        });
      } else {
        toast({
          title: 'Goal updated! ✅',
          description: 'Your changes have been saved.',
        });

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

  if (!goal) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Goal</DialogTitle>
          <DialogDescription>
            Update your goal details and journey theme
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Goal Name */}
          <div className="space-y-2">
            <Label htmlFor="goalName">Goal Name</Label>
            <Input
              id="goalName"
              placeholder="e.g., Summer Vacation Fund"
              value={formData.goalName}
              onChange={(e) =>
                setFormData({ ...formData, goalName: e.target.value })
              }
              required
              disabled={isLoading}
            />
          </div>

          {/* Target Amount */}
          <div className="space-y-2">
            <Label htmlFor="targetAmount">Target Amount</Label>
            <Input
              id="targetAmount"
              type="number"
              placeholder="1000"
              min={goal.current_amount}
              step="0.01"
              required
              value={formData.targetAmount}
              onChange={(e) =>
                setFormData({ ...formData, targetAmount: e.target.value })
              }
              disabled={isLoading}
            />
            <p className="text-xs text-muted-foreground">
              Current progress: {goal.current_amount}. Target must be at least
              this amount.
            </p>
          </div>

          {/* Journey Theme */}
          <div className="space-y-2">
            <Label>Journey Theme</Label>
            <div className="grid gap-3">
              {journeyThemes.map((theme) => (
                <button
                  key={theme.value}
                  type="button"
                  onClick={() =>
                    setFormData({
                      ...formData,
                      journeyTheme: theme.value as
                        | 'money_tree'
                        | 'dream_island'
                        | 'rocket',
                    })
                  }
                  className={`flex items-start gap-3 rounded-lg border-2 p-4 text-left transition-colors ${
                    formData.journeyTheme === theme.value
                      ? 'border-primary bg-primary/10'
                      : 'border-muted hover:border-primary/50'
                  }`}
                  disabled={isLoading}
                >
                  <div className="text-3xl">{theme.emoji}</div>
                  <div>
                    <div className="font-semibold">{theme.label}</div>
                    <div className="text-sm text-muted-foreground">
                      {theme.description}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading} className="flex-1">
              {isLoading ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
