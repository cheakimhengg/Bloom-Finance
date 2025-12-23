'use client';

import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';

interface GoalCelebrationProps {
  goalName: string;
  targetAmount: number;
  currency?: string;
  onComplete?: () => void;
}

export function GoalCelebration({
  goalName,
  targetAmount,
  currency = 'USD',
  onComplete,
}: GoalCelebrationProps) {
  const [show, setShow] = useState(true);

  useEffect(() => {
    // Trigger confetti animation
    const duration = 3000;
    const animationEnd = Date.now() + duration;

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        clearInterval(interval);
        setTimeout(() => {
          setShow(false);
          if (onComplete) onComplete();
        }, 500);
        return;
      }

      const particleCount = 50 * (timeLeft / duration);

      // Confetti from left
      confetti({
        particleCount,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.6 },
        colors: ['#FFD700', '#FFA500', '#FF6347', '#87CEEB', '#90EE90'],
      });

      // Confetti from right
      confetti({
        particleCount,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.6 },
        colors: ['#FFD700', '#FFA500', '#FF6347', '#87CEEB', '#90EE90'],
      });
    }, 250);

    return () => clearInterval(interval);
  }, [onComplete]);

  if (!show) return null;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-background rounded-lg shadow-2xl p-8 max-w-md mx-4 text-center space-y-6 animate-in zoom-in-95 duration-500">
        {/* Trophy emoji */}
        <div className="text-8xl animate-bounce">🏆</div>

        {/* Congratulations message */}
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-primary">Congratulations!</h2>
          <p className="text-xl font-semibold">You completed your goal!</p>
        </div>

        {/* Goal details */}
        <div className="space-y-1 py-4 border-y">
          <p className="text-lg font-medium">{goalName}</p>
          <p className="text-2xl font-bold text-primary">
            {formatCurrency(targetAmount)}
          </p>
        </div>

        {/* Achievement message */}
        <div className="space-y-3">
          <p className="text-muted-foreground">
            You&apos;ve shown incredible discipline and dedication. Keep up the amazing
            work!
          </p>
          <div className="flex gap-2 justify-center text-4xl">
            <span className="animate-bounce" style={{ animationDelay: '0ms' }}>
              🎉
            </span>
            <span className="animate-bounce" style={{ animationDelay: '100ms' }}>
              ⭐
            </span>
            <span className="animate-bounce" style={{ animationDelay: '200ms' }}>
              💪
            </span>
            <span className="animate-bounce" style={{ animationDelay: '300ms' }}>
              🎊
            </span>
          </div>
        </div>

        {/* Close button */}
        <button
          onClick={() => {
            setShow(false);
            if (onComplete) onComplete();
          }}
          className="w-full py-3 px-4 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
        >
          Awesome! 🎯
        </button>
      </div>
    </div>
  );
}
