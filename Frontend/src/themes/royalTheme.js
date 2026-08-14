/**
 * royalTheme.js
 *
 * Visual identity tokens for the "Royal Wedding" template.
 * Deep velvet purples, champagne gold, ivory silk — an opulent, formal look.
 * Extends/overrides baseTheme values.
 */
import { baseTheme } from "./baseTheme";

export const royalTheme = {
  ...baseTheme,
  id: "royal",

  // ── Accent / Brand ───────────────────────────────────────────────────────
  accentColor: "#D4AF37",
  accentColorSoft: "#E9D08A",
  accentColorMuted: "rgba(212,175,55,0.15)",
  accentColorBorder: "rgba(212,175,55,0.22)",

  // ── Text ─────────────────────────────────────────────────────────────────
  headingColor: "#F8F6F2",
  bodyColor: "rgba(248,246,242,0.75)",
  mutedColor: "rgba(248,246,242,0.45)",
  kickerColor: "#D4AF37",

  // ── Backgrounds ──────────────────────────────────────────────────────────
  cardBg: "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
  cardBorder: "rgba(212,175,55,0.22)",
  cardShadow: "0 20px 60px -20px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)",

  // ── Ornaments ─────────────────────────────────────────────────────────────
  ornamentColor: "#D4AF37",
  ornamentOpacity: "0.65",
  dividerColor: "rgba(212,175,55,0.5)",
  dividerLineColor: "rgba(212,175,55,0.35)",
  cornerBorderWidth: "2px",
  cornerBorderStyle: "solid",

  // ── Hero ─────────────────────────────────────────────────────────────────
  heroCornerVisible: "1",
  heroOverlayColor: "rgba(11,11,18,0.82)",

  // ── Timeline ──────────────────────────────────────────────────────────────
  timelineBorderColor: "rgba(212,175,55,0.25)",
  timelineDotBg: "#0B0B12",
  timelineDotBorder: "#D4AF37",
  timelineDotInnerColor: "#D4AF37",

  // ── Quote ─────────────────────────────────────────────────────────────────
  quoteIconOpacity: "0.45",
  quoteFontSize: "clamp(1.3rem, 3vw, 2rem)",
  quoteFontStyle: "italic",

  // ── Countdown ────────────────────────────────────────────────────────────
  countdownValueGradient: "linear-gradient(135deg, #F5E8B8 0%, #D4AF37 50%, #B8912A 100%)",
  countdownLabelColor: "rgba(248,246,242,0.5)",

  // ── CTA ───────────────────────────────────────────────────────────────────
  ctaBg: "linear-gradient(135deg, rgba(45,10,84,0.65), rgba(11,11,18,0.95))",
  ctaGlowColor: "rgba(212,175,55,0.06)",

  // ── Footer ───────────────────────────────────────────────────────────────
  footerBorderColor: "rgba(212,175,55,0.2)",
  footerLineColor: "rgba(212,175,55,0.35)",
  footerTextColor: "rgba(248,246,242,0.35)",
  footerBg: "transparent",

  // ── Image Frames ──────────────────────────────────────────────────────────
  frameCornerColor: "#D4AF37",
  frameCornerOpacity: "0.65",
};
