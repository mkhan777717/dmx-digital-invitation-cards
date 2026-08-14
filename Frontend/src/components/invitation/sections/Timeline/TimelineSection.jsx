import React from "react";
import { motion } from "framer-motion";
import { SectionContainer } from "../../../common/SectionContainer";
import { SectionHeading } from "../../../common/SectionHeading";
import { GlassCard } from "../../../common/GlassCard";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

/**
 * TimelineSection
 *
 * Displays a scheduled list of events.
 *
 * Theme: Timeline border, dot colors, text colors from CSS vars.
 *
 * Variants:
 *   "vertical"     → single left-rail timeline with cards (default)
 *   "alternating"  → events alternate left/right of a center spine (desktop)
 *
 * @param {Array<{time, title, description}>} events
 * @param {"vertical"|"alternating"} variant
 */
export function TimelineSection({
  events = [
    { time: "05:00 PM", title: "Welcoming Reception", description: "Arrival of guests, welcome drinks, and background harp performance." },
    { time: "06:00 PM", title: "Sacred Ceremony", description: "Vows exchange and wedding ceremonial proceedings." },
    { time: "07:30 PM", title: "Cocktail Hours", description: "High-end appetizers, signature drinks, and portrait photo shoots." },
    { time: "09:00 PM", title: "Dinner & Toasts", description: "Sit-down fine dining experience accompanied by live orchestra music." },
  ],
  variant = "vertical",
}) {
  const dotStyle = {
    borderColor: "var(--theme-timeline-dot-border, #D4AF37)",
    background: "var(--theme-timeline-dot-bg, #0B0B12)",
  };

  const dotInnerStyle = {
    background: "var(--theme-timeline-dot-inner, #D4AF37)",
  };

  if (variant === "alternating") {
    return (
      <SectionContainer bgType="none">
        <AnimatedSectionWrapper className="max-w-4xl mx-auto">
          <SectionHeading kicker="SCHEDULE" title="Event Timeline" align="center" />

          <div className="relative">
            {/* Center spine */}
            <div
              className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2"
              style={{
                background: `linear-gradient(to bottom, transparent, var(--theme-timeline-border, rgba(212,175,55,0.2)), transparent)`,
              }}
            />

            <div className="space-y-10">
              {events.map((event, index) => {
                const isLeft = index % 2 === 0;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, delay: index * 0.12 }}
                    className="relative flex flex-col md:flex-row md:items-center"
                  >
                    {/* Left slot */}
                    <div className={`md:w-1/2 ${isLeft ? "md:pr-10 md:text-right" : "md:pl-10 md:order-3"}`}>
                      {isLeft && (
                        <GlassCard variant="theme" className="border p-5"
                          style={{ borderColor: "var(--theme-card-border, rgba(212,175,55,0.2))" }}>
                          <EventCardContent event={event} />
                        </GlassCard>
                      )}
                    </div>

                    {/* Center dot */}
                    <div className="hidden md:flex md:w-0 md:order-2 md:justify-center">
                      <div
                        className="h-5 w-5 rounded-full border flex items-center justify-center shrink-0"
                        style={dotStyle}
                      >
                        <div className="h-2 w-2 rounded-full" style={dotInnerStyle} />
                      </div>
                    </div>

                    {/* Right slot */}
                    <div className={`md:w-1/2 ${isLeft ? "hidden md:block md:pl-10 md:order-3" : "md:pr-10 md:text-right md:order-1"}`}>
                      {!isLeft && (
                        <GlassCard variant="theme" className="border p-5"
                          style={{ borderColor: "var(--theme-card-border, rgba(212,175,55,0.2))" }}>
                          <EventCardContent event={event} />
                        </GlassCard>
                      )}
                    </div>

                    {/* Mobile fallback (stacked) */}
                    <div className="md:hidden">
                      <GlassCard variant="theme" className="border p-5"
                        style={{ borderColor: "var(--theme-card-border, rgba(212,175,55,0.2))" }}>
                        <EventCardContent event={event} />
                      </GlassCard>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </AnimatedSectionWrapper>
      </SectionContainer>
    );
  }

  // Default: "vertical" variant
  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-3xl mx-auto">
        <SectionHeading kicker="SCHEDULE" title="Event Timeline" align="center" />

        <div
          className="relative pl-8 ml-4 md:ml-12 space-y-12"
          style={{
            borderLeft: `1px solid var(--theme-timeline-border, rgba(212,175,55,0.2))`,
          }}
        >
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              {/* Timeline dot */}
              <div
                className="absolute -left-[41px] top-1.5 h-6 w-6 rounded-full border flex items-center justify-center"
                style={dotStyle}
              >
                <div
                  className="h-2.5 w-2.5 rounded-full animate-glow-pulse"
                  style={dotInnerStyle}
                />
              </div>

              <GlassCard
                variant="theme"
                className="border p-6 transition duration-300"
                style={{
                  borderColor: "var(--theme-card-border, rgba(255,255,255,0.05))",
                }}
              >
                <EventCardContent event={event} />
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}

/**
 * Internal card body for a timeline event. Shared between variants.
 */
function EventCardContent({ event }) {
  return (
    <>
      <span
        className="text-[10px] uppercase tracking-[0.25em] font-semibold block mb-2"
        style={{ color: "var(--theme-kicker, #D4AF37)" }}
      >
        {event.time}
      </span>
      <h4
        className="font-display text-xl font-semibold mb-2"
        style={{ color: "var(--theme-heading, #F8F6F2)" }}
      >
        {event.title}
      </h4>
      {event.description && (
        <p
          className="text-xs leading-relaxed font-serif italic"
          style={{ color: "var(--theme-muted, rgba(248,246,242,0.6))" }}
        >
          {event.description}
        </p>
      )}
    </>
  );
}
