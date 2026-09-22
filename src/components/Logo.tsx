import React from 'react';

interface LogoProps {
  className?: string;
  size?: number;
  glow?: boolean;
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  size = 40,
  glow = true,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block select-none ${glow ? 'filter drop-shadow-[0_0_12px_rgba(6,182,212,0.6)]' : ''} ${className}`}
    >
      <defs>
        {/* Cyan Neon Gradient */}
        <linearGradient id="cyanNeon" x1="20" y1="20" x2="180" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00f5ff" />
          <stop offset="100%" stopColor="#0ea5e9" />
        </linearGradient>

        {/* Purple / Violet Lightning Gradient */}
        <linearGradient id="purpleLightning" x1="70" y1="20" x2="130" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="50%" stopColor="#9333ea" />
          <stop offset="100%" stopColor="#7e22ce" />
        </linearGradient>

        {/* Lightning Inner Highlight */}
        <linearGradient id="purpleGlow" x1="100" y1="20" x2="100" y2="180" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f3e8ff" />
          <stop offset="60%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#9333ea" />
        </linearGradient>

        {/* Glow Filters */}
        <filter id="neonCyanGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="neonPurpleGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4.5" result="blur" />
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
        stroke="url(#cyanNeon)"
        strokeWidth="10"
        strokeLinecap="square"
        strokeLinejoin="miter"
        filter="url(#neonCyanGlow)"
      />

      {/* Top Right Chamfered Arch */}
      <path
        d="M 88 36 L 126 36 L 162 72 L 162 92"
        stroke="url(#cyanNeon)"
        strokeWidth="10"
        strokeLinecap="square"
        strokeLinejoin="miter"
        filter="url(#neonCyanGlow)"
      />

      {/* Inner Top-Left Circuit Notch */}
      <path
        d="M 72 62 L 62 62 L 62 88"
        stroke="url(#cyanNeon)"
        strokeWidth="8"
        strokeLinecap="square"
        strokeLinejoin="miter"
        opacity="0.9"
      />

      {/* Bottom Left Bracket */}
      <path
        d="M 40 112 L 40 164 L 68 164"
        stroke="url(#cyanNeon)"
        strokeWidth="10"
        strokeLinecap="square"
        strokeLinejoin="miter"
        filter="url(#neonCyanGlow)"
      />

      {/* Inner Bottom-Left Circuit Notch */}
      <path
        d="M 62 112 L 62 138 L 72 138"
        stroke="url(#cyanNeon)"
        strokeWidth="8"
        strokeLinecap="square"
        strokeLinejoin="miter"
        opacity="0.9"
      />

      {/* Bottom Right Chamfered Arch */}
      <path
        d="M 162 108 L 162 128 L 126 164 L 88 164"
        stroke="url(#cyanNeon)"
        strokeWidth="10"
        strokeLinecap="square"
        strokeLinejoin="miter"
        filter="url(#neonCyanGlow)"
      />

      {/* Right Circuit Node Accent Lines */}
      <path
        d="M 126 62 L 140 76 L 140 90"
        stroke="url(#cyanNeon)"
        strokeWidth="6"
        strokeLinecap="square"
        opacity="0.75"
      />
      <path
        d="M 140 110 L 140 124 L 126 138"
        stroke="url(#cyanNeon)"
        strokeWidth="6"
        strokeLinecap="square"
        opacity="0.75"
      />

      {/* --- Central Neon Purple Lightning Bolt (⚡) --- */}
      {/* Outer Bolt Shadow & Body */}
      <polygon
        points="122,22 88,96 118,96 78,178 132,90 102,90"
        fill="url(#purpleLightning)"
        filter="url(#neonPurpleGlow)"
      />

      {/* Inner Bolt Core Stroke for Extra High-Vibrance Neon Glow */}
      <polygon
        points="122,22 88,96 118,96 78,178 132,90 102,90"
        fill="none"
        stroke="url(#purpleGlow)"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
    </svg>
  );
};
