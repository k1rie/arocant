"use client";

import { motion } from "framer-motion";

interface PerfumeBottleProps {
  accent: string;
  label?: string;
  sublabel?: string;
  size?: "sm" | "md" | "lg" | "xl";
  rotate?: number;
  className?: string;
  animated?: boolean;
}

const sizeMap = {
  sm: { w: 90, h: 140 },
  md: { w: 140, h: 220 },
  lg: { w: 200, h: 320 },
  xl: { w: 280, h: 440 },
};

export function PerfumeBottle({
  accent,
  label = "AROCANT",
  sublabel = "PARFUM DECANT",
  size = "md",
  rotate = 0,
  className,
  animated = true,
}: PerfumeBottleProps) {
  const dims = sizeMap[size];

  const Wrapper = animated ? motion.div : "div";
  const wrapperProps = animated
    ? {
        animate: { y: [0, -12, 0], rotate: [rotate, rotate + 0.5, rotate] },
        transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const },
      }
    : { style: { transform: `rotate(${rotate}deg)` } };

  return (
    <Wrapper
      className={`relative inline-block ${className ?? ""}`}
      style={{ width: dims.w, height: dims.h }}
      {...wrapperProps}
    >
      <svg
        viewBox="0 0 200 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        width="100%"
        height="100%"
      >
        <defs>
          <linearGradient
            id={`liquid-${label}-${accent}`}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop offset="0%" stopColor={accent} stopOpacity="0.85" />
            <stop offset="60%" stopColor={accent} stopOpacity="1" />
            <stop offset="100%" stopColor={accent} stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id={`glass-${label}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.05" />
            <stop offset="40%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id={`cap-${label}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2a2a2a" />
            <stop offset="50%" stopColor="#0a0a0a" />
            <stop offset="100%" stopColor="#1a1a1a" />
          </linearGradient>
          <linearGradient id={`shine-${label}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <filter id={`glow-${label}`}>
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Glow behind bottle */}
        <ellipse
          cx="100"
          cy="200"
          rx="90"
          ry="100"
          fill={accent}
          opacity="0.15"
          filter={`url(#glow-${label})`}
        />

        {/* Bottle body */}
        <rect
          x="40"
          y="100"
          width="120"
          height="180"
          rx="6"
          fill={`url(#liquid-${label}-${accent})`}
          opacity="0.9"
        />

        {/* Glass overlay */}
        <rect
          x="40"
          y="100"
          width="120"
          height="180"
          rx="6"
          fill={`url(#glass-${label})`}
        />

        {/* Glass edges */}
        <rect
          x="40"
          y="100"
          width="120"
          height="180"
          rx="6"
          stroke="#ffffff"
          strokeOpacity="0.3"
          strokeWidth="0.5"
          fill="none"
        />

        {/* Inner reflection line */}
        <line
          x1="65"
          y1="115"
          x2="65"
          y2="270"
          stroke="#ffffff"
          strokeOpacity="0.18"
          strokeWidth="1.5"
        />

        {/* Atomizer collar */}
        <rect x="80" y="80" width="40" height="22" fill="url(#cap-${label})" rx="2" />
        <rect x="80" y="80" width="40" height="3" fill="#000000" opacity="0.4" />

        {/* Atomizer cap */}
        <rect x="84" y="40" width="32" height="44" rx="4" fill={`url(#cap-${label})`} />
        <rect x="84" y="40" width="32" height="4" fill="#000000" opacity="0.5" rx="4" />

        {/* Spray hole */}
        <circle cx="108" cy="50" r="2" fill="#000000" opacity="0.6" />

        {/* Highlight on cap */}
        <rect x="86" y="42" width="3" height="40" fill="#ffffff" opacity="0.18" rx="2" />

        {/* Label */}
        <text
          x="100"
          y="195"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="14"
          fontFamily="Inter, sans-serif"
          fontWeight="500"
          letterSpacing="2"
        >
          {label}
        </text>
        <text
          x="100"
          y="215"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="7"
          fontFamily="Inter, sans-serif"
          fontWeight="300"
          letterSpacing="1.5"
          opacity="0.85"
        >
          {sublabel}
        </text>

        {/* Diagonal shine */}
        <rect
          x="40"
          y="100"
          width="40"
          height="180"
          fill={`url(#shine-${label})`}
          opacity="0.5"
        />
      </svg>
    </Wrapper>
  );
}
