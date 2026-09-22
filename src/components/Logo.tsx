import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  glow?: boolean;
  variant?: 'mark' | 'card';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 44,
  glow = true,
  variant = 'mark',
}) => {
  if (variant === 'card') {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`inline-block select-none transition-all duration-300 ${
          glow ? 'drop-shadow-[0_0_18px_rgba(0,245,255,0.45)]' : ''
        } ${className}`}
      >
        <defs>
          <radialGradient id="bgGlowCard" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#0c1730" />
            <stop offset="70%" stopColor="#050814" />
            <stop offset="100%" stopColor="#02040a" />
          </radialGradient>

          <linearGradient id="cyanNeonCard" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00f5ff" />
            <stop offset="100%" stopColor="#0ea5e9" />
          </linearGradient>

          <linearGradient id="purpleLightningCard" x1="70" y1="20" x2="130" y2="190" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#c084fc" />
            <stop offset="50%" stopColor="#9333ea" />
            <stop offset="100%" stopColor="#7e22ce" />
          </linearGradient>

          <linearGradient id="purpleGlowCard" x1="100" y1="20" x2="100" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f3e8ff" />
            <stop offset="60%" stopColor="#c084fc" />
            <stop offset="100%" stopColor="#9333ea" />
          </linearGradient>

          <filter id="neonCyanGlowCard" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <filter id="neonPurpleGlowCard" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <rect width="512" height="512" rx="96" fill="url(#bgGlowCard)" />
        <rect x="4" y="4" width="504" height="504" rx="92" stroke="#00f5ff" strokeOpacity="0.25" strokeWidth="4" />

        <g transform="translate(76, 76) scale(1.8)">
          <path d="M 68 36 L 40 36 L 40 88" stroke="url(#cyanNeonCard)" strokeWidth="10" strokeLinecap="square" strokeLinejoin="miter" filter="url(#neonCyanGlowCard)" />
          <path d="M 88 36 L 126 36 L 162 72 L 162 92" stroke="url(#cyanNeonCard)" strokeWidth="10" strokeLinecap="square" strokeLinejoin="miter" filter="url(#neonCyanGlowCard)" />
          <path d="M 72 62 L 62 62 L 62 88" stroke="url(#cyanNeonCard)" strokeWidth="8" strokeLinecap="square" strokeLinejoin="miter" opacity="0.9" />
          <path d="M 40 112 L 40 164 L 68 164" stroke="url(#cyanNeonCard)" strokeWidth="10" strokeLinecap="square" strokeLinejoin="miter" filter="url(#neonCyanGlowCard)" />
          <path d="M 62 112 L 62 138 L 72 138" stroke="url(#cyanNeonCard)" strokeWidth="8" strokeLinecap="square" strokeLinejoin="miter" opacity="0.9" />
          <path d="M 162 108 L 162 128 L 126 164 L 88 164" stroke="url(#cyanNeonCard)" strokeWidth="10" strokeLinecap="square" strokeLinejoin="miter" filter="url(#neonCyanGlowCard)" />
          <path d="M 126 62 L 140 76 L 140 90" stroke="url(#cyanNeonCard)" strokeWidth="6" strokeLinecap="square" opacity="0.75" />
          <path d="M 140 110 L 140 124 L 126 138" stroke="url(#cyanNeonCard)" strokeWidth="6" strokeLinecap="square" opacity="0.75" />

          <polygon points="122,22 88,96 118,96 78,178 132,90 102,90" fill="url(#purpleLightningCard)" filter="url(#neonPurpleGlowCard)" />
          <polygon points="122,22 88,96 118,96 78,178 132,90 102,90" fill="none" stroke="url(#purpleGlowCard)" strokeWidth="3.5" strokeLinejoin="round" />
        </g>
      </svg>
    );
  }

  // Standalone official logo mark with tight, optically centered viewBox
  return (
    <svg
      width={size}
      height={size}
      viewBox="16 12 170 176"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block select-none transition-all duration-300 ${
        glow ? 'drop-shadow-[0_0_12px_rgba(0,245,255,0.5)]' : ''
      } ${className}`}
    >
      <defs>
        {/* Cyan Neon Gradient */}
        <linearGradient id="cyanNeonMark" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00f5ff" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>

        {/* Purple / Violet Lightning Gradient */}
        <linearGradient id="purpleLightningMark" x1="70" y1="20" x2="130" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="50%" stopColor="#9333ea" />
          <stop offset="100%" stopColor="#7e22ce" />
        </linearGradient>

        {/* Lightning Inner Highlight */}
        <linearGradient id="purpleGlowMark" x1="100" y1="20" x2="100" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f3e8ff" />
          <stop offset="60%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#9333ea" />
        </linearGradient>

        {/* Glow Filters */}
        <filter id="neonCyanGlowMark" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="neonPurpleGlowMark" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* --- Outer Segmented Cyber "D" Shape (Cyan) --- */}

      {/* Top Left Bracket */}
      <path
        d="M 68 36 L 40 36 L 40 88"
        stroke="url(#cyanNeonMark)"
        strokeWidth="10"
        strokeLinecap="square"
        strokeLinejoin="miter"
        filter="url(#neonCyanGlowMark)"
      />

      {/* Top Right Chamfered Arch */}
      <path
        d="M 88 36 L 126 36 L 162 72 L 162 92"
        stroke="url(#cyanNeonMark)"
        strokeWidth="10"
        strokeLinecap="square"
        strokeLinejoin="miter"
        filter="url(#neonCyanGlowMark)"
      />

      {/* Inner Top-Left Circuit Notch */}
      <path
        d="M 72 62 L 62 62 L 62 88"
        stroke="url(#cyanNeonMark)"
        strokeWidth="8"
        strokeLinecap="square"
        strokeLinejoin="miter"
        opacity="0.9"
      />

      {/* Bottom Left Bracket */}
      <path
        d="M 40 112 L 40 164 L 68 164"
        stroke="url(#cyanNeonMark)"
        strokeWidth="10"
        strokeLinecap="square"
        strokeLinejoin="miter"
        filter="url(#neonCyanGlowMark)"
      />

      {/* Inner Bottom-Left Circuit Notch */}
      <path
        d="M 62 112 L 62 138 L 72 138"
        stroke="url(#cyanNeonMark)"
        strokeWidth="8"
        strokeLinecap="square"
        strokeLinejoin="miter"
        opacity="0.9"
      />

      {/* Bottom Right Chamfered Arch */}
      <path
        d="M 162 108 L 162 128 L 126 164 L 88 164"
        stroke="url(#cyanNeonMark)"
        strokeWidth="10"
        strokeLinecap="square"
        strokeLinejoin="miter"
        filter="url(#neonCyanGlowMark)"
      />

      {/* Right Circuit Node Accent Lines */}
      <path
        d="M 126 62 L 140 76 L 140 90"
        stroke="url(#cyanNeonMark)"
        strokeWidth="6"
        strokeLinecap="square"
        opacity="0.75"
      />
      <path
        d="M 140 110 L 140 124 L 126 138"
        stroke="url(#cyanNeonMark)"
        strokeWidth="6"
        strokeLinecap="square"
        opacity="0.75"
      />

      {/* --- Central Neon Purple Lightning Bolt (⚡) --- */}
      <polygon
        points="122,22 88,96 118,96 78,178 132,90 102,90"
        fill="url(#purpleLightningMark)"
        filter="url(#neonPurpleGlowMark)"
      />

      <polygon
        points="122,22 88,96 118,96 78,178 132,90 102,90"
        fill="none"
        stroke="url(#purpleGlowMark)"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </svg>
  );
};
