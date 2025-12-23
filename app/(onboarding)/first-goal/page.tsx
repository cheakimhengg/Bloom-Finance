'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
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
import { saveFirstGoal } from '@/actions/onboarding.actions';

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

export default function FirstGoalPage() {
  const router = useRouter();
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
      const result = await saveFirstGoal({
        goalType: formData.goalType,
        name: formData.goalName || goalTypes.find((g) => g.value === formData.goalType)?.label || 'My Goal',
        targetAmount: parseFloat(formData.targetAmount),
        journeyTheme: formData.journeyTheme as 'money_tree' | 'dream_island' | 'rocket',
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
        router.push('/dashboard');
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

  function handleSkip() {
    router.push('/dashboard');
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Set Your First Goal 🎯</CardTitle>
        <CardDescription>
          Having a goal makes saving more meaningful and fun!
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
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

          <div className="space-y-2">
            <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
              {isLoading ? 'Creating your goal...' : 'Create Goal & Finish'}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={handleSkip}
              className="w-full"
              disabled={isLoading}
            >
              Skip - I'll set goals later
            </Button>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
            className="w-full"
            disabled={isLoading}
          >
            Back
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
