"use client";

import { motion, MotionProps } from "framer-motion";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline";

interface ButtonProps extends Omit<MotionProps, "children"> {
  children: ReactNode;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  fullWidth?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-arc-gold text-arc-black hover:bg-arc-gold-light",
  secondary:
    "bg-arc-onyx text-arc-cream border border-arc-line hover:border-arc-gold/50",
  ghost: "text-arc-cream hover:text-arc-gold",
  outline:
    "border border-arc-line text-arc-cream hover:border-arc-gold hover:text-arc-gold",
};

const sizes = {
  sm: "px-4 py-2 text-xs tracking-[0.15em]",
  md: "px-6 py-3 text-xs tracking-[0.18em]",
  lg: "px-7 py-3.5 text-[13px] tracking-[0.2em]",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  disabled,
  type = "button",
  fullWidth,
  ...rest
}: ButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={`
        relative inline-flex items-center justify-center gap-2
        font-sans font-medium uppercase
        transition-colors duration-200 cursor-pointer
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
