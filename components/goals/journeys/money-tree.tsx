'use client';

/**
 * Money Tree Journey Component
 * Visual representation of goal progress as a growing tree
 */

interface MoneyTreeJourneyProps {
  progress: number; // 0-100
  size?: number;
}

export function MoneyTreeJourney({ progress, size = 200 }: MoneyTreeJourneyProps) {
  // Clamp progress between 0 and 100
  const clampedProgress = Math.max(0, Math.min(100, progress));

  // Calculate tree growth stages
  const isSeedling = clampedProgress < 25;
  const isSapling = clampedProgress >= 25 && clampedProgress < 50;
  const isYoungTree = clampedProgress >= 50 && clampedProgress < 75;
  const isMatureTree = clampedProgress >= 75;

  // Opacity values for progressive growth
  const seedOpacity = isSeedling ? 1 : 0;
  const saplingOpacity = isSapling ? 1 : 0;
  const youngTreeOpacity = isYoungTree ? 1 : 0;
  const matureTreeOpacity = isMatureTree ? 1 : 0;

  // When transitioning between stages, show partial opacity
  const getStageOpacity = (minProgress: number, maxProgress: number) => {
    if (clampedProgress < minProgress) return 0;
    if (clampedProgress > maxProgress) return 0;
    return 1;
  };

  return (
    <div className="flex items-center justify-center">
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        className="drop-shadow-lg"
      >
        {/* Sky gradient background */}
        <defs>
          <linearGradient id="sky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#87CEEB" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#E0F6FF" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="trunk" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8B4513" />
            <stop offset="100%" stopColor="#654321" />
          </linearGradient>
          <radialGradient id="leaves">
            <stop offset="0%" stopColor="#90EE90" />
            <stop offset="100%" stopColor="#228B22" />
          </radialGradient>
        </defs>

        {/* Background */}
        <rect width="200" height="200" fill="url(#sky)" rx="10" />

        {/* Ground */}
        <ellipse cx="100" cy="180" rx="80" ry="15" fill="#8B7355" opacity="0.3" />

        {/* Seedling Stage (0-25%) */}
        <g opacity={getStageOpacity(0, 25)}>
          {/* Small sprout */}
          <line x1="100" y1="170" x2="100" y2="160" stroke="#228B22" strokeWidth="2" />
          <circle cx="100" cy="157" r="3" fill="#90EE90" />
          <text
            x="100"
            y="145"
            textAnchor="middle"
            fontSize="12"
            fill="#666"
            fontWeight="500"
          >
            🌱 Seedling
          </text>
        </g>

        {/* Sapling Stage (25-50%) */}
        <g opacity={getStageOpacity(25, 50)}>
          {/* Thin trunk */}
          <rect x="97" y="150" width="6" height="30" fill="url(#trunk)" rx="2" />
          {/* Small leaves */}
          <circle cx="100" cy="145" r="12" fill="url(#leaves)" opacity="0.8" />
          <circle cx="88" cy="150" r="8" fill="url(#leaves)" opacity="0.7" />
          <circle cx="112" cy="150" r="8" fill="url(#leaves)" opacity="0.7" />
          <text
            x="100"
            y="130"
            textAnchor="middle"
            fontSize="12"
            fill="#666"
            fontWeight="500"
          >
            🌿 Sapling
          </text>
        </g>

        {/* Young Tree Stage (50-75%) */}
        <g opacity={getStageOpacity(50, 75)}>
          {/* Medium trunk */}
          <rect x="94" y="130" width="12" height="50" fill="url(#trunk)" rx="3" />
          {/* Medium canopy */}
          <circle cx="100" cy="120" r="20" fill="url(#leaves)" opacity="0.9" />
          <circle cx="80" cy="130" r="15" fill="url(#leaves)" opacity="0.8" />
          <circle cx="120" cy="130" r="15" fill="url(#leaves)" opacity="0.8" />
          <circle cx="90" cy="115" r="12" fill="url(#leaves)" opacity="0.7" />
          <circle cx="110" cy="115" r="12" fill="url(#leaves)" opacity="0.7" />
          <text
            x="100"
            y="95"
            textAnchor="middle"
            fontSize="12"
            fill="#666"
            fontWeight="500"
          >
            🌳 Young Tree
          </text>
        </g>

        {/* Mature Tree Stage (75-100%) */}
        <g opacity={getStageOpacity(75, 100)}>
          {/* Thick trunk */}
          <rect x="90" y="100" width="20" height="80" fill="url(#trunk)" rx="4" />
          {/* Large canopy */}
          <circle cx="100" cy="90" r="30" fill="url(#leaves)" />
          <circle cx="70" cy="100" r="25" fill="url(#leaves)" opacity="0.95" />
          <circle cx="130" cy="100" r="25" fill="url(#leaves)" opacity="0.95" />
          <circle cx="80" cy="80" r="20" fill="url(#leaves)" opacity="0.9" />
          <circle cx="120" cy="80" r="20" fill="url(#leaves)" opacity="0.9" />
          <circle cx="100" cy="70" r="18" fill="url(#leaves)" opacity="0.85" />
          {/* Money leaves (coins) */}
          {isMatureTree && (
            <>
              <circle cx="75" cy="85" r="4" fill="#FFD700" opacity="0.9" />
              <circle cx="125" cy="90" r="4" fill="#FFD700" opacity="0.9" />
              <circle cx="95" cy="75" r="4" fill="#FFD700" opacity="0.9" />
              <circle cx="110" cy="95" r="4" fill="#FFD700" opacity="0.9" />
              <text
                x="100"
                y="55"
                textAnchor="middle"
                fontSize="14"
                fill="#228B22"
                fontWeight="600"
              >
                🌳 Mighty Tree!
              </text>
            </>
          )}
        </g>

        {/* Progress indicator */}
        <text
          x="100"
          y="195"
          textAnchor="middle"
          fontSize="14"
          fontWeight="bold"
          fill="#228B22"
        >
          {Math.round(clampedProgress)}%
        </text>
      </svg>
    </div>
  );
}
