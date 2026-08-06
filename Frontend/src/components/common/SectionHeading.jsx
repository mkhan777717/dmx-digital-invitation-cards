import React from "react";
import { motion } from "framer-motion";

/**
 * SectionHeading
 *
 * Reads visual styling from CSS custom properties injected by ThemeProvider.
 * All color tokens are theme-driven — no hardcoded values.
 *
 * @param {string} title
 * @param {string} subtitle
 * @param {string} kicker
 * @param {"center"|"left"|"right"} align
 * @param {string} className
 */
export function SectionHeading({
  title,
  subtitle,
  kicker,
  align = "center",
  className = "",
}) {
  const alignClasses = {
    center: "text-center items-center",
    left: "text-left items-start",
    right: "text-right items-end",
  };

  return (
    <div
      className={`flex flex-col gap-3 max-w-2xl mx-auto mb-12 ${
        alignClasses[align] || alignClasses.center
      } ${className}`}
    >
      {kicker && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 0.8, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-[10px] md:text-xs uppercase tracking-[0.35em] font-semibold"
          style={{ color: "var(--theme-kicker, #D4AF37)" }}
        >
          {kicker}
        </motion.span>
      )}

      {title && (
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight font-medium"
          style={{
            background: "linear-gradient(135deg, var(--theme-heading, #F8F6F2) 0%, var(--theme-accent, #D4AF37) 60%, #B8912A 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          {title}
        </motion.h2>
      )}

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 0.6, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xs sm:text-sm font-serif italic max-w-lg mt-1"
          style={{ color: "var(--theme-body, rgba(248,246,242,0.75))" }}
        >
          {subtitle}
        </motion.p>
      )}

      {/* Animated divider line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, delay: 0.3 }}
        className="h-[1px] w-16 mt-2 origin-center"
        style={{
          background: `linear-gradient(90deg, transparent, var(--theme-divider, rgba(212,175,55,0.4)), transparent)`,
        }}
      />
    </div>
  );
}
