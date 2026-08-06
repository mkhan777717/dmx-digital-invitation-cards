import React from "react";
import { Quote } from "lucide-react";
import { SectionContainer } from "../../../common/SectionContainer";
import { AnimatedSectionWrapper } from "../../../common/AnimatedSectionWrapper";

/**
 * QuoteSection
 *
 * Displays an inspirational or blessing quote.
 *
 * Theme: Icon color, quote font size/style, divider color from CSS vars.
 *
 * Variants:
 *   "centered"  → standard centered layout with quote icon above (default)
 *   "banner"    → full-width horizontal band, text left-aligned with large quotation mark
 *
 * @param {string} quote
 * @param {string} author
 * @param {"centered"|"banner"} variant
 */
export function QuoteSection({
  quote = "Together they write their story, starting with this evening under the sun.",
  author,
  variant = "centered",
}) {
  if (variant === "banner") {
    return (
      <SectionContainer bgType="none" className="py-16 md:py-20">
        <AnimatedSectionWrapper className="max-w-4xl mx-auto">
          <div className="flex items-start gap-6 md:gap-10">
            {/* Large decorative quotation mark */}
            <span
              className="font-serif text-7xl md:text-9xl leading-none select-none shrink-0 -mt-4"
              style={{
                color: "var(--theme-accent, #D4AF37)",
                opacity: "var(--theme-quote-icon-opacity, 0.4)",
              }}
            >
              &ldquo;
            </span>
            <div className="space-y-4 pt-4">
              <p
                className="font-serif leading-relaxed font-light"
                style={{
                  fontSize: "var(--theme-quote-font-size, clamp(1.1rem, 2.5vw, 1.6rem))",
                  fontStyle: "var(--theme-quote-font-style, italic)",
                  color: "var(--theme-body, rgba(248,246,242,0.9))",
                }}
              >
                {quote}
              </p>
              {author && (
                <div className="space-y-2">
                  <div
                    className="h-[1px] w-12"
                    style={{
                      background: "var(--theme-divider-line, rgba(212,175,55,0.3))",
                    }}
                  />
                  <span
                    className="text-[10px] uppercase tracking-[0.25em] font-semibold block"
                    style={{ color: "var(--theme-kicker, #D4AF37)" }}
                  >
                    {author}
                  </span>
                </div>
              )}
            </div>
          </div>
        </AnimatedSectionWrapper>
      </SectionContainer>
    );
  }

  // Default: "centered" variant
  return (
    <SectionContainer bgType="none" className="py-20 md:py-28">
      <AnimatedSectionWrapper className="max-w-xl mx-auto text-center space-y-6">
        <div
          className="flex justify-center"
          style={{
            color: "var(--theme-accent, #D4AF37)",
            opacity: "var(--theme-quote-icon-opacity, 0.4)",
          }}
        >
          <Quote size={28} />
        </div>

        <h3
          className="font-serif leading-relaxed font-light px-4"
          style={{
            fontSize: "var(--theme-quote-font-size, clamp(1.25rem, 3vw, 1.875rem))",
            fontStyle: "var(--theme-quote-font-style, italic)",
            color: "var(--theme-body, rgba(248,246,242,0.90))",
          }}
        >
          &ldquo;{quote}&rdquo;
        </h3>

        {author && (
          <div className="space-y-2">
            <div
              className="h-[1px] w-12 mx-auto"
              style={{
                background: "var(--theme-divider-line, rgba(212,175,55,0.3))",
              }}
            />
            <span
              className="text-[10px] uppercase tracking-[0.25em] font-semibold block"
              style={{ color: "var(--theme-kicker, #D4AF37)" }}
            >
              {author}
            </span>
          </div>
        )}
      </AnimatedSectionWrapper>
    </SectionContainer>
  );
}
