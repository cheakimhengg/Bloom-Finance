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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { createGoal } from '@/actions/goals.actions';

const goalTypes = [
  { value: 'emergency', label: 'Emergency Fund', emoji: '🛡️' },
  { value: 'vacation', label: 'Vacation', emoji: '✈️' },
  { value: 'home', label: 'Buy a Home', emoji: '🏠' },
  { value: 'car', label: 'New Car', emoji: '🚗' },
  { value: 'education', label: 'Education', emoji: '🎓' },
  { value: 'wedding', label: 'Wedding', emoji: '💍' },
  { value: 'retirement', label: 'Retirement', emoji: '🌴' },
  { value: 'other', label: 'Other Goal', emoji: '🎯' },
];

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

interface CreateGoalModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

export function CreateGoalModal({
  open,
  onOpenChange,
  onSuccess,
}: CreateGoalModalProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    goalType: 'emergency',
    goalName: '',
    targetAmount: '',
    journeyTheme: 'money_tree',
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setIsLoading(true);

    try {
      const result = await createGoal({
        goalType: formData.goalType,
        name:
          formData.goalName ||
          goalTypes.find((g) => g.value === formData.goalType)?.label ||
          'My Goal',
        targetAmount: parseFloat(formData.targetAmount),
        journeyTheme: formData.journeyTheme as
          | 'money_tree'
          | 'dream_island'
          | 'rocket',
      });

      if (result.error) {
        toast({
          variant: 'destructive',
          title: 'Failed to create goal',
          description: result.error,
        });
      } else {
        toast({
          title: 'Goal created! 🎉',
          description: "Let's start growing your savings together!",
        });

        // Reset form
        setFormData({
          goalType: 'emergency',
          goalName: '',
          targetAmount: '',
          journeyTheme: 'money_tree',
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Goal 🎯</DialogTitle>
          <DialogDescription>
            Set a financial goal and choose a fun journey theme to track your
            progress!
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Goal Type */}
          <div className="space-y-2">
            <Label htmlFor="goalType">What are you saving for?</Label>
            <Select
              value={formData.goalType}
              onValueChange={(value) =>
                setFormData({ ...formData, goalType: value })
              }
            >
              <SelectTrigger id="goalType">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {goalTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    <div className="flex items-center gap-2">
                      <span>{type.emoji}</span>
                      <span>{type.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Goal Name */}
          <div className="space-y-2">
            <Label htmlFor="goalName">Goal Name (optional)</Label>
            <Input
              id="goalName"
              placeholder="e.g., Summer Vacation Fund"
              value={formData.goalName}
              onChange={(e) =>
                setFormData({ ...formData, goalName: e.target.value })
              }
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
              min="1"
              step="0.01"
              required
              value={formData.targetAmount}
              onChange={(e) =>
                setFormData({ ...formData, targetAmount: e.target.value })
              }
              disabled={isLoading}
            />
          </div>

          {/* Journey Theme */}
          <div className="space-y-2">
            <Label>Choose Your Journey Theme</Label>
            <div className="grid gap-3">
              {journeyThemes.map((theme) => (
                <button
                  key={theme.value}
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, journeyTheme: theme.value })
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
              {isLoading ? 'Creating...' : 'Create Goal'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
