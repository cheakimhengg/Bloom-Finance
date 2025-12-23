'use client';

import React, { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import {
  getAllBadges,
  getNewlyEarnedBadges,
  type Badge,
  type UserProgress,
} from '@/lib/utils/badge-awarder';

const EARNED_BADGES_KEY = 'bloom_finance_earned_badges';

/**
 * Hook to track badge progress and show notifications when new badges are earned
 */
export function useBadgeNotifications(progress: UserProgress) {
  const { toast } = useToast();
  const [earnedBadgeIds, setEarnedBadgeIds] = useState<string[]>([]);

  // Load previously earned badges from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(EARNED_BADGES_KEY);
      if (stored) {
        try {
          setEarnedBadgeIds(JSON.parse(stored));
        } catch (e) {
          console.error('Failed to parse earned badges:', e);
        }
      }
    }
  }, []);

  // Check for newly earned badges
  useEffect(() => {
    const newBadges = getNewlyEarnedBadges(progress, earnedBadgeIds);

    if (newBadges.length > 0) {
      // Show notification for each new badge
      newBadges.forEach((badge) => {
        showBadgeNotification(badge);
      });

      // Update earned badges list
      const updatedEarnedIds = [
        ...earnedBadgeIds,
        ...newBadges.map((b) => b.id),
      ];
      setEarnedBadgeIds(updatedEarnedIds);

      // Save to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem(
          EARNED_BADGES_KEY,
          JSON.stringify(updatedEarnedIds)
        );
      }
    }
  }, [progress, earnedBadgeIds]);

  function showBadgeNotification(badge: Badge) {
    // Get rarity-specific styling and message
    const rarityConfig = {
      common: {
        title: '🎉 Badge Earned!',
        description: 'You have earned a new badge!',
        duration: 5000,
      },
      rare: {
        title: '✨ Rare Badge Earned!',
        description: 'Impressive! You have unlocked a rare badge!',
        duration: 6000,
      },
      epic: {
        title: '🌟 Epic Badge Earned!',
        description: 'Amazing! You have earned an epic badge!',
        duration: 7000,
      },
      legendary: {
        title: '👑 LEGENDARY BADGE!',
        description: 'Incredible! You have achieved legendary status!',
        duration: 10000,
      },
    };

    const config = rarityConfig[badge.rarity];

    toast({
      title: config.title,
      description: (
        <div className="flex items-start gap-3">
          <div className="text-4xl">{badge.emoji}</div>
          <div>
            <div className="font-semibold text-base">{badge.name}</div>
            <div className="text-sm text-muted-foreground mt-1">
              {badge.description}
            </div>
            <div className="text-xs text-muted-foreground mt-2 capitalize">
              Rarity: {badge.rarity}
            </div>
          </div>
        </div>
      ),
      duration: config.duration,
    });
  }

  // Return all badges with earned status
  const allBadges = getAllBadges(progress);

  return {
    badges: allBadges,
    earnedBadges: allBadges.filter((b) => b.isEarned),
    unearnedBadges: allBadges.filter((b) => !b.isEarned),
  };
}
