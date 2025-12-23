'use client';

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import {
  type Badge,
  getBadgeRarityColor,
  getBadgeRarityBg,
} from '@/lib/utils/badge-awarder';

interface BadgeDisplayProps {
  badges: Badge[];
}

export function BadgeDisplay({ badges }: BadgeDisplayProps) {
  // Separate earned and unearned badges
  const earnedBadges = badges.filter((b) => b.isEarned);
  const unearnedBadges = badges.filter((b) => !b.isEarned);

  return (
    <div className="space-y-6">
      {/* Earned Badges */}
      {earnedBadges.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold">
            Your Badges ({earnedBadges.length})
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {earnedBadges.map((badge) => (
              <TooltipProvider key={badge.id}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div
                      className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 cursor-pointer transition-all hover:scale-105 ${getBadgeRarityBg(badge.rarity)} border-transparent hover:border-primary`}
                    >
                      <div className="text-4xl mb-1">{badge.emoji}</div>
                      <div className="text-center">
                        <div
                          className={`text-xs font-semibold ${getBadgeRarityColor(badge.rarity)}`}
                        >
                          {badge.name}
                        </div>
                      </div>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <div className="space-y-1">
                      <p className="font-semibold">{badge.name}</p>
                      <p className="text-sm">{badge.description}</p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {badge.rarity}
                      </p>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            ))}
          </div>
        </div>
      )}

      {/* Locked Badges */}
      {unearnedBadges.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-muted-foreground">
            Locked Badges ({unearnedBadges.length})
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {unearnedBadges.map((badge) => (
              <TooltipProvider key={badge.id}>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <div className="flex flex-col items-center justify-center p-3 rounded-lg border-2 border-dashed border-muted bg-muted/20 opacity-60 cursor-pointer transition-all hover:opacity-100">
                      <div className="text-4xl mb-1 grayscale">
                        {badge.emoji}
                      </div>
                      <div className="text-center">
                        <div className="text-xs font-semibold text-muted-foreground">
                          {badge.name}
                        </div>
                      </div>
                    </div>
                  </TooltipTrigger>
                  <TooltipContent>
                    <div className="space-y-1">
                      <p className="font-semibold">{badge.name}</p>
                      <p className="text-sm">{badge.description}</p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {badge.rarity}
                      </p>
                      <p className="text-xs text-yellow-500 mt-2">
                        🔒 Not yet unlocked
                      </p>
                    </div>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
            ))}
          </div>
        </div>
      )}

      {/* No badges yet */}
      {earnedBadges.length === 0 && unearnedBadges.length === 0 && (
        <div className="text-center py-12 text-muted-foreground">
          <div className="text-6xl mb-4">🏆</div>
          <p className="text-lg font-medium">No badges yet</p>
          <p className="text-sm">
            Start completing goals to earn your first badge!
          </p>
        </div>
      )}
    </div>
  );
}
