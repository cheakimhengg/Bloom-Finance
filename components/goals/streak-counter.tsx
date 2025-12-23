'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

interface StreakCounterProps {
  currentStreak: number;
  longestStreak: number;
  lastContributionDate?: Date | null;
}

export function StreakCounter({
  currentStreak,
  longestStreak,
  lastContributionDate,
}: StreakCounterProps) {
  // Determine if streak is active (contributed today or yesterday)
  const isStreakActive = () => {
    if (!lastContributionDate) return false;

    const now = new Date();
    const lastContribution = new Date(lastContributionDate);

    // Reset time to start of day for comparison
    now.setHours(0, 0, 0, 0);
    lastContribution.setHours(0, 0, 0, 0);

    const diffInDays = Math.floor(
      (now.getTime() - lastContribution.getTime()) / (1000 * 60 * 60 * 24)
    );

    return diffInDays <= 1;
  };

  const active = isStreakActive();

  // Get streak message
  const getStreakMessage = () => {
    if (currentStreak === 0) {
      return 'Start your streak by contributing to a goal today!';
    }
    if (currentStreak === 1) {
      return 'Great start! Keep it going tomorrow.';
    }
    if (currentStreak < 7) {
      return `${7 - currentStreak} more days to earn the Saver Streak badge!`;
    }
    if (currentStreak < 30) {
      return 'You\'re on fire! Keep up the amazing consistency.';
    }
    return 'Legendary streak! You\'re a saving champion! 🏆';
  };

  // Get flame emoji based on streak length
  const getFlameEmoji = () => {
    if (currentStreak === 0) return '🌱';
    if (currentStreak < 7) return '🔥';
    if (currentStreak < 14) return '🔥🔥';
    if (currentStreak < 30) return '🔥🔥🔥';
    return '🔥🔥🔥🔥';
  };

  return (
    <Card className={active ? 'border-orange-500 border-2' : ''}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span className="text-2xl">{getFlameEmoji()}</span>
          Saving Streak
        </CardTitle>
        <CardDescription>
          Contribute daily to keep your streak alive
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Current Streak */}
        <div className="text-center p-6 rounded-lg bg-gradient-to-br from-orange-100 to-red-100 dark:from-orange-950 dark:to-red-950">
          <div className="text-6xl font-bold text-primary mb-2">
            {currentStreak}
          </div>
          <div className="text-sm font-medium text-muted-foreground">
            {currentStreak === 1 ? 'Day' : 'Days'} in a row
          </div>
          {active && (
            <div className="mt-2 inline-block px-3 py-1 rounded-full bg-orange-500 text-white text-xs font-semibold">
              🔥 Active
            </div>
          )}
        </div>

        {/* Longest Streak */}
        <div className="flex items-center justify-between p-4 rounded-lg border bg-card">
          <div>
            <div className="text-sm text-muted-foreground">Longest Streak</div>
            <div className="text-2xl font-bold">{longestStreak} days</div>
          </div>
          <div className="text-4xl">🏆</div>
        </div>

        {/* Streak Message */}
        <div className="p-4 rounded-lg bg-muted/50">
          <p className="text-sm text-center">{getStreakMessage()}</p>
        </div>

        {/* Streak Milestones */}
        <div className="space-y-2">
          <div className="text-xs font-semibold text-muted-foreground uppercase">
            Milestones
          </div>
          <div className="grid grid-cols-4 gap-2">
            <div
              className={`flex flex-col items-center p-2 rounded-lg border ${
                currentStreak >= 7
                  ? 'bg-primary/10 border-primary'
                  : 'bg-muted/50 border-muted'
              }`}
            >
              <div className="text-2xl">{currentStreak >= 7 ? '🔥' : '🔒'}</div>
              <div className="text-xs font-semibold mt-1">7 days</div>
            </div>
            <div
              className={`flex flex-col items-center p-2 rounded-lg border ${
                currentStreak >= 14
                  ? 'bg-primary/10 border-primary'
                  : 'bg-muted/50 border-muted'
              }`}
            >
              <div className="text-2xl">{currentStreak >= 14 ? '💪' : '🔒'}</div>
              <div className="text-xs font-semibold mt-1">14 days</div>
            </div>
            <div
              className={`flex flex-col items-center p-2 rounded-lg border ${
                currentStreak >= 30
                  ? 'bg-primary/10 border-primary'
                  : 'bg-muted/50 border-muted'
              }`}
            >
              <div className="text-2xl">{currentStreak >= 30 ? '👑' : '🔒'}</div>
              <div className="text-xs font-semibold mt-1">30 days</div>
            </div>
            <div
              className={`flex flex-col items-center p-2 rounded-lg border ${
                currentStreak >= 100
                  ? 'bg-primary/10 border-primary'
                  : 'bg-muted/50 border-muted'
              }`}
            >
              <div className="text-2xl">{currentStreak >= 100 ? '💎' : '🔒'}</div>
              <div className="text-xs font-semibold mt-1">100 days</div>
            </div>
          </div>
        </div>

        {/* Last contribution info */}
        {lastContributionDate && (
          <div className="text-xs text-center text-muted-foreground">
            Last contribution:{' '}
            {new Date(lastContributionDate).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
