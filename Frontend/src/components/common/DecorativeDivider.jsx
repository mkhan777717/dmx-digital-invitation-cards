import React from "react";

/**
 * DecorativeDivider
 *
 * Ornamental separator between sections. All colors driven by theme CSS vars.
 *
 * @param {"simple"|"diamond"|"flourish"} variant
 *   - "simple"  → three-dot ornament
 *   - "diamond" → diamond SVG icon
 *   - "flourish" → floral cross SVG icon
 * @param {string} className
 */
export function DecorativeDivider({
  variant = "simple",
  className = "",
}) {
  const ornamentStyle = {
    color: "var(--theme-ornament, #D4AF37)",
    opacity: "var(--theme-ornament-opacity, 0.6)",
  };

  return (
    <div className={`flex items-center justify-center w-full gap-4 py-8 ${className}`}>
      {/* Left rule */}
      <div
        className="h-[1px] flex-1"
        style={{
          background: `linear-gradient(to right, transparent, var(--theme-divider-line, rgba(212,175,55,0.3)))`,
        }}
      />

      {/* Center ornament */}
      {variant === "simple" && (
        <span
          className="text-[10px] tracking-widest font-serif font-light"
          style={ornamentStyle}
        >
          ✧ ✧ ✧
        </span>
      )}

      {variant === "diamond" && (
        <svg
          className="w-5 h-5"
          style={ornamentStyle}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path
            d="M12 2L2 12l10 10 10-10L12 2z"
            fill="currentColor"
            fillOpacity="0.1"
          />
          <circle cx="12" cy="12" r="2" fill="currentColor" />
        </svg>
      )}

      {variant === "flourish" && (
        <svg
          className="w-8 h-8"
          style={ornamentStyle}
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
        >
          <path
            d="M16 2C16 2 13 8 9 9C5 10 2 12 2 16C2 20 5 22 9 23C13 24 16 30 16 30C16 30 19 24 23 23C27 22 30 20 30 16C30 12 27 10 23 9C19 8 16 2 16 2Z"
            fill="currentColor"
            fillOpacity="0.05"
          />
          <path d="M16 8V24" strokeLinecap="round" />
          <path d="M8 16H24" strokeLinecap="round" />
          <circle cx="16" cy="16" r="3" fill="currentColor" />
        </svg>
      )}

      {/* Right rule */}
      <div
        className="h-[1px] flex-1"
        style={{
          background: `linear-gradient(to left, transparent, var(--theme-divider-line, rgba(212,175,55,0.3)))`,
        }}
      />
    </div>
  );
}
