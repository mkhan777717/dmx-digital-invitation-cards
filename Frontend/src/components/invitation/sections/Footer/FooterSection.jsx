import React from "react";

/**
 * FooterSection
 *
 * Sign-off footer at the bottom of an invitation.
 *
 * Theme: Border, line, text, and bg colors from CSS vars.
 *
 * Variants:
 *   "full"     → border-top, decorative line, centered text (default)
 *   "minimal"  → just the centered credit text, no borders or decorative lines
 *
 * @param {string} text
 * @param {"full"|"minimal"} variant
 */
export function FooterSection({
  text = "Powered by Premier Invites Studio",
  variant = "full",
}) {
  if (variant === "minimal") {
    return (
      <footer className="relative z-10 w-full py-6 px-4 text-center">
        <p
          className="text-[9px] sm:text-[10px] uppercase tracking-[0.35em] select-none leading-relaxed"
          style={{ color: "var(--theme-footer-text, rgba(248,246,242,0.35))" }}
        >
          {text}
        </p>
      </footer>
    );
  }

  // Default: "full" variant
  return (
    <footer
      className="relative z-10 w-full py-12 px-4 text-center"
      style={{
        borderTop: "1px solid var(--theme-footer-border, rgba(255,255,255,0.05))",
        background: "var(--theme-footer-bg, rgba(11,11,18,0.4))",
      }}
    >
      <div className="max-w-7xl mx-auto space-y-4">
        <div
          className="h-[1.5px] w-8 mx-auto"
          style={{ background: "var(--theme-footer-line, rgba(212,175,55,0.3))" }}
        />
        <p
          className="text-[9px] sm:text-[10px] uppercase tracking-[0.35em] select-none leading-relaxed"
          style={{ color: "var(--theme-footer-text, rgba(248,246,242,0.35))" }}
        >
          {text}
        </p>
      </div>
    </footer>
  );
}

export default FooterSection;
