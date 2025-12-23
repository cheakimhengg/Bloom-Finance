'use client';

/**
 * Rocket Journey Component
 * Visual representation of goal progress as a rocket launching to the moon
 */

interface RocketJourneyProps {
  progress: number; // 0-100
  size?: number;
}

export function RocketJourney({ progress, size = 200 }: RocketJourneyProps) {
  // Clamp progress between 0 and 100
  const clampedProgress = Math.max(0, Math.min(100, progress));

  // Calculate rocket position (starts at bottom, goes to top)
  const rocketY = 150 - (clampedProgress / 100) * 100;

  // Calculate flame intensity
  const flameOpacity = Math.min(1, clampedProgress / 50);

  return (
    <div className="flex items-center justify-center">
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        className="drop-shadow-lg"
      >
        <defs>
          {/* Space background gradient */}
          <radialGradient id="space">
            <stop offset="0%" stopColor="#1a1a2e" />
            <stop offset="100%" stopColor="#0f0f1e" />
          </radialGradient>
          {/* Rocket body gradient */}
          <linearGradient id="rocketBody" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E8E8E8" />
            <stop offset="100%" stopColor="#A0A0A0" />
          </linearGradient>
          {/* Rocket window */}
          <radialGradient id="window">
            <stop offset="0%" stopColor="#87CEEB" />
            <stop offset="100%" stopColor="#4682B4" />
          </radialGradient>
          {/* Flame gradient */}
          <linearGradient id="flame" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFD700" />
            <stop offset="50%" stopColor="#FF8C00" />
            <stop offset="100%" stopColor="#FF4500" />
          </linearGradient>
        </defs>

        {/* Space background */}
        <rect width="200" height="200" fill="url(#space)" rx="10" />

        {/* Stars */}
        {[...Array(30)].map((_, i) => {
          const x = (i * 37 + 17) % 200;
          const y = (i * 53 + 23) % 180;
          const size = ((i % 3) + 1) * 0.5;
          return (
            <circle
              key={`star-${i}`}
              cx={x}
              cy={y}
              r={size}
              fill="#FFF"
              opacity={0.3 + ((i % 5) / 10)}
            />
          );
        })}

        {/* Moon (only visible when progress > 60%) */}
        {clampedProgress > 60 && (
          <g>
            <circle cx="160" cy="40" r="25" fill="#F0E68C" opacity="0.9" />
            {/* Moon craters */}
            <circle cx="155" cy="35" r="4" fill="#D4AF37" opacity="0.5" />
            <circle cx="165" cy="42" r="3" fill="#D4AF37" opacity="0.5" />
            <circle cx="158" cy="45" r="2.5" fill="#D4AF37" opacity="0.5" />
          </g>
        )}

        {/* Launch pad */}
        <rect x="85" y="175" width="30" height="3" fill="#808080" />
        <rect x="80" y="178" width="40" height="5" fill="#606060" />

        {/* Smoke/exhaust trail (only when rocket is moving) */}
        {clampedProgress > 5 && (
          <g opacity={Math.min(0.5, (clampedProgress - 5) / 100)}>
            <ellipse
              cx="100"
              cy={rocketY + 30}
              rx="8"
              ry="12"
              fill="#CCC"
              opacity="0.4"
            />
            <ellipse
              cx="100"
              cy={rocketY + 40}
              rx="10"
              ry="15"
              fill="#AAA"
              opacity="0.3"
            />
            <ellipse
              cx="100"
              cy={rocketY + 52}
              rx="12"
              ry="18"
              fill="#888"
              opacity="0.2"
            />
          </g>
        )}

        {/* Rocket flames (only when moving) */}
        {clampedProgress > 0 && (
          <g opacity={flameOpacity}>
            {/* Center flame */}
            <ellipse
              cx="100"
              cy={rocketY + 25}
              rx="4"
              ry="8"
              fill="url(#flame)"
            />
            {/* Side flames */}
            <ellipse
              cx="92"
              cy={rocketY + 23}
              rx="3"
              ry="6"
              fill="url(#flame)"
              opacity="0.9"
            />
            <ellipse
              cx="108"
              cy={rocketY + 23}
              rx="3"
              ry="6"
              fill="url(#flame)"
              opacity="0.9"
            />
          </g>
        )}

        {/* Rocket */}
        <g style={{ transform: `translateY(${rocketY - 150}px)` }}>
          {/* Rocket nose cone */}
          <path
            d="M 100 150 L 110 165 L 90 165 Z"
            fill="#FF6347"
          />
          {/* Rocket body */}
          <rect
            x="90"
            y="165"
            width="20"
            height="30"
            fill="url(#rocketBody)"
            rx="2"
          />
          {/* Rocket window */}
          <circle cx="100" cy="175" r="5" fill="url(#window)" />
          {/* Window reflection */}
          <circle cx="98" cy="173" r="2" fill="#FFF" opacity="0.6" />

          {/* Rocket fins */}
          <path
            d="M 90 185 L 85 200 L 90 195 Z"
            fill="#4169E1"
          />
          <path
            d="M 110 185 L 115 200 L 110 195 Z"
            fill="#4169E1"
          />

          {/* Rocket details (stripes) */}
          <rect x="90" y="170" width="20" height="1" fill="#FF6347" opacity="0.5" />
          <rect x="90" y="180" width="20" height="1" fill="#FF6347" opacity="0.5" />
          <rect x="90" y="190" width="20" height="1" fill="#FF6347" opacity="0.5" />
        </g>

        {/* Progress status */}
        {clampedProgress < 20 && (
          <text
            x="100"
            y="25"
            textAnchor="middle"
            fontSize="12"
            fill="#FFF"
            fontWeight="500"
          >
            🚀 Preparing for launch...
          </text>
        )}
        {clampedProgress >= 20 && clampedProgress < 50 && (
          <text
            x="100"
            y="25"
            textAnchor="middle"
            fontSize="12"
            fill="#FFF"
            fontWeight="500"
          >
            🔥 Liftoff! Gaining altitude...
          </text>
        )}
        {clampedProgress >= 50 && clampedProgress < 80 && (
          <text
            x="100"
            y="25"
            textAnchor="middle"
            fontSize="12"
            fill="#FFF"
            fontWeight="500"
          >
            🌟 Soaring through space!
          </text>
        )}
        {clampedProgress >= 80 && clampedProgress < 100 && (
          <text
            x="100"
            y="25"
            textAnchor="middle"
            fontSize="12"
            fill="#FFD700"
            fontWeight="600"
          >
            🌙 Approaching the moon!
          </text>
        )}
        {clampedProgress === 100 && (
          <text
            x="100"
            y="25"
            textAnchor="middle"
            fontSize="14"
            fill="#FFD700"
            fontWeight="700"
          >
            🎊 Landed! Mission complete!
          </text>
        )}

        {/* Progress percentage */}
        <text
          x="100"
          y="195"
          textAnchor="middle"
          fontSize="14"
          fontWeight="bold"
          fill="#FFF"
        >
          {Math.round(clampedProgress)}%
        </text>
      </svg>
    </div>
  );
}
