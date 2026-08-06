import React from "react";
import { SectionContainer } from "../../../common/SectionContainer";
import { SectionHeading } from "../../../common/SectionHeading";
import { GlassCard } from "../../../common/GlassCard";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

/**
 * DressCodeSection
 *
 * Attire guidelines with color palette swatches.
 *
 * Theme: Text muted/body colors from CSS vars. Swatch colors are DATA (not styling).
 *
 * Variants:
 *   "swatches"  → guidelines text + color swatch grid card (default)
 *   "text"      → guidelines text only, no swatch card
 *
 * @param {string} title
 * @param {string} guidelines
 * @param {Array<{hex, label}>} colors
 * @param {"swatches"|"text"} variant
 */
export function DressCodeSection({
  title = "Dress Code",
  guidelines = "We invite our guests to join us in style. Please adhere to the formal attire guidelines below.",
  colors = [
    { hex: "#2D0A54", label: "Royal Plum" },
    { hex: "#D4AF37", label: "Champagne Gold" },
    { hex: "#0b0b12", label: "Midnight Noir" },
    { hex: "#F8F6F2", label: "Ivory Silk" },
  ],
  variant = "swatches",
}) {
  const bodyStyle = { color: "var(--theme-body, rgba(248,246,242,0.75))" };
  const headingStyle = { color: "var(--theme-heading, #F8F6F2)" };
  const mutedStyle = { color: "var(--theme-muted, rgba(248,246,242,0.4))" };

  const textBlock = (
    <div className="space-y-4">
      <h4 className="font-display text-2xl font-semibold leading-snug" style={headingStyle}>
        Bespoke Dress Code
      </h4>
      <p className="text-sm leading-relaxed font-serif italic" style={bodyStyle}>
        {guidelines}
      </p>
    </div>
  );

  if (variant === "text") {
    return (
      <SectionContainer bgType="none">
        <AnimatedSectionWrapper className="max-w-2xl mx-auto text-center">
          <SectionHeading kicker="ATTIRE REQUIREMENT" title={title} align="center" />
          {textBlock}
        </AnimatedSectionWrapper>
      </SectionContainer>
    );
  }

  // Default: "swatches" variant
  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-4xl mx-auto">
        <SectionHeading kicker="ATTIRE REQUIREMENT" title={title} align="center" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center max-w-3xl mx-auto">
          {/* Guidelines text */}
          <div className="md:col-span-7">{textBlock}</div>

          {/* Color swatches card */}
          <div className="md:col-span-5">
            <GlassCard
              variant="theme"
              className="p-6"
              style={{ border: "1px solid var(--theme-card-border, rgba(255,255,255,0.05))" }}
            >
              <span
                className="text-[10px] uppercase tracking-widest font-semibold block mb-4"
                style={mutedStyle}
              >
                COLOR PALETTE
              </span>
              <div className="grid grid-cols-2 gap-4">
                {colors.map((color, index) => (
                  <div key={index} className="flex flex-col items-center gap-2 text-center">
                    {/* Swatch circle — color is DATA so we use inline style directly */}
                    <div
                      className="h-10 w-10 rounded-full border border-white/20 shadow-md relative group"
                      style={{ backgroundColor: color.hex }}
                    >
                      <div className="absolute inset-0 rounded-full bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="space-y-0.5">
                      <span className="text-[10px] font-semibold block" style={bodyStyle}>
                        {color.label}
                      </span>
                      <span className="text-[8px] uppercase tracking-widest block" style={mutedStyle}>
                        {color.hex}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}

export default DressCodeSection;
