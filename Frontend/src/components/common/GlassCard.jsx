import React from "react";
import { motion } from "framer-motion";

/**
 * GlassCard
 *
 * A frosted-glass card primitive. Reads border and background from theme vars.
 *
 * @param {"light"|"strong"|"theme"} variant
 *   - "light"   → subtle glass shimmer (default)
 *   - "strong"  → deep glass with royal purple tint
 *   - "theme"   → fully theme-driven via --theme-card-bg / --theme-card-border
 * @param {string}  className
 * @param {function} onClick
 */
export function GlassCard({
  variant = "light",
  className = "",
  children,
  onClick,
  ...props
}) {
  const CardComponent = onClick ? motion.div : "div";
  const hoverProps = onClick
    ? {
        whileHover: { y: -5, transition: { duration: 0.3 } },
        whileTap: { scale: 0.98 },
      }
    : {};

  // Static glass classes for non-theme variants (backward-compatible)
  const staticClass =
    variant === "strong"
      ? "glass-strong"
      : variant === "light"
      ? "glass"
      : ""; // "theme" variant uses inline style instead

  // For "theme" variant, pull from CSS variables
  const themeStyle =
    variant === "theme"
      ? {
          background: "var(--theme-card-bg, linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02)))",
          border: "1px solid var(--theme-card-border, rgba(212,175,55,0.2))",
          boxShadow: "var(--theme-card-shadow, 0 20px 60px -20px rgba(0,0,0,0.6))",
          backdropFilter: "blur(var(--theme-glass-blur, 18px)) saturate(140%)",
        }
      : {};

  return (
    <CardComponent
      onClick={onClick}
      className={`rounded-[2rem] p-6 md:p-8 transition-all ${staticClass} ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
      style={themeStyle}
      {...(onClick ? hoverProps : {})}
      {...props}
    >
      {children}
    </CardComponent>
  );
}
