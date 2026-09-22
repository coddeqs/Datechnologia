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
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block select-none transition-all duration-300 ${
        glow ? 'drop-shadow-[0_0_16px_rgba(6,182,212,0.45)]' : ''
      } ${className}`}
    >
      <defs>
        {/* Subtle Badge Surface Gradient */}
        <linearGradient id="daBadgeGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B132B" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#070C1E" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#030712" stopOpacity="0.98" />
        </linearGradient>

        {/* Outer Glow Border Gradient */}
        <linearGradient id="daBorderGrad" x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.8" />
          <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#818CF8" stopOpacity="0.6" />
        </linearGradient>

        {/* Primary D Arch Neon Gradient */}
        <linearGradient id="daNeonGrad" x1="20" y1="15" x2="85" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00F5FF" />
          <stop offset="45%" stopColor="#0EA5E9" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>

        {/* Stem Gradient */}
        <linearGradient id="daStemGrad" x1="24" y1="20" x2="24" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>

        {/* Tech Chevron Core Highlight */}
        <linearGradient id="daCoreGrad" x1="42" y1="36" x2="68" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="50%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
      </defs>

      {/* --- Badge Base (Modern Squircle Frame) --- */}
      <rect
        x="3"
        y="3"
        width="94"
        height="94"
        rx="22"
        fill="url(#daBadgeGrad)"
        stroke="url(#daBorderGrad)"
        strokeWidth="1.75"
      />

      {/* Subtle Inner Accent Grid / Circuit Ring */}
      <rect
        x="8"
        y="8"
        width="84"
        height="84"
        rx="18"
        fill="none"
        stroke="rgba(34, 211, 238, 0.08)"
        strokeWidth="1"
        strokeDasharray="4 6"
      />

      {/* --- Stylized "D" Mark with Integrated "A" / Tech Chevron --- */}

      {/* Left Vertical Pillar of the "D" */}
      <rect
        x="24"
        y="24"
        width="9"
        height="52"
        rx="4.5"
        fill="url(#daStemGrad)"
      />

      {/* Top and Bottom Connecting Bridge Nodes */}
      <circle cx="28.5" cy="28.5" r="2.5" fill="#FFFFFF" opacity="0.9" />
      <circle cx="28.5" cy="71.5" r="2.5" fill="#38BDF8" opacity="0.9" />

      {/* Futuristic Outer Arch of the "D" */}
      <path
        d="M 33 26 H 52 C 69 26 80 36 80 50 C 80 64 69 74 52 74 H 33"
        stroke="url(#daNeonGrad)"
        strokeWidth="8.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Dynamic Forward Chevron / Tech Delta (Represents 'A', Code '>', and Progress) */}
      <path
        d="M 44 38 L 57 50 L 44 62"
        stroke="url(#daCoreGrad)"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Center Intelligence Node (Pulse) */}
      <circle cx="68" cy="50" r="3.2" fill="#00F5FF">
        <animate
          attributeName="opacity"
          values="0.4;1;0.4"
          dur="2.5s"
          repeatCount="indefinite"
        />
      </circle>
    </svg>
  );
};
