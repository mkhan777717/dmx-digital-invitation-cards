import React from "react";
import { motion } from "framer-motion";

/**
 * SecondaryButton
 *
 * Ghost/outline CTA button. Reads border and text from theme vars.
 */
export function SecondaryButton({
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
      className={`inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold py-3.5 px-8 rounded-full disabled:opacity-50 disabled:pointer-events-none cursor-pointer transition-all duration-300 ${className}`}
      style={{
        border: "1px solid var(--theme-btn-ghost-border, rgba(212,175,55,0.5))",
        color: "var(--theme-btn-ghost-text, #F8F6F2)",
        background: "rgba(255,255,255,0.02)",
        backdropFilter: "blur(10px)",
      }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
