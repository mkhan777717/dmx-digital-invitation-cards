import React, { useState, useEffect } from "react";
import { SectionContainer } from "../../../common/SectionContainer";
import { SectionHeading } from "../../../common/SectionHeading";
import { GlassCard } from "../../../common/GlassCard";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

/**
 * CountdownSection
 *
 * Live countdown timer to the event date.
 *
 * Theme: Value gradient, label color, card border from CSS vars.
 *
 * Variants:
 *   "tiles"    → four frosted-glass tiles in a row (default)
 *   "minimal"  → plain large numbers with no card background, just text
 *
 * @param {string} targetDate
 * @param {string} title
 * @param {"tiles"|"minimal"} variant
 */
export function CountdownSection({
  targetDate,
  title = "THE MOMENT APPROACHES",
  variant = "tiles",
}) {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    if (!targetDate) return;
    const parsedTarget = new Date(targetDate);

    function updateCountdown() {
      const difference = parsedTarget - new Date();
      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    }

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const timeUnits = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Mins" },
    { value: timeLeft.seconds, label: "Secs" },
  ];

  if (variant === "minimal") {
    return (
      <SectionContainer bgType="none">
        <AnimatedSectionWrapper className="max-w-2xl mx-auto">
          <SectionHeading kicker="COUNTDOWN" title={title} align="center" />
          <div className="flex justify-center gap-8 md:gap-14">
            {timeUnits.map((unit, index) => (
              <div key={index} className="text-center">
                <span
                  className="font-display block text-5xl sm:text-6xl font-semibold"
                  style={{
                    background: "var(--theme-countdown-gradient, linear-gradient(135deg, #F5E8B8 0%, #D4AF37 50%, #B8912A 100%))",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                >
                  {unit.value.toString().padStart(2, "0")}
                </span>
                <span
                  className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-semibold mt-1 block"
                  style={{ color: "var(--theme-countdown-label, rgba(248,246,242,0.5))" }}
                >
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        </AnimatedSectionWrapper>
      </SectionContainer>
    );
  }

  // Default: "tiles" variant
  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-2xl mx-auto">
        <SectionHeading kicker="COUNTDOWN" title={title} align="center" />

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-lg mx-auto">
          {timeUnits.map((unit, index) => (
            <GlassCard
              key={index}
              variant="theme"
              className="text-center p-6"
              style={{
                border: "1px solid var(--theme-accent-border, rgba(212,175,55,0.2))",
              }}
            >
              <span
                className="font-display text-3xl sm:text-4xl md:text-5xl block font-semibold mb-1"
                style={{
                  background: "var(--theme-countdown-gradient, linear-gradient(135deg, #F5E8B8 0%, #D4AF37 50%, #B8912A 100%))",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  color: "transparent",
                }}
              >
                {unit.value.toString().padStart(2, "0")}
              </span>
              <span
                className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-semibold"
                style={{ color: "var(--theme-countdown-label, rgba(248,246,242,0.5))" }}
              >
                {unit.label}
              </span>
            </GlassCard>
          ))}
        </div>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
