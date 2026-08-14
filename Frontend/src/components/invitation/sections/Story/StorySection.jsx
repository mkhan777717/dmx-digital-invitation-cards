import React from "react";
import { SectionContainer } from "../../../common/SectionContainer";
import { SectionHeading } from "../../../common/SectionHeading";
import { ImageFrame } from "../../../common/ImageFrame";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

/**
 * StorySection
 *
 * Narrative text with a portrait image.
 *
 * Theme: Body text color, image border from CSS vars.
 *
 * Variants:
 *   "image-right"  → text left, image right (default)
 *   "image-left"   → image left, text right
 *   "text-only"    → no image, wider centered text column
 *
 * @param {string} title
 * @param {string[]} paragraphs
 * @param {string[]} images
 * @param {"image-right"|"image-left"|"text-only"} variant
 */
export function StorySection({
  title = "Our Story",
  paragraphs = [
    "It began with a chance encounter under the city lights, where a brief conversation bloomed into hours of shared laughter and stories. We realized almost instantly that we had found something remarkably unique.",
    "Through seasons of travel, milestones, and quiet moments in between, we grew together in love and understanding. Today, we stand on the threshold of our greatest adventure yet, eager to pledge our lifetimes to one another.",
  ],
  images = [],
  variant = "image-right",
}) {
  const paragraphStyle = {
    color: "var(--theme-body, rgba(248,246,242,0.75))",
  };

  const imageEl = (
    <div className="flex justify-center">
      <ImageFrame
        src={images && images.length > 0 ? images[0] : null}
        alt="Celebrants Story Portrait"
        aspectRatio="portrait"
        frameType="arched"
        className="w-full max-w-sm shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
        style={{
          border: "1px solid var(--theme-card-border, rgba(212,175,55,0.15))",
        }}
      />
    </div>
  );

  const textEl = (
    <div className="space-y-6">
      {paragraphs.map((para, i) => (
        <p
          key={i}
          className="text-sm leading-relaxed font-serif italic text-justify pr-0 md:pr-6"
          style={paragraphStyle}
        >
          {para}
        </p>
      ))}
    </div>
  );

  if (variant === "text-only") {
    return (
      <SectionContainer bgType="none">
        <AnimatedSectionWrapper className="max-w-3xl mx-auto">
          <SectionHeading kicker="THE JOURNEY" title={title} align="center" />
          <div className="space-y-6 text-center">
            {paragraphs.map((para, i) => (
              <p
                key={i}
                className="text-sm leading-relaxed font-serif italic"
                style={paragraphStyle}
              >
                {para}
              </p>
            ))}
          </div>
        </AnimatedSectionWrapper>
      </SectionContainer>
    );
  }

  return (
    <SectionContainer bgType="none">
      <AnimatedSectionWrapper className="max-w-5xl mx-auto">
        <SectionHeading kicker="THE JOURNEY" title={title} align="center" />

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
          {variant === "image-left" ? (
            <>
              <div className="md:col-span-5">{imageEl}</div>
              <div className="md:col-span-7">{textEl}</div>
            </>
          ) : (
            // Default: "image-right"
            <>
              <div className="md:col-span-7">{textEl}</div>
              <div className="md:col-span-5">{imageEl}</div>
            </>
          )}
        </div>
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
