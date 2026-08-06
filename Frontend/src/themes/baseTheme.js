/**
 * baseTheme.js
 *
 * Default design tokens for the invitation component library.
 * All CSS variables injected by ThemeProvider fall back to these values.
 * Future themes extend or override this object.
 */
export const baseTheme = {
  id: "base",

  // ── Accent / Brand ───────────────────────────────────────────────────────
  accentColor: "#D4AF37",
  accentColorSoft: "#E9D08A",
  accentColorMuted: "rgba(212,175,55,0.15)",
  accentColorBorder: "rgba(212,175,55,0.2)",

  // ── Text ─────────────────────────────────────────────────────────────────
  headingColor: "#F8F6F2",
  bodyColor: "rgba(248,246,242,0.75)",
  mutedColor: "rgba(248,246,242,0.45)",
  kickerColor: "#D4AF37",

  // ── Typography ───────────────────────────────────────────────────────────
  fontDisplay: "'Playfair Display', 'Cormorant Garamond', ui-serif, Georgia, serif",
  fontSerif: "'Cormorant Garamond', 'Playfair Display', ui-serif, Georgia, serif",
  fontSans: "'Inter', 'Poppins', ui-sans-serif, system-ui, sans-serif",

  // ── Backgrounds ──────────────────────────────────────────────────────────
  cardBg: "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
  cardBorder: "rgba(212,175,55,0.2)",
  cardShadow: "0 20px 60px -20px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)",
  cardBorderRadius: "2rem",

  // ── Overlay / Glass ───────────────────────────────────────────────────────
  overlayBg: "rgba(11,11,18,0.5)",
  glassBlur: "18px",

  // ── Ornaments & Decorators ───────────────────────────────────────────────
  ornamentColor: "#D4AF37",
  ornamentOpacity: "0.6",
  dividerColor: "rgba(212,175,55,0.4)",
  dividerLineColor: "rgba(212,175,55,0.3)",
  cornerBorderWidth: "1px",
  cornerBorderStyle: "solid",

  // ── Hero ─────────────────────────────────────────────────────────────────
  heroCornerVisible: "1",
  heroOverlayColor: "rgba(11,11,18,0.80)",

  // ── Timeline ──────────────────────────────────────────────────────────────
  timelineBorderColor: "rgba(212,175,55,0.2)",
  timelineDotBg: "#D4AF37",
  timelineDotBorder: "#D4AF37",
  timelineDotInnerColor: "#D4AF37",

  // ── Quote ─────────────────────────────────────────────────────────────────
  quoteIconOpacity: "0.4",
  quoteFontSize: "clamp(1.25rem, 3vw, 1.875rem)",
  quoteFontStyle: "italic",

  // ── Countdown ────────────────────────────────────────────────────────────
  countdownValueGradient: "linear-gradient(135deg, #F5E8B8 0%, #D4AF37 50%, #B8912A 100%)",
  countdownLabelColor: "rgba(248,246,242,0.5)",

  // ── CTA ───────────────────────────────────────────────────────────────────
  ctaBg: "linear-gradient(135deg, rgba(45,10,84,0.60), rgba(11,11,18,0.95))",
  ctaGlowColor: "rgba(212,175,55,0.05)",

  // ── Footer ───────────────────────────────────────────────────────────────
  footerBorderColor: "rgba(255,255,255,0.05)",
  footerLineColor: "rgba(212,175,55,0.3)",
  footerTextColor: "rgba(248,246,242,0.35)",
  footerBg: "rgba(11,11,18,0.4)",

  // ── Buttons ──────────────────────────────────────────────────────────────
  btnBg: "linear-gradient(135deg, #F5E8B8, #D4AF37 45%, #B8912A)",
  btnText: "#0B0B12",
  btnShadow: "0 10px 30px -6px rgba(212,175,55,0.5)",
  btnGhostBorder: "rgba(212,175,55,0.5)",
  btnGhostText: "#F8F6F2",

  // ── Image Frames ──────────────────────────────────────────────────────────
  frameCornerColor: "#D4AF37",
  frameCornerOpacity: "0.6",
  frameOverlayGradient: "linear-gradient(to top, rgba(11,11,18,0.4), transparent)",
  framePlaceholderBg: "rgba(11,11,18,0.4)",
  framePlaceholderText: "rgba(212,175,55,0.3)",

  // ── Section icon accents ──────────────────────────────────────────────────
  iconBg: "rgba(212,175,55,0.1)",
  iconColor: "#D4AF37",
};

/**
 * Converts a theme object into a flat map of CSS custom property declarations.
 * Used by ThemeProvider to inject variables into the DOM.
 *
 * @param {object} theme
 * @returns {object} React style prop object with --theme-* CSS variables
 */
export function themeToVars(theme) {
  return {
    "--theme-accent":                  theme.accentColor,
    "--theme-accent-soft":             theme.accentColorSoft,
    "--theme-accent-muted":            theme.accentColorMuted,
    "--theme-accent-border":           theme.accentColorBorder,

    "--theme-heading":                 theme.headingColor,
    "--theme-body":                    theme.bodyColor,
    "--theme-muted":                   theme.mutedColor,
    "--theme-kicker":                  theme.kickerColor,

    "--theme-font-display":            theme.fontDisplay,
    "--theme-font-serif":              theme.fontSerif,
    "--theme-font-sans":               theme.fontSans,

    "--theme-card-bg":                 theme.cardBg,
    "--theme-card-border":             theme.cardBorder,
    "--theme-card-shadow":             theme.cardShadow,
    "--theme-card-radius":             theme.cardBorderRadius,

    "--theme-overlay-bg":              theme.overlayBg,
    "--theme-glass-blur":              theme.glassBlur,

    "--theme-ornament":                theme.ornamentColor,
    "--theme-ornament-opacity":        theme.ornamentOpacity,
    "--theme-divider":                 theme.dividerColor,
    "--theme-divider-line":            theme.dividerLineColor,
    "--theme-corner-border-width":     theme.cornerBorderWidth,
    "--theme-corner-border-style":     theme.cornerBorderStyle,

    "--theme-hero-corner-visible":     theme.heroCornerVisible,
    "--theme-hero-overlay":            theme.heroOverlayColor,

    "--theme-timeline-border":         theme.timelineBorderColor,
    "--theme-timeline-dot-bg":         theme.timelineDotBg,
    "--theme-timeline-dot-border":     theme.timelineDotBorder,
    "--theme-timeline-dot-inner":      theme.timelineDotInnerColor,

    "--theme-quote-icon-opacity":      theme.quoteIconOpacity,
    "--theme-quote-font-size":         theme.quoteFontSize,
    "--theme-quote-font-style":        theme.quoteFontStyle,

    "--theme-countdown-gradient":      theme.countdownValueGradient,
    "--theme-countdown-label":         theme.countdownLabelColor,

    "--theme-cta-bg":                  theme.ctaBg,
    "--theme-cta-glow":                theme.ctaGlowColor,

    "--theme-footer-border":           theme.footerBorderColor,
    "--theme-footer-line":             theme.footerLineColor,
    "--theme-footer-text":             theme.footerTextColor,
    "--theme-footer-bg":               theme.footerBg,

    "--theme-btn-bg":                  theme.btnBg,
    "--theme-btn-text":                theme.btnText,
    "--theme-btn-shadow":              theme.btnShadow,
    "--theme-btn-ghost-border":        theme.btnGhostBorder,
    "--theme-btn-ghost-text":          theme.btnGhostText,

    "--theme-frame-corner":            theme.frameCornerColor,
    "--theme-frame-corner-opacity":    theme.frameCornerOpacity,
    "--theme-frame-overlay":           theme.frameOverlayGradient,
    "--theme-frame-placeholder-bg":    theme.framePlaceholderBg,
    "--theme-frame-placeholder-text":  theme.framePlaceholderText,

    "--theme-icon-bg":                 theme.iconBg,
    "--theme-icon-color":              theme.iconColor,
  };
}
