import React from "react";
import { motion } from "framer-motion";
import { SectionContainer } from "../../../common/SectionContainer";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";
import { useTheme } from "../../../../themes/ThemeProvider";

/**
 * HeroSection
 *
 * The main invitation hero — names, title, date display.
 *
 * Theme: Colors, ornament visibility, overlay from CSS custom properties.
 *
 * Variants control layout/presentation:
 *   "default"   → minimal centered layout, no corner ornaments
 *   "royal"     → gold corner brackets + radial overlay overlay + wider spacing
 *   "minimal"   → text-only, no background overlay treatment
 *
 * @param {string} names
 * @param {string} title
 * @param {string} kicker
 * @param {string} dateText
 * @param {string} bgImage
 * @param {"default"|"royal"|"minimal"} variant
 */
export function HeroSection({
  names = "Celebrants",
  title = "SAVE THE DATE",
  kicker = "THE CELEBRATION OF LOVE",
  dateText = "September 24, 2026",
  bgImage,
  variant = "default",
}) {
  const theme = useTheme();
  const showCorners = variant === "royal" || theme.heroCornerVisible === "1";

  return (
    <SectionContainer
      bgType="none"
      className="min-h-[85vh] flex flex-col items-center justify-center text-center"
    >
      {/* Background image if provided */}
      {bgImage && (
        <div className="absolute inset-0 z-0">
          <img
            src={bgImage}
            alt=""
            className="w-full h-full object-cover animate-bg-parallax"
          />
          <div
            className="absolute inset-0 backdrop-blur-[2px]"
            style={{
              background: "var(--theme-hero-overlay, rgba(11,11,18,0.80))",
            }}
          />
        </div>
      )}

      {/* Corner frame ornaments — theme/variant controlled */}
      {showCorners && (
        <>
          <div
            className="absolute left-10 top-10 h-10 w-10 pointer-events-none"
            style={{
              borderLeft: `var(--theme-corner-border-width, 1px) var(--theme-corner-border-style, solid) var(--theme-accent, #D4AF37)`,
              borderTop: `var(--theme-corner-border-width, 1px) var(--theme-corner-border-style, solid) var(--theme-accent, #D4AF37)`,
              opacity: "var(--theme-ornament-opacity, 0.3)",
            }}
          />
          <div
            className="absolute right-10 top-10 h-10 w-10 pointer-events-none"
            style={{
              borderRight: `var(--theme-corner-border-width, 1px) var(--theme-corner-border-style, solid) var(--theme-accent, #D4AF37)`,
              borderTop: `var(--theme-corner-border-width, 1px) var(--theme-corner-border-style, solid) var(--theme-accent, #D4AF37)`,
              opacity: "var(--theme-ornament-opacity, 0.3)",
            }}
          />
          <div
            className="absolute left-10 bottom-10 h-10 w-10 pointer-events-none"
            style={{
              borderLeft: `var(--theme-corner-border-width, 1px) var(--theme-corner-border-style, solid) var(--theme-accent, #D4AF37)`,
              borderBottom: `var(--theme-corner-border-width, 1px) var(--theme-corner-border-style, solid) var(--theme-accent, #D4AF37)`,
              opacity: "var(--theme-ornament-opacity, 0.3)",
            }}
          />
          <div
            className="absolute right-10 bottom-10 h-10 w-10 pointer-events-none"
            style={{
              borderRight: `var(--theme-corner-border-width, 1px) var(--theme-corner-border-style, solid) var(--theme-accent, #D4AF37)`,
              borderBottom: `var(--theme-corner-border-width, 1px) var(--theme-corner-border-style, solid) var(--theme-accent, #D4AF37)`,
              opacity: "var(--theme-ornament-opacity, 0.3)",
            }}
          />
        </>
      )}

      {/* Royal variant: extra ambient glow behind text */}
      {variant === "royal" && (
        <div
          className="absolute inset-0 pointer-events-none z-[1]"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 50%, var(--theme-accent-muted, rgba(212,175,55,0.07)), transparent 70%)",
          }}
        />
      )}

      <AnimatedSectionWrapper
        className={`relative z-10 space-y-8 max-w-xl mx-auto ${
          variant === "royal" ? "py-16 px-8" : "py-12 px-6"
        }`}
      >
        <span
          className="text-[10px] sm:text-xs uppercase tracking-[0.45em] font-semibold block"
          style={{ color: "var(--theme-kicker, #D4AF37)" }}
        >
          {kicker}
        </span>

        {/* Kicker rule line */}
        <div
          className="h-[1px] w-20 mx-auto"
          style={{
            background: `linear-gradient(90deg, transparent, var(--theme-divider, rgba(212,175,55,0.5)), transparent)`,
          }}
        />

        <div className="space-y-4">
          <span
            className="text-xs uppercase tracking-[0.3em] block"
            style={{ color: "var(--theme-muted, rgba(248,246,242,0.5))" }}
          >
            {title}
          </span>
          <h1
            className={`font-display leading-tight font-medium ${
              variant === "royal"
                ? "text-5xl sm:text-6xl md:text-7xl"
                : "text-4xl sm:text-5xl md:text-6xl"
            }`}
            style={{
              background:
                "linear-gradient(135deg, var(--theme-heading, #F8F6F2) 0%, var(--theme-accent, #D4AF37) 60%, #B8912A 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            {names}
          </h1>
        </div>

        <div className="pt-6">
          <p
            className="text-sm font-semibold tracking-[0.25em] uppercase"
            style={{ color: "var(--theme-body, rgba(248,246,242,0.80))" }}
          >
            {dateText}
          </p>
        </div>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
