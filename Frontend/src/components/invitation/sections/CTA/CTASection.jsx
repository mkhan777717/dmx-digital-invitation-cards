import React from "react";
import { SectionContainer } from "../../../common/SectionContainer";
import { GlassCard } from "../../../common/GlassCard";
import { PrimaryButton } from "../../../common/PrimaryButton";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

/**
 * CTASection
 *
 * RSVP / call-to-action block.
 *
 * Theme: Card bg gradient, glow color, text colors from CSS vars.
 *
 * Variants:
 *   "card"     → frosted glass card with ambient glow effect (default)
 *   "minimal"  → plain centered text and button, no card chrome
 *
 * @param {string} title
 * @param {string} description
 * @param {string} buttonText
 * @param {function} onAction
 * @param {"card"|"minimal"} variant
 */
export function CTASection({
  title = "Will You Join Us?",
  description = "Please let us know your attendance details before the deadline date, so we can organize the dinner placements.",
  buttonText = "Confirm Attendance (RSVP)",
  onAction,
  variant = "card",
}) {
  const kickerStyle = { color: "var(--theme-kicker, #D4AF37)" };
  const bodyStyle = { color: "var(--theme-body, rgba(248,246,242,0.75))" };

  const titleEl = (
    <h3
      className="font-display text-2xl sm:text-3xl md:text-4xl leading-tight font-medium"
      style={{
        background: "linear-gradient(135deg, var(--theme-heading, #F8F6F2) 0%, var(--theme-accent, #D4AF37) 60%, #B8912A 100%)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
      }}
    >
      {title}
    </h3>
  );

  if (variant === "minimal") {
    return (
      <SectionContainer bgType="none">
        <AnimatedSectionWrapper className="max-w-xl mx-auto text-center space-y-6">
          <span className="text-[10px] uppercase tracking-[0.3em] font-semibold block" style={kickerStyle}>
            RSVP PORTAL
          </span>
          {titleEl}
          <p className="text-xs sm:text-sm leading-relaxed font-serif italic" style={bodyStyle}>
            {description}
          </p>
          {onAction && (
            <div className="pt-4">
              <PrimaryButton onClick={onAction}>
                {buttonText}
              </PrimaryButton>
            </div>
          )}
        </AnimatedSectionWrapper>
      </SectionContainer>
    );
  }

  // Default: "card" variant
  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-3xl mx-auto">
        <GlassCard
          variant="theme"
          className="text-center p-8 md:p-12 relative overflow-hidden"
          style={{
            border: "1px solid var(--theme-accent-border, rgba(212,175,55,0.30))",
            background: "var(--theme-cta-bg, linear-gradient(135deg, rgba(45,10,84,0.60), rgba(11,11,18,0.95)))",
          }}
        >
          {/* Ambient glow */}
          <div
            className="absolute -left-20 -top-20 h-40 w-40 rounded-full blur-[50px] pointer-events-none"
            style={{ background: "var(--theme-cta-glow, rgba(212,175,55,0.05))" }}
          />

          <div className="relative z-10 space-y-6 max-w-lg mx-auto">
            <span className="text-[10px] uppercase tracking-[0.3em] font-semibold block" style={kickerStyle}>
              RSVP PORTAL
            </span>

            {titleEl}

            <p className="text-xs sm:text-sm leading-relaxed font-serif italic" style={bodyStyle}>
              {description}
            </p>

            {onAction && (
              <div className="pt-4">
                <PrimaryButton
                  onClick={onAction}
                  className="shadow-[0_12px_30px_var(--theme-btn-shadow,rgba(212,175,55,0.4))]"
                >
                  {buttonText}
                </PrimaryButton>
              </div>
            )}
          </div>
        </GlassCard>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}

export default CTASection;
