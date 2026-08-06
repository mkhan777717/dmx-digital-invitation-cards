import React from "react";
import { Calendar, Clock, MapPin, Navigation } from "lucide-react";
import { SectionContainer } from "../../../common/SectionContainer";
import { SectionHeading } from "../../../common/SectionHeading";
import { GlassCard } from "../../../common/GlassCard";
import { SecondaryButton } from "../../../common/SecondaryButton";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

/**
 * EventDetailsSection
 *
 * Date/time and location information cards.
 *
 * Theme: Icon bg/color, text colors, card border from CSS vars.
 *
 * Variants:
 *   "cards"    → two side-by-side frosted glass cards (default)
 *   "compact"  → single horizontal row with minimal styling
 *
 * @param {string} date
 * @param {string} time
 * @param {string} venue
 * @param {string} mapsUrl
 * @param {"cards"|"compact"} variant
 */
export function EventDetailsSection({
  date = "Date Unspecified",
  time = "Time Unspecified",
  venue = "Venue Address Unspecified",
  mapsUrl,
  variant = "cards",
}) {
  const iconBgStyle = {
    background: "var(--theme-icon-bg, rgba(212,175,55,0.1))",
    color: "var(--theme-icon-color, #D4AF37)",
  };

  const headingStyle = {
    color: "var(--theme-heading, #F8F6F2)",
  };

  const mutedStyle = {
    color: "var(--theme-muted, rgba(248,246,242,0.4))",
  };

  const bodyStyle = {
    color: "var(--theme-body, rgba(248,246,242,0.65))",
  };

  const dividerStyle = {
    borderTop: "1px solid var(--theme-card-border, rgba(255,255,255,0.05))",
  };

  if (variant === "compact") {
    return (
      <SectionContainer bgType="none">
        <AnimatedSectionWrapper className="max-w-2xl mx-auto">
          <SectionHeading kicker="WHEN & WHERE" title="Event Details" align="center" />

          <div className="space-y-4">
            {/* Date & Time row */}
            <div className="flex items-center gap-4 py-4" style={dividerStyle}>
              <div className="h-9 w-9 rounded-full flex items-center justify-center shrink-0" style={iconBgStyle}>
                <Calendar size={16} />
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-widest font-semibold block" style={mutedStyle}>
                  Date & Time
                </span>
                <span className="text-base font-display font-medium" style={headingStyle}>
                  {date}
                </span>
                <span className="text-sm ml-2" style={bodyStyle}>· {time}</span>
              </div>
            </div>

            {/* Venue row */}
            <div className="flex items-center gap-4 py-4" style={dividerStyle}>
              <div className="h-9 w-9 rounded-full flex items-center justify-center shrink-0" style={iconBgStyle}>
                <MapPin size={16} />
              </div>
              <div className="flex-1">
                <span className="text-[10px] uppercase tracking-widest font-semibold block" style={mutedStyle}>
                  Venue
                </span>
                <span className="text-base font-display font-medium" style={headingStyle}>{venue}</span>
              </div>
              {mapsUrl && (
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
                  <SecondaryButton className="!py-2 !px-4 text-[10px] flex items-center gap-1.5">
                    <Navigation size={12} />
                    Route
                  </SecondaryButton>
                </a>
              )}
            </div>
          </div>
        </AnimatedSectionWrapper>
      </SectionContainer>
    );
  }

  // Default: "cards" variant
  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-4xl mx-auto">
        <SectionHeading kicker="WHEN & WHERE" title="Event Details" align="center" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-3xl mx-auto">
          {/* Date & Time Card */}
          <GlassCard
            variant="theme"
            className="flex flex-col justify-between h-full p-8 relative overflow-hidden"
            style={{ border: "1px solid var(--theme-accent-border, rgba(212,175,55,0.15))" }}
          >
            <div className="space-y-6">
              <div className="h-10 w-10 rounded-full flex items-center justify-center" style={iconBgStyle}>
                <Calendar size={18} />
              </div>
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-widest font-semibold" style={mutedStyle}>
                  Date & Schedule
                </span>
                <h3 className="font-display text-2xl font-medium leading-snug" style={headingStyle}>
                  {date}
                </h3>
              </div>
            </div>

            <div className="pt-6 mt-8 flex items-center gap-3 text-sm" style={{ ...dividerStyle, ...bodyStyle }}>
              <Clock size={16} style={{ color: "var(--theme-icon-color, #D4AF37)" }} />
              <span>{time}</span>
            </div>
          </GlassCard>

          {/* Location Card */}
          <GlassCard
            variant="theme"
            className="flex flex-col justify-between h-full p-8 relative overflow-hidden"
            style={{ border: "1px solid var(--theme-accent-border, rgba(212,175,55,0.15))" }}
          >
            <div className="space-y-6">
              <div className="h-10 w-10 rounded-full flex items-center justify-center" style={iconBgStyle}>
                <MapPin size={18} />
              </div>
              <div className="space-y-3">
                <span className="text-[10px] uppercase tracking-widest font-semibold" style={mutedStyle}>
                  The Sanctuary Venue
                </span>
                <h3 className="font-display text-2xl font-medium leading-snug" style={headingStyle}>
                  {venue}
                </h3>
              </div>
            </div>

            {mapsUrl && (
              <div className="pt-6 mt-8" style={dividerStyle}>
                <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="inline-block">
                  <SecondaryButton className="!py-2 !px-5 text-[10px] flex items-center gap-1.5">
                    <Navigation size={12} />
                    View Route
                  </SecondaryButton>
                </a>
              </div>
            )}
          </GlassCard>
        </div>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
