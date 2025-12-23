'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Target, TrendingUp } from 'lucide-react';
import { CreateGoalModal } from './create-goal-modal';
import { ContributeGoalModal } from './contribute-goal-modal';
import { useRouter } from 'next/navigation';
import { AnimatedProgress } from '@/components/ui/animated-progress';

interface Goal {
  id: string;
  name: string;
  goal_type: string;
  target_amount: number;
  current_amount: number;
  journey_theme: 'money_tree' | 'dream_island' | 'rocket';
  completed: boolean;
}

interface GoalsClientProps {
  activeGoals: Goal[];
  completedGoals: Goal[];
  currency: string;
}

export function GoalsClient({
  activeGoals,
  completedGoals,
  currency,
}: GoalsClientProps) {
  const router = useRouter();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [contributeGoal, setContributeGoal] = useState<Goal | null>(null);

  function handleGoalCreated() {
    router.refresh();
  }

  function handleContributeSuccess() {
    router.refresh();
  }

  const getJourneyEmoji = (theme: string) => {
    switch (theme) {
      case 'money_tree':
        return '🌳';
      case 'dream_island':
        return '🏝️';
      case 'rocket':
        return '🚀';
      default:
        return '🎯';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Goals 🎯</h1>
          <p className="text-muted-foreground">
            Track your financial targets with visual journeys
          </p>
        </div>

        <Button onClick={() => setShowCreateModal(true)}>
          <Target className="mr-2 h-4 w-4" />
          Create New Goal
        </Button>
      </div>

      {/* Active Goals */}
      {activeGoals.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Active Goals</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {activeGoals.map((goal) => {
              const progress = (goal.current_amount / goal.target_amount) * 100;
              const emoji = getJourneyEmoji(goal.journey_theme);

              return (
                <Card key={goal.id} className="card-hover">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{goal.name}</CardTitle>
                      <span className="text-3xl">{emoji}</span>
                    </div>
                    <CardDescription>{goal.goal_type}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-semibold">
                          {progress.toFixed(0)}%
                        </span>
                      </div>
                      <AnimatedProgress value={progress} />
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Current</span>
                      <span className="font-semibold">
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency,
                        }).format(goal.current_amount)}
                      </span>
                    </div>

                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Target</span>
                      <span className="font-semibold">
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency,
                        }).format(goal.target_amount)}
                      </span>
                    </div>

                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setContributeGoal(goal)}
                    >
                      <TrendingUp className="mr-2 h-4 w-4" />
                      Contribute
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Completed Goals */}
      {completedGoals.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Completed Goals 🎉</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {completedGoals.map((goal) => {
              const emoji = getJourneyEmoji(goal.journey_theme);

              return (
                <Card key={goal.id} className="opacity-75">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{goal.name}</CardTitle>
                      <span className="text-3xl">{emoji}</span>
                    </div>
                    <CardDescription>
                      Completed! 🎊 {goal.goal_type}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-sm text-muted-foreground">
                      Target:{' '}
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency,
                      }).format(goal.target_amount)}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Empty State */}
      {activeGoals.length === 0 && completedGoals.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12 text-center">
            <div className="text-6xl mb-4">🎯</div>
            <h3 className="text-lg font-semibold mb-2">No goals yet</h3>
            <p className="text-sm text-muted-foreground max-w-sm mb-4">
              Set financial goals and watch your progress grow with visual
              journeys!
            </p>
            <Button onClick={() => setShowCreateModal(true)}>
              <Target className="mr-2 h-4 w-4" />
              Create Your First Goal
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Coming Soon Banner */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950">
        <CardHeader>
          <CardTitle>🚀 Coming Soon: Gamified Goals</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li>
              🌳 <strong>Visual Journeys</strong> - Watch your tree grow, build
              a bridge to your island, or launch your rocket!
            </li>
            <li>
              🏆 <strong>Badges & Achievements</strong> - Earn rewards for
              hitting milestones
            </li>
            <li>
              🔥 <strong>Savings Streaks</strong> - Build momentum with
              consecutive contributions
            </li>
            <li>
              🎊 <strong>Celebration Animations</strong> - Confetti when you
              reach 100%!
            </li>
          </ul>
        </CardContent>
      </Card>

      <CreateGoalModal
        open={showCreateModal}
        onOpenChange={setShowCreateModal}
        onSuccess={handleGoalCreated}
      />

      {contributeGoal && (
        <ContributeGoalModal
          open={!!contributeGoal}
          onOpenChange={(open) => !open && setContributeGoal(null)}
          goal={contributeGoal}
          currency={currency}
          onSuccess={handleContributeSuccess}
        />
      )}
    </div>
  );
}
