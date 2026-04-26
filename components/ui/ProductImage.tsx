"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";

interface ProductImageProps {
  src: string;
  alt: string;
  accent: string;
  label?: string;
  sublabel?: string;
  size?: "sm" | "md" | "lg" | "xl" | "2xl" | "fluid";
  className?: string;
  priority?: boolean;
  animated?: boolean;
}

const isImageSrc = (src: string) => src.trim().length > 0;

const sizeMap = {
  sm: { w: 60, h: 170 },
  md: { w: 160, h: 460 },
  lg: { w: 220, h: 640 },
  xl: { w: 320, h: 920 },
  "2xl": { w: 460, h: 1320 },
};

export function ProductImage({
  src,
  alt,
  accent,
  label = "AROCANT",
  sublabel = "PARFUM DECANT",
  size = "md",
  className,
  priority,
  animated = false,
}: ProductImageProps) {
  const [errored, setErrored] = useState(false);
  const isFluid = size === "fluid";
  const dims = isFluid ? null : sizeMap[size];

  const Wrapper = animated ? motion.div : "div";
  const wrapperProps = animated
    ? {
        animate: { y: [0, -6, 0] },
        transition: { duration: 6, repeat: Infinity, ease: "easeInOut" as const },
      }
    : {};

  return (
    <Wrapper
      className={`relative ${isFluid ? "w-full h-full" : "inline-block"} ${className ?? ""}`}
      style={dims ? { width: dims.w, height: dims.h } : undefined}
      {...wrapperProps}
    >
      {isImageSrc(src) && !errored ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={isFluid ? "(min-width: 1024px) 600px, 100vw" : `${dims!.w}px`}
          priority={priority}
          className="object-contain"
          onError={() => setErrored(true)}
        />
      ) : (
        <SlimDecantSVG accent={accent} label={label} sublabel={sublabel} />
      )}
    </Wrapper>
  );
}

/**
 * Slim cylindrical decant atomizer SVG.
 * Designed to look like a real glass tube atomizer with crimped collar.
 */
function SlimDecantSVG({
  accent,
  label,
  sublabel,
}: {
  accent: string;
  label: string;
  sublabel: string;
}) {
  const id = `${label}-${accent}`.replace(/[^\w]/g, "");

  return (
    <svg
      viewBox="0 0 100 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {/* Liquid gradient — top lighter, bottom richer */}
        <linearGradient id={`liquid-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={accent} stopOpacity="0.65" />
          <stop offset="20%" stopColor={accent} stopOpacity="0.85" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.95" />
        </linearGradient>

        {/* Glass refraction — soft white sheen on left edge */}
        <linearGradient id={`glassEdge-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
          <stop offset="15%" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="85%" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.18" />
        </linearGradient>

        {/* Glass body subtle vertical depth */}
        <linearGradient id={`glassBody-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.05" />
        </linearGradient>

        {/* Cap metallic gradient */}
        <linearGradient id={`cap-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1a1a1a" />
          <stop offset="20%" stopColor="#3a3a3a" />
          <stop offset="50%" stopColor="#0d0d0d" />
          <stop offset="80%" stopColor="#2a2a2a" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>

        {/* Collar (crimped metal ring) */}
        <linearGradient id={`collar-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0a0a0a" />
          <stop offset="50%" stopColor="#4a4a4a" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>

        {/* Soft ground shadow */}
        <radialGradient id={`shadow-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="50" cy="288" rx="22" ry="3.5" fill={`url(#shadow-${id})`} />

      {/* Cap top (slightly darker rim) */}
      <rect x="40" y="34" width="20" height="3" rx="1" fill="#000000" opacity="0.7" />

      {/* Cap cylinder */}
      <rect
        x="40"
        y="36"
        width="20"
        height="46"
        rx="1.5"
        fill={`url(#cap-${id})`}
      />

      {/* Cap subtle highlight */}
      <rect x="42" y="40" width="1.5" height="38" rx="1" fill="#ffffff" opacity="0.18" />

      {/* Spray hole — tiny dot */}
      <circle cx="50" cy="38.5" r="0.7" fill="#000000" opacity="0.6" />

      {/* Crimped collar — metallic ring between cap and bottle */}
      <rect x="36" y="82" width="28" height="6" rx="0.5" fill={`url(#collar-${id})`} />
      <line x1="36" y1="84" x2="64" y2="84" stroke="#000000" strokeOpacity="0.5" strokeWidth="0.4" />
      <line x1="36" y1="86" x2="64" y2="86" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="0.3" />

      {/* Glass body — slim cylinder */}
      <rect
        x="38"
        y="88"
        width="24"
        height="190"
        rx="1.5"
        fill={`url(#liquid-${id})`}
      />

      {/* Glass body sheen overlay */}
      <rect
        x="38"
        y="88"
        width="24"
        height="190"
        rx="1.5"
        fill={`url(#glassEdge-${id})`}
      />
      <rect
        x="38"
        y="88"
        width="24"
        height="190"
        rx="1.5"
        fill={`url(#glassBody-${id})`}
      />

      {/* Inner glass highlight — left edge */}
      <rect x="39.5" y="92" width="1.2" height="180" rx="0.6" fill="#ffffff" opacity="0.28" />

      {/* Right edge subtle reflection */}
      <rect x="59.5" y="100" width="0.8" height="160" rx="0.4" fill="#ffffff" opacity="0.12" />

      {/* Glass outline */}
      <rect
        x="38"
        y="88"
        width="24"
        height="190"
        rx="1.5"
        stroke="#ffffff"
        strokeOpacity="0.18"
        strokeWidth="0.4"
        fill="none"
      />

      {/* Bottom ellipse — subtle base curve */}
      <ellipse cx="50" cy="278" rx="11.5" ry="1.2" fill="#000000" opacity="0.35" />

      {/* Liquid surface (meniscus) at top */}
      <ellipse cx="50" cy="92" rx="11.5" ry="1.5" fill={accent} opacity="0.3" />
      <ellipse cx="50" cy="92" rx="11.5" ry="1.5" fill="#ffffff" opacity="0.08" />

      {/* Label area — minimal silver foil */}
      <rect
        x="40.5"
        y="180"
        width="19"
        height="40"
        fill="#0a0a0a"
        opacity="0.18"
      />

      {/* Brand label */}
      <text
        x="50"
        y="195"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="4.2"
        fontFamily="Inter, sans-serif"
        fontWeight="500"
        letterSpacing="1.2"
        opacity="0.95"
      >
        {label}
      </text>

      {/* Sublabel */}
      <text
        x="50"
        y="208"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="2.4"
        fontFamily="Inter, sans-serif"
        fontWeight="300"
        letterSpacing="0.8"
        opacity="0.7"
      >
        {sublabel}
      </text>

      {/* Tiny size mark (e.g., 10ml) */}
      <text
        x="50"
        y="218"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="2"
        fontFamily="Inter, sans-serif"
        fontWeight="400"
        letterSpacing="0.5"
        opacity="0.5"
      >
        10ML · 33%
      </text>
    </svg>
  );
}
