import { CSSProperties } from "react";

interface LogoProps {
  size?: number;
  className?: string;
  style?: CSSProperties;
  monochrome?: boolean;
}

/**
 * Arocant logo mark
 *
 * Concept: a single drop of essence transferred from the original bottle to a decant.
 * The vertical stem represents the act of pouring (decanting).
 * The droplet represents the captured essence — one perfect drop.
 *
 * "El lujo se mide en gotas" — every drop is intentional.
 */
export function LogoMark({ size = 32, className, style, monochrome }: LogoProps) {
  const color = monochrome ? "currentColor" : "#c9a961";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      aria-label="Arocant"
    >
      {/* Falling stem — the act of decanting */}
      <line
        x1="20"
        y1="5"
        x2="20"
        y2="20"
        stroke={color}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Captured droplet — the essence */}
      <path
        d="M20 19 C 26 26 27 30 27 32 A 7 7 0 0 1 13 32 C 13 30 14 26 20 19 Z"
        fill={color}
      />
      {/* Subtle inner highlight — the glass/atomizer */}
      <path
        d="M16 28 A 4 4 0 0 0 17.5 32"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="0.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export function LogoFull({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark size={26} />
      <span className="font-display text-base tracking-[0.32em] font-medium text-arc-cream">
        AROCANT
      </span>
    </div>
  );
}
