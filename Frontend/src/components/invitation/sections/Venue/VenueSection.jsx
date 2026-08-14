import React from "react";
import { SectionContainer } from "../../../common/SectionContainer";
import { SectionHeading } from "../../../common/SectionHeading";
import { ImageFrame } from "../../../common/ImageFrame";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

/**
 * VenueSection
 *
 * Venue description with a featured photo.
 *
 * Theme: Text colors, divider, location label from CSS vars.
 *
 * Variants:
 *   "image-left"   → image on left, text on right (default)
 *   "image-right"  → image on right, text on left
 *   "card"         → full-width stacked card with image on top and text below
 *
 * @param {string} title
 * @param {string} description
 * @param {string} address
 * @param {string[]} images
 * @param {"image-left"|"image-right"|"card"} variant
 */
export function VenueSection({
  title = "The Grand Villa Royal",
  description = "A magnificent estate situated on the picturesque waterfront, offering timeless stone structures, manicured gardens, and unparalleled views of the landscape. An ideal sanctuary to celebrate our special union.",
  address = "Lake Como, Italy",
  images = [],
  variant = "image-left",
}) {
  const bodyStyle = {
    color: "var(--theme-body, rgba(248,246,242,0.75))",
  };

  const locationBlock = (
    <div
      className="pt-4"
      style={{
        borderTop: "1px solid var(--theme-card-border, rgba(255,255,255,0.05))",
      }}
    >
      <span
        className="text-[10px] uppercase tracking-widest font-semibold block mb-1"
        style={{ color: "var(--theme-kicker, #D4AF37)" }}
      >
        LOCATION
      </span>
      <p className="text-xs leading-normal font-sans" style={bodyStyle}>
        {address}
      </p>
    </div>
  );

  const imageEl = (
    <div className="flex justify-center">
      <ImageFrame
        src={images && images.length > 0 ? images[0] : null}
        alt={title}
        aspectRatio="video"
        frameType="gold-corners"
        className="w-full shadow-2xl"
        style={{
          border: "1px solid var(--theme-card-border, rgba(212,175,55,0.15))",
        }}
      />
    </div>
  );

  const textEl = (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed font-serif italic text-justify" style={bodyStyle}>
        {description}
      </p>
      {locationBlock}
    </div>
  );

  if (variant === "card") {
    return (
      <SectionContainer bgType="none">
        <AnimatedSectionWrapper className="max-w-3xl mx-auto">
          <SectionHeading kicker="THE SANCTUARY" title={title} align="center" />
          <div className="space-y-8">
            {imageEl}
            <div className="text-center space-y-4">
              {textEl}
            </div>
          </div>
        </AnimatedSectionWrapper>
      </SectionContainer>
    );
  }

  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-5xl mx-auto">
        <SectionHeading kicker="THE SANCTUARY" title={title} align="center" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {variant === "image-right" ? (
            <>
              <div className="space-y-6 order-1">{textEl}</div>
              <div className="flex justify-center order-2">{imageEl}</div>
            </>
          ) : (
            // Default: "image-left"
            <>
              <div className="flex justify-center order-2 md:order-1">{imageEl}</div>
              <div className="space-y-6 order-1 md:order-2">{textEl}</div>
            </>
          )}
        </div>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
