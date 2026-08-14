import React from "react";
import { motion } from "framer-motion";

/**
 * PrimaryButton
 *
 * The main CTA button. Reads background, text, and shadow from theme vars.
 * Falls back to the existing btn-gold utility when no ThemeProvider is present.
 */
export function PrimaryButton({
  onClick,
  type = "button",
  disabled = false,
  children,
  className = "",
  ...props
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`relative inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold py-3.5 px-8 rounded-full disabled:opacity-50 disabled:pointer-events-none cursor-pointer transition-all duration-300 ${className}`}
      style={{
        background: "var(--theme-btn-bg, linear-gradient(135deg, #F5E8B8, #D4AF37 45%, #B8912A))",
        color: "var(--theme-btn-text, #0B0B12)",
        boxShadow: "var(--theme-btn-shadow, 0 10px 30px -6px rgba(212,175,55,0.5)), inset 0 1px 0 rgba(255,255,255,0.4)",
      }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
