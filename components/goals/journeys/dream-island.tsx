'use client';

/**
 * Dream Island Journey Component
 * Visual representation of goal progress as building a bridge to a dream island
 */

interface DreamIslandJourneyProps {
  progress: number; // 0-100
  size?: number;
}

export function DreamIslandJourney({
  progress,
  size = 200,
}: DreamIslandJourneyProps) {
  // Clamp progress between 0 and 100
  const clampedProgress = Math.max(0, Math.min(100, progress));

  // Calculate how many bridge segments to show (0-10)
  const bridgeSegments = Math.floor((clampedProgress / 100) * 10);

  return (
    <div className="flex items-center justify-center">
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        className="drop-shadow-lg"
      >
        <defs>
          {/* Ocean gradient */}
          <linearGradient id="ocean" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#87CEEB" />
            <stop offset="100%" stopColor="#4682B4" />
          </linearGradient>
          {/* Sand gradient */}
          <linearGradient id="sand" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#F4E4C1" />
            <stop offset="100%" stopColor="#D4A574" />
          </linearGradient>
          {/* Bridge wood */}
          <linearGradient id="wood" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8B4513" />
            <stop offset="100%" stopColor="#654321" />
          </linearGradient>
          {/* Palm tree gradient */}
          <radialGradient id="palm">
            <stop offset="0%" stopColor="#90EE90" />
            <stop offset="100%" stopColor="#228B22" />
          </radialGradient>
        </defs>

        {/* Ocean background */}
        <rect width="200" height="200" fill="url(#ocean)" rx="10" />

        {/* Waves */}
        <path
          d="M 0 120 Q 25 115 50 120 T 100 120 T 150 120 T 200 120 L 200 200 L 0 200 Z"
          fill="#5B9BD5"
          opacity="0.3"
        />
        <path
          d="M 0 130 Q 20 125 40 130 T 80 130 T 120 130 T 160 130 T 200 130 L 200 200 L 0 200 Z"
          fill="#4682B4"
          opacity="0.2"
        />

        {/* Starting shore (left) */}
        <ellipse cx="20" cy="160" rx="30" ry="20" fill="url(#sand)" />
        <text x="20" y="165" textAnchor="middle" fontSize="20">
          🏖️
        </text>

        {/* Dream Island (right) */}
        <ellipse cx="180" cy="160" rx="30" ry="20" fill="url(#sand)" />

        {/* Palm tree on island */}
        <rect x="177" y="140" width="6" height="20" fill="url(#wood)" rx="1" />
        <circle cx="180" cy="135" r="8" fill="url(#palm)" />
        <circle cx="173" cy="138" r="6" fill="url(#palm)" opacity="0.9" />
        <circle cx="187" cy="138" r="6" fill="url(#palm)" opacity="0.9" />

        {/* Treasure chest on island (only show when progress > 80%) */}
        {clampedProgress > 80 && (
          <>
            <rect x="168" y="153" width="10" height="7" fill="#8B4513" rx="1" />
            <rect x="168" y="150" width="10" height="3" fill="#D4A574" rx="1" />
            <text x="173" y="155" textAnchor="middle" fontSize="8">
              💎
            </text>
          </>
        )}

        {/* Bridge pillars */}
        {Array.from({ length: Math.min(bridgeSegments + 1, 11) }).map(
          (_, index) => {
            const x = 35 + index * 14;
            return (
              <rect
                key={`pillar-${index}`}
                x={x}
                y="155"
                width="3"
                height="15"
                fill="url(#wood)"
                opacity="0.8"
              />
            );
          }
        )}

        {/* Bridge planks */}
        {Array.from({ length: bridgeSegments }).map((_, index) => {
          const x = 35 + index * 14;
          const y = 157;
          return (
            <g key={`plank-${index}`}>
              <rect
                x={x}
                y={y}
                width="14"
                height="4"
                fill="url(#wood)"
                stroke="#654321"
                strokeWidth="0.5"
              />
              {/* Wood grain lines */}
              <line
                x1={x + 3}
                y1={y}
                x2={x + 3}
                y2={y + 4}
                stroke="#654321"
                strokeWidth="0.3"
                opacity="0.5"
              />
              <line
                x1={x + 7}
                y1={y}
                x2={x + 7}
                y2={y + 4}
                stroke="#654321"
                strokeWidth="0.3"
                opacity="0.5"
              />
              <line
                x1={x + 11}
                y1={y}
                x2={x + 11}
                y2={y + 4}
                stroke="#654321"
                strokeWidth="0.3"
                opacity="0.5"
              />
            </g>
          );
        })}

        {/* Bridge ropes (only show when bridge has started) */}
        {bridgeSegments > 0 && (
          <>
            <path
              d={`M 35 155 Q ${35 + bridgeSegments * 7} ${150 - bridgeSegments * 0.5} ${35 + bridgeSegments * 14} 155`}
              stroke="#8B4513"
              strokeWidth="1.5"
              fill="none"
            />
            <path
              d={`M 35 161 Q ${35 + bridgeSegments * 7} ${166 + bridgeSegments * 0.3} ${35 + bridgeSegments * 14} 161`}
              stroke="#8B4513"
              strokeWidth="1.5"
              fill="none"
            />
          </>
        )}

        {/* Progress labels */}
        {clampedProgress < 25 && (
          <text
            x="100"
            y="30"
            textAnchor="middle"
            fontSize="12"
            fill="#fff"
            fontWeight="500"
          >
            🏗️ Starting the journey...
          </text>
        )}
        {clampedProgress >= 25 && clampedProgress < 50 && (
          <text
            x="100"
            y="30"
            textAnchor="middle"
            fontSize="12"
            fill="#fff"
            fontWeight="500"
          >
            🌉 Building the bridge...
          </text>
        )}
        {clampedProgress >= 50 && clampedProgress < 75 && (
          <text
            x="100"
            y="30"
            textAnchor="middle"
            fontSize="12"
            fill="#fff"
            fontWeight="500"
          >
            🚶 Halfway there!
          </text>
        )}
        {clampedProgress >= 75 && clampedProgress < 100 && (
          <text
            x="100"
            y="30"
            textAnchor="middle"
            fontSize="12"
            fill="#fff"
            fontWeight="500"
          >
            🏝️ Almost at your island!
          </text>
        )}
        {clampedProgress === 100 && (
          <text
            x="100"
            y="30"
            textAnchor="middle"
            fontSize="14"
            fill="#FFD700"
            fontWeight="600"
          >
            🎉 You made it!
          </text>
        )}

        {/* Progress percentage */}
        <text
          x="100"
          y="195"
          textAnchor="middle"
          fontSize="14"
          fontWeight="bold"
          fill="#fff"
        >
          {Math.round(clampedProgress)}%
        </text>
      </svg>
    </div>
  );
}
