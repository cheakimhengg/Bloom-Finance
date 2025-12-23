/**
 * Badge Award System
 * Determines which badges a user has earned based on their activity
 */

export interface Badge {
  id: string;
  name: string;
  description: string;
  emoji: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  isEarned: boolean;
  earnedAt?: Date;
}

export interface UserProgress {
  totalGoalsCompleted: number;
  totalSaved: number;
  currentStreak: number;
  longestStreak: number;
  totalTransactions: number;
  totalContributions: number;
  accountAge: number; // days since signup
  hasLinkedBank: boolean;
}

/**
 * Check if user has earned the "First Goal" badge
 */
export function hasFirstGoalBadge(progress: UserProgress): boolean {
  return progress.totalGoalsCompleted >= 1;
}

/**
 * Check if user has earned the "Goal Crusher" badge
 */
export function hasGoalCrusherBadge(progress: UserProgress): boolean {
  return progress.totalGoalsCompleted >= 5;
}

/**
 * Check if user has earned the "Goal Master" badge
 */
export function hasGoalMasterBadge(progress: UserProgress): boolean {
  return progress.totalGoalsCompleted >= 10;
}

/**
 * Check if user has earned the "Saver Streak" badge
 */
export function hasSaverStreakBadge(progress: UserProgress): boolean {
  return progress.currentStreak >= 7;
}

/**
 * Check if user has earned the "Consistency King" badge
 */
export function hasConsistencyKingBadge(progress: UserProgress): boolean {
  return progress.longestStreak >= 30;
}

/**
 * Check if user has earned the "Big Saver" badge
 */
export function hasBigSaverBadge(progress: UserProgress): boolean {
  return progress.totalSaved >= 1000;
}

/**
 * Check if user has earned the "Mega Saver" badge
 */
export function hasMegaSaverBadge(progress: UserProgress): boolean {
  return progress.totalSaved >= 10000;
}

/**
 * Check if user has earned the "Transaction Tracker" badge
 */
export function hasTransactionTrackerBadge(progress: UserProgress): boolean {
  return progress.totalTransactions >= 50;
}

/**
 * Check if user has earned the "Early Adopter" badge
 */
export function hasEarlyAdopterBadge(progress: UserProgress): boolean {
  return progress.accountAge >= 30;
}

/**
 * Check if user has earned the "Bank Connect Pro" badge
 */
export function hasBankConnectProBadge(progress: UserProgress): boolean {
  return progress.hasLinkedBank;
}

/**
 * Check if user has earned the "Frequent Saver" badge
 */
export function hasFrequentSaverBadge(progress: UserProgress): boolean {
  return progress.totalContributions >= 20;
}

/**
 * Get all available badges with earned status
 */
export function getAllBadges(progress: UserProgress): Badge[] {
  return [
    // Common badges
    {
      id: 'first_goal',
      name: 'First Goal',
      description: 'Complete your first financial goal',
      emoji: '🎯',
      rarity: 'common',
      isEarned: hasFirstGoalBadge(progress),
    },
    {
      id: 'saver_streak',
      name: 'Saver Streak',
      description: 'Contribute to goals for 7 consecutive days',
      emoji: '🔥',
      rarity: 'common',
      isEarned: hasSaverStreakBadge(progress),
    },
    {
      id: 'transaction_tracker',
      name: 'Transaction Tracker',
      description: 'Add 50 transactions to your account',
      emoji: '📝',
      rarity: 'common',
      isEarned: hasTransactionTrackerBadge(progress),
    },
    {
      id: 'early_adopter',
      name: 'Early Adopter',
      description: 'Use Bloom Finance for 30 days',
      emoji: '⭐',
      rarity: 'common',
      isEarned: hasEarlyAdopterBadge(progress),
    },

    // Rare badges
    {
      id: 'goal_crusher',
      name: 'Goal Crusher',
      description: 'Complete 5 financial goals',
      emoji: '💪',
      rarity: 'rare',
      isEarned: hasGoalCrusherBadge(progress),
    },
    {
      id: 'big_saver',
      name: 'Big Saver',
      description: 'Save $1,000 total across all goals',
      emoji: '💰',
      rarity: 'rare',
      isEarned: hasBigSaverBadge(progress),
    },
    {
      id: 'frequent_saver',
      name: 'Frequent Saver',
      description: 'Make 20 contributions to your goals',
      emoji: '🌟',
      rarity: 'rare',
      isEarned: hasFrequentSaverBadge(progress),
    },
    {
      id: 'bank_connect_pro',
      name: 'Bank Connect Pro',
      description: 'Link your bank account for automatic tracking',
      emoji: '🏦',
      rarity: 'rare',
      isEarned: hasBankConnectProBadge(progress),
    },

    // Epic badges
    {
      id: 'goal_master',
      name: 'Goal Master',
      description: 'Complete 10 financial goals',
      emoji: '👑',
      rarity: 'epic',
      isEarned: hasGoalMasterBadge(progress),
    },
    {
      id: 'consistency_king',
      name: 'Consistency King',
      description: 'Maintain a 30-day contribution streak',
      emoji: '🏆',
      rarity: 'epic',
      isEarned: hasConsistencyKingBadge(progress),
    },
    {
      id: 'mega_saver',
      name: 'Mega Saver',
      description: 'Save $10,000 total across all goals',
      emoji: '💎',
      rarity: 'epic',
      isEarned: hasMegaSaverBadge(progress),
    },

    // Legendary badge (requires multiple achievements)
    {
      id: 'bloom_legend',
      name: 'Bloom Legend',
      description: 'Complete 10 goals, save $10k, and maintain 30-day streak',
      emoji: '🌟',
      rarity: 'legendary',
      isEarned:
        hasGoalMasterBadge(progress) &&
        hasMegaSaverBadge(progress) &&
        hasConsistencyKingBadge(progress),
    },
  ];
}

/**
 * Get newly earned badges (not yet notified)
 * This would be called when checking for new badge awards
 */
export function getNewlyEarnedBadges(
  progress: UserProgress,
  previouslyEarnedBadgeIds: string[]
): Badge[] {
  const allBadges = getAllBadges(progress);
  return allBadges.filter(
    (badge) => badge.isEarned && !previouslyEarnedBadgeIds.includes(badge.id)
  );
}

/**
 * Get badge rarity color
 */
export function getBadgeRarityColor(
  rarity: Badge['rarity']
): string {
  switch (rarity) {
    case 'common':
      return 'text-gray-500';
    case 'rare':
      return 'text-blue-500';
    case 'epic':
      return 'text-purple-500';
    case 'legendary':
      return 'text-yellow-500';
    default:
      return 'text-gray-500';
  }
}

/**
 * Get badge rarity background color
 */
export function getBadgeRarityBg(
  rarity: Badge['rarity']
): string {
  switch (rarity) {
    case 'common':
      return 'bg-gray-100 dark:bg-gray-800';
    case 'rare':
      return 'bg-blue-100 dark:bg-blue-900';
    case 'epic':
      return 'bg-purple-100 dark:bg-purple-900';
    case 'legendary':
      return 'bg-yellow-100 dark:bg-yellow-900';
    default:
      return 'bg-gray-100 dark:bg-gray-800';
  }
}
