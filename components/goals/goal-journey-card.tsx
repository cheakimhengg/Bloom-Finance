'use client';

import { Card, CardContent } from '@/components/ui/card';
import { MoneyTreeJourney } from './journeys/money-tree';
import { DreamIslandJourney } from './journeys/dream-island';
import { RocketJourney } from './journeys/rocket';

type JourneyTheme = 'money_tree' | 'dream_island' | 'rocket';

interface GoalJourneyCardProps {
  goalName: string;
  currentAmount: number;
  targetAmount: number;
  journeyTheme: JourneyTheme;
  currency?: string;
}

export function GoalJourneyCard({
  goalName,
  currentAmount,
  targetAmount,
  journeyTheme,
  currency = 'USD',
}: GoalJourneyCardProps) {
  // Calculate progress percentage
  const progress = targetAmount > 0 ? (currentAmount / targetAmount) * 100 : 0;
  const clampedProgress = Math.max(0, Math.min(100, progress));

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  // Render the appropriate journey component
  const renderJourney = () => {
    const journeyProps = {
      progress: clampedProgress,
      size: 220,
    };

    switch (journeyTheme) {
      case 'money_tree':
        return <MoneyTreeJourney {...journeyProps} />;
      case 'dream_island':
        return <DreamIslandJourney {...journeyProps} />;
      case 'rocket':
        return <RocketJourney {...journeyProps} />;
      default:
        return <MoneyTreeJourney {...journeyProps} />;
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardContent className="p-6">
        <div className="space-y-4">
          {/* Goal name and amount */}
          <div className="text-center space-y-1">
            <h3 className="text-lg font-semibold">{goalName}</h3>
            <p className="text-sm text-muted-foreground">
              {formatCurrency(currentAmount)} of {formatCurrency(targetAmount)}
            </p>
          </div>

          {/* Journey visualization */}
          <div className="flex justify-center py-2">{renderJourney()}</div>

          {/* Progress bar */}
          <div className="space-y-2">
            <div className="h-2 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-500 ease-out"
                style={{ width: `${clampedProgress}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{Math.round(clampedProgress)}% complete</span>
              <span>{formatCurrency(targetAmount - currentAmount)} to go</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
