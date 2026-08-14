import { o as __toESM } from "../_runtime.mjs";
import { n as AnimatePresence, t as motion } from "../_libs/framer-motion.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { A as Clock, F as Calendar, T as Crown, h as Navigation, i as Volume2, n as X, r as VolumeX, s as Sparkles, t as ZoomIn, u as Quote, v as MapPin } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/templateRegistry-DIXQHOW7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/**
* baseTheme.js
*
* Default design tokens for the invitation component library.
* All CSS variables injected by ThemeProvider fall back to these values.
* Future themes extend or override this object.
*/
var baseTheme = {
	id: "base",
	accentColor: "#D4AF37",
	accentColorSoft: "#E9D08A",
	accentColorMuted: "rgba(212,175,55,0.15)",
	accentColorBorder: "rgba(212,175,55,0.2)",
	headingColor: "#F8F6F2",
	bodyColor: "rgba(248,246,242,0.75)",
	mutedColor: "rgba(248,246,242,0.45)",
	kickerColor: "#D4AF37",
	fontDisplay: "'Playfair Display', 'Cormorant Garamond', ui-serif, Georgia, serif",
	fontSerif: "'Cormorant Garamond', 'Playfair Display', ui-serif, Georgia, serif",
	fontSans: "'Inter', 'Poppins', ui-sans-serif, system-ui, sans-serif",
	cardBg: "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
	cardBorder: "rgba(212,175,55,0.2)",
	cardShadow: "0 20px 60px -20px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.06)",
	cardBorderRadius: "2rem",
	overlayBg: "rgba(11,11,18,0.5)",
	glassBlur: "18px",
	ornamentColor: "#D4AF37",
	ornamentOpacity: "0.6",
	dividerColor: "rgba(212,175,55,0.4)",
	dividerLineColor: "rgba(212,175,55,0.3)",
	cornerBorderWidth: "1px",
	cornerBorderStyle: "solid",
	heroCornerVisible: "1",
	heroOverlayColor: "rgba(11,11,18,0.80)",
	timelineBorderColor: "rgba(212,175,55,0.2)",
	timelineDotBg: "#D4AF37",
	timelineDotBorder: "#D4AF37",
	timelineDotInnerColor: "#D4AF37",
	quoteIconOpacity: "0.4",
	quoteFontSize: "clamp(1.25rem, 3vw, 1.875rem)",
	quoteFontStyle: "italic",
	countdownValueGradient: "linear-gradient(135deg, #F5E8B8 0%, #D4AF37 50%, #B8912A 100%)",
	countdownLabelColor: "rgba(248,246,242,0.5)",
	ctaBg: "linear-gradient(135deg, rgba(45,10,84,0.60), rgba(11,11,18,0.95))",
	ctaGlowColor: "rgba(212,175,55,0.05)",
	footerBorderColor: "rgba(255,255,255,0.05)",
	footerLineColor: "rgba(212,175,55,0.3)",
	footerTextColor: "rgba(248,246,242,0.35)",
	footerBg: "rgba(11,11,18,0.4)",
	btnBg: "linear-gradient(135deg, #F5E8B8, #D4AF37 45%, #B8912A)",
	btnText: "#0B0B12",
	btnShadow: "0 10px 30px -6px rgba(212,175,55,0.5)",
	btnGhostBorder: "rgba(212,175,55,0.5)",
	btnGhostText: "#F8F6F2",
	frameCornerColor: "#D4AF37",
	frameCornerOpacity: "0.6",
	frameOverlayGradient: "linear-gradient(to top, rgba(11,11,18,0.4), transparent)",
	framePlaceholderBg: "rgba(11,11,18,0.4)",
	framePlaceholderText: "rgba(212,175,55,0.3)",
	iconBg: "rgba(212,175,55,0.1)",
	iconColor: "#D4AF37"
};
/**
* Converts a theme object into a flat map of CSS custom property declarations.
* Used by ThemeProvider to inject variables into the DOM.
*
* @param {object} theme
* @returns {object} React style prop object with --theme-* CSS variables
*/
function themeToVars(theme) {
	return {
		"--theme-accent": theme.accentColor,
		"--theme-accent-soft": theme.accentColorSoft,
		"--theme-accent-muted": theme.accentColorMuted,
		"--theme-accent-border": theme.accentColorBorder,
		"--theme-heading": theme.headingColor,
		"--theme-body": theme.bodyColor,
		"--theme-muted": theme.mutedColor,
		"--theme-kicker": theme.kickerColor,
		"--theme-font-display": theme.fontDisplay,
		"--theme-font-serif": theme.fontSerif,
		"--theme-font-sans": theme.fontSans,
		"--theme-card-bg": theme.cardBg,
		"--theme-card-border": theme.cardBorder,
		"--theme-card-shadow": theme.cardShadow,
		"--theme-card-radius": theme.cardBorderRadius,
		"--theme-overlay-bg": theme.overlayBg,
		"--theme-glass-blur": theme.glassBlur,
		"--theme-ornament": theme.ornamentColor,
		"--theme-ornament-opacity": theme.ornamentOpacity,
		"--theme-divider": theme.dividerColor,
		"--theme-divider-line": theme.dividerLineColor,
		"--theme-corner-border-width": theme.cornerBorderWidth,
		"--theme-corner-border-style": theme.cornerBorderStyle,
		"--theme-hero-corner-visible": theme.heroCornerVisible,
		"--theme-hero-overlay": theme.heroOverlayColor,
		"--theme-timeline-border": theme.timelineBorderColor,
		"--theme-timeline-dot-bg": theme.timelineDotBg,
		"--theme-timeline-dot-border": theme.timelineDotBorder,
		"--theme-timeline-dot-inner": theme.timelineDotInnerColor,
		"--theme-quote-icon-opacity": theme.quoteIconOpacity,
		"--theme-quote-font-size": theme.quoteFontSize,
		"--theme-quote-font-style": theme.quoteFontStyle,
		"--theme-countdown-gradient": theme.countdownValueGradient,
		"--theme-countdown-label": theme.countdownLabelColor,
		"--theme-cta-bg": theme.ctaBg,
		"--theme-cta-glow": theme.ctaGlowColor,
		"--theme-footer-border": theme.footerBorderColor,
		"--theme-footer-line": theme.footerLineColor,
		"--theme-footer-text": theme.footerTextColor,
		"--theme-footer-bg": theme.footerBg,
		"--theme-btn-bg": theme.btnBg,
		"--theme-btn-text": theme.btnText,
		"--theme-btn-shadow": theme.btnShadow,
		"--theme-btn-ghost-border": theme.btnGhostBorder,
		"--theme-btn-ghost-text": theme.btnGhostText,
		"--theme-frame-corner": theme.frameCornerColor,
		"--theme-frame-corner-opacity": theme.frameCornerOpacity,
		"--theme-frame-overlay": theme.frameOverlayGradient,
		"--theme-frame-placeholder-bg": theme.framePlaceholderBg,
		"--theme-frame-placeholder-text": theme.framePlaceholderText,
		"--theme-icon-bg": theme.iconBg,
		"--theme-icon-color": theme.iconColor
	};
}
/**
* ThemeProvider.jsx
*
* Provides theme tokens to all invitation section components via:
*   1. React Context (useTheme hook — for logic-level branching in components)
*   2. CSS Custom Properties (--theme-* vars on a wrapper div — for styling)
*
* Usage:
*   import { ThemeProvider } from "@/themes/ThemeProvider";
*   import { royalTheme } from "@/themes/royalTheme";
*
*   <ThemeProvider theme={royalTheme}>
*     <HeroSection variant="royal" ... />
*     <TimelineSection variant="vertical" ... />
*   </ThemeProvider>
*/
var ThemeContext = (0, import_react.createContext)(baseTheme);
/**
* useTheme()
* Returns the active theme object for logic-level decisions in components.
* Falls back to baseTheme when used outside a ThemeProvider.
*/
function useTheme() {
	return (0, import_react.useContext)(ThemeContext);
}
/**
* ThemeProvider
*
* @param {object} theme    - Theme object (royalTheme, minimalTheme, etc.)
* @param {string} className - Optional extra class on the wrapper div
* @param {React.ReactNode} children
*/
function ThemeProvider({ theme = baseTheme, className = "", children }) {
	const resolved = {
		...baseTheme,
		...theme
	};
	const cssVars = themeToVars(resolved);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeContext.Provider, {
		value: resolved,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"data-theme": resolved.id || "base",
			style: cssVars,
			className,
			children
		})
	});
}
/**
* royalTheme.js
*
* Visual identity tokens for the "Royal Wedding" template.
* Deep velvet purples, champagne gold, ivory silk — an opulent, formal look.
* Extends/overrides baseTheme values.
*/
var royalTheme = {
	...baseTheme,
	id: "royal",
	accentColor: "#D4AF37",
	accentColorSoft: "#E9D08A",
	accentColorMuted: "rgba(212,175,55,0.15)",
	accentColorBorder: "rgba(212,175,55,0.22)",
	headingColor: "#F8F6F2",
	bodyColor: "rgba(248,246,242,0.75)",
	mutedColor: "rgba(248,246,242,0.45)",
	kickerColor: "#D4AF37",
	cardBg: "linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02))",
	cardBorder: "rgba(212,175,55,0.22)",
	cardShadow: "0 20px 60px -20px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)",
	ornamentColor: "#D4AF37",
	ornamentOpacity: "0.65",
	dividerColor: "rgba(212,175,55,0.5)",
	dividerLineColor: "rgba(212,175,55,0.35)",
	cornerBorderWidth: "2px",
	cornerBorderStyle: "solid",
	heroCornerVisible: "1",
	heroOverlayColor: "rgba(11,11,18,0.82)",
	timelineBorderColor: "rgba(212,175,55,0.25)",
	timelineDotBg: "#0B0B12",
	timelineDotBorder: "#D4AF37",
	timelineDotInnerColor: "#D4AF37",
	quoteIconOpacity: "0.45",
	quoteFontSize: "clamp(1.3rem, 3vw, 2rem)",
	quoteFontStyle: "italic",
	countdownValueGradient: "linear-gradient(135deg, #F5E8B8 0%, #D4AF37 50%, #B8912A 100%)",
	countdownLabelColor: "rgba(248,246,242,0.5)",
	ctaBg: "linear-gradient(135deg, rgba(45,10,84,0.65), rgba(11,11,18,0.95))",
	ctaGlowColor: "rgba(212,175,55,0.06)",
	footerBorderColor: "rgba(212,175,55,0.2)",
	footerLineColor: "rgba(212,175,55,0.35)",
	footerTextColor: "rgba(248,246,242,0.35)",
	footerBg: "transparent",
	frameCornerColor: "#D4AF37",
	frameCornerOpacity: "0.65"
};
function InvitationCover({ theme = "royal", title = "YOU ARE CORDIALLY INVITED", names = "Elena Sophia & Julien Vance", subtitle = "To celebrate our holy union & wedding ceremony", onOpen, isOpening = false }) {
	const [isOpenStarted, setIsOpenStarted] = (0, import_react.useState)(false);
	const getMonogram = (str) => {
		if (!str) return "✦";
		const clean = str.replace(/ROYAL WEDDING|WEDDING|INVITATION/gi, "").trim();
		const parts = clean.split(/&|\+|\bAND\b/i).map((s) => s.trim());
		if (parts.length >= 2 && parts[0] && parts[1]) return `${parts[0].charAt(0).toUpperCase()} & ${parts[1].charAt(0).toUpperCase()}`;
		const words = clean.split(/\s+/).filter(Boolean);
		if (words.length >= 2) return `${words[0].charAt(0).toUpperCase()}&${words[words.length - 1].charAt(0).toUpperCase()}`;
		return clean.charAt(0).toUpperCase() || "✧";
	};
	const monogram = getMonogram(names);
	const isUnsealing = isOpenStarted || isOpening;
	const handleTriggerOpen = () => {
		if (isUnsealing) return;
		setIsOpenStarted(true);
		setTimeout(() => {
			onOpen?.();
		}, 450);
	};
	const themePresets = {
		royal: {
			bg: "from-[#140526] via-[#090312] to-[#1B0630]",
			envelopeOuter: "from-[#1F0A38] via-[#16062A] to-[#0E031B]",
			flapBg: "from-[#2A0E4B] via-[#1C0736] to-[#120424]",
			sealBg: "from-[#8B1229] via-[#610A1B] to-[#36030D]",
			sealText: "text-[#F7E7B6]",
			sealBorder: "border-[#D4AF37]/60",
			cardBg: "from-[#1D112E] via-[#140A22] to-[#0D0518]",
			foilColor: "#D4AF37"
		},
		classic: {
			bg: "from-[#15141E] via-[#0B0A12] to-[#191714]",
			envelopeOuter: "from-[#1E1C29] via-[#13121C] to-[#0C0B12]",
			flapBg: "from-[#272435] via-[#191724] to-[#100F1A]",
			sealBg: "from-[#D4AF37] via-[#997613] to-[#594403]",
			sealText: "text-[#0F0E17]",
			sealBorder: "border-[#FFE599]/70",
			cardBg: "from-[#1C1A28] via-[#12111C] to-[#0B0A12]",
			foilColor: "#E9D08A"
		},
		minimal: {
			bg: "from-[#0F0F14] via-[#08080B] to-[#121217]",
			envelopeOuter: "from-[#171720] via-[#0E0E14] to-[#08080C]",
			flapBg: "from-[#20202A] via-[#13131C] to-[#0D0D14]",
			sealBg: "from-[#32323D] via-[#1E1E26] to-[#101015]",
			sealText: "text-white",
			sealBorder: "border-white/50",
			cardBg: "from-[#16161E] via-[#0E0E14] to-[#07070A]",
			foilColor: "#E2E8F0"
		}
	};
	const style = themePresets[theme] || themePresets.royal;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `relative w-full min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 overflow-hidden select-none bg-gradient-to-b ${style.bg} text-[#F8F6F2]`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed inset-3 md:inset-6 border border-[#D4AF37]/20 rounded-2xl md:rounded-3xl pointer-events-none z-30 shadow-[inset_0_0_80px_rgba(0,0,0,0.8)]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_50%_45%,_rgba(212,175,55,0.13)_0%,_rgba(25,9,45,0.35)_45%,_rgba(6,2,12,0.92)_100%)]" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 pointer-events-none z-0",
				children: [
					{
						top: "12%",
						left: "15%",
						delay: 0
					},
					{
						top: "68%",
						left: "10%",
						delay: 1.4
					},
					{
						top: "22%",
						left: "84%",
						delay: .7
					},
					{
						top: "82%",
						left: "78%",
						delay: 2.1
					},
					{
						top: "45%",
						left: "8%",
						delay: 1.8
					},
					{
						top: "50%",
						left: "90%",
						delay: 2.5
					}
				].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: {
						opacity: 0,
						scale: .5,
						y: 0
					},
					animate: {
						opacity: [
							0,
							.75,
							0
						],
						scale: [
							.5,
							1.2,
							.5
						],
						y: [
							0,
							-20,
							0
						]
					},
					transition: {
						duration: 4,
						repeat: Infinity,
						delay: s.delay,
						ease: "easeInOut"
					},
					className: "absolute h-1 sm:h-1.5 w-1 sm:w-1.5 rounded-full bg-[#D4AF37] shadow-[0_0_10px_#D4AF37]",
					style: {
						top: s.top,
						left: s.left
					}
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative z-10 w-full max-w-lg md:max-w-xl flex flex-col items-center justify-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: -20
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: { duration: .9 },
						className: "text-center mb-7 space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] sm:text-xs uppercase tracking-[0.45em] font-serif font-semibold text-gold block",
							children: "PRIVATE INVITATION"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px w-20 bg-gradient-to-r from-transparent via-gold/50 to-transparent mx-auto" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						animate: isUnsealing ? { y: 0 } : { y: [
							0,
							-7,
							0
						] },
						transition: isUnsealing ? { duration: .3 } : {
							repeat: Infinity,
							duration: 6,
							ease: "easeInOut"
						},
						className: "relative w-[320px] sm:w-[440px] md:w-[500px] h-[240px] sm:h-[300px] md:h-[340px] rounded-2xl shadow-[0_35px_100px_-20px_rgba(0,0,0,0.95)]",
						style: { perspective: "1200px" },
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
								className: "absolute w-0 h-0",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("defs", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
										id: "goldFoilGrad",
										x1: "0%",
										y1: "0%",
										x2: "100%",
										y2: "100%",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "0%",
												stopColor: "#F7E7B6"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "35%",
												stopColor: "#D4AF37"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "70%",
												stopColor: "#A37E17"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
												offset: "100%",
												stopColor: "#F7E7B6"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
										id: "pocketLeftGrad",
										x1: "0%",
										y1: "0%",
										x2: "100%",
										y2: "100%",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "0%",
											stopColor: "#250F46"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "100%",
											stopColor: "#140628"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
										id: "pocketRightGrad",
										x1: "100%",
										y1: "0%",
										x2: "0%",
										y2: "100%",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "0%",
											stopColor: "#250F46"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "100%",
											stopColor: "#140628"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
										id: "pocketBottomGrad",
										x1: "0%",
										y1: "100%",
										x2: "0%",
										y2: "0%",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "0%",
											stopColor: "#2F1356"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "100%",
											stopColor: "#180730"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("linearGradient", {
										id: "topFlapGrad",
										x1: "0%",
										y1: "0%",
										x2: "0%",
										y2: "100%",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "0%",
											stopColor: "#32145A"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("stop", {
											offset: "100%",
											stopColor: "#1C0938"
										})]
									})
								] })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "absolute inset-0 rounded-2xl bg-gradient-to-b from-[#16072A] to-[#0B0314] border border-[#D4AF37]/25 overflow-hidden shadow-inner",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 opacity-15 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px]" })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								initial: {
									y: 0,
									scale: .95
								},
								animate: {
									y: isUnsealing ? -145 : 0,
									scale: isUnsealing ? 1.02 : .95
								},
								transition: {
									duration: .95,
									ease: [
										.16,
										1,
										.3,
										1
									],
									delay: isUnsealing ? .2 : 0
								},
								className: `absolute inset-x-3 sm:inset-x-5 top-3 bottom-3 z-10 rounded-xl p-5 sm:p-8 bg-gradient-to-b ${style.cardBg} border border-gold/40 shadow-2xl flex flex-col items-center justify-between text-center overflow-hidden`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-2 sm:inset-3 border border-gold/25 rounded-lg pointer-events-none" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-4 left-4 h-4 w-4 border-t border-l border-gold/40 pointer-events-none" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-4 right-4 h-4 w-4 border-t border-r border-gold/40 pointer-events-none" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-4 left-4 h-4 w-4 border-b border-l border-gold/40 pointer-events-none" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-4 right-4 h-4 w-4 border-b border-r border-gold/40 pointer-events-none" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "space-y-1 pt-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { className: "w-4 h-4 sm:w-5 sm:h-5 text-gold mx-auto opacity-90" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-[9px] sm:text-[10px] uppercase tracking-[0.35em] text-gold font-serif font-semibold block",
											children: title
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "py-2 px-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "font-display text-2xl sm:text-3xl md:text-4xl text-gold-gradient font-medium leading-tight tracking-wide",
											children: names
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px w-16 bg-gradient-to-r from-transparent via-gold/40 to-transparent mx-auto mt-2" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-[10px] sm:text-xs font-serif italic text-[#F8F6F2]/80 max-w-xs mx-auto pb-1 leading-relaxed",
										children: subtitle
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "absolute inset-0 z-20 pointer-events-none overflow-hidden rounded-2xl",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										className: "w-full h-full drop-shadow-2xl",
										viewBox: "0 0 500 340",
										preserveAspectRatio: "none",
										fill: "none",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												d: "M 0 0 L 250 170 L 0 340 Z",
												fill: "url(#pocketLeftGrad)",
												stroke: "rgba(212,175,55,0.25)",
												strokeWidth: "1"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												d: "M 500 0 L 250 170 L 500 340 Z",
												fill: "url(#pocketRightGrad)",
												stroke: "rgba(212,175,55,0.25)",
												strokeWidth: "1"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												d: "M 0 340 L 250 160 L 500 340 Z",
												fill: "url(#pocketBottomGrad)",
												stroke: "url(#goldFoilGrad)",
												strokeWidth: "1.5"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-3 left-3 h-5 w-5 border-l-2 border-b-2 border-gold/40 rounded-bl-sm" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-3 right-3 h-5 w-5 border-r-2 border-b-2 border-gold/40 rounded-br-sm" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								initial: { rotateX: 0 },
								animate: { rotateX: isUnsealing ? -180 : 0 },
								transition: {
									duration: .85,
									ease: [
										.4,
										0,
										.2,
										1
									]
								},
								style: {
									transformOrigin: "top center",
									transformStyle: "preserve-3d",
									zIndex: isUnsealing ? 5 : 30
								},
								className: "absolute top-0 inset-x-0 h-[55%] pointer-events-none",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
										className: "w-full h-full drop-shadow-xl",
										viewBox: "0 0 500 187",
										preserveAspectRatio: "none",
										fill: "none",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
											d: "M 0 0 L 250 187 L 500 0 Z",
											fill: "url(#topFlapGrad)",
											stroke: "url(#goldFoilGrad)",
											strokeWidth: "2"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-3 left-3 h-4 w-4 border-l border-t border-gold/40" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-3 right-3 h-4 w-4 border-r border-t border-gold/40" })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: !isUnsealing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								initial: {
									scale: .9,
									opacity: 0
								},
								animate: {
									scale: 1,
									opacity: 1
								},
								exit: {
									scale: 1.45,
									opacity: 0
								},
								transition: { duration: .4 },
								onClick: handleTriggerOpen,
								className: "absolute top-[52%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 cursor-pointer group",
								title: "Tap the wax seal to open invitation",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -inset-2 rounded-full bg-gold/25 blur-md group-hover:scale-125 transition-transform duration-300 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: `relative h-20 w-20 sm:h-24 sm:w-24 rounded-full bg-gradient-to-br ${style.sealBg} border-2 ${style.sealBorder} shadow-[0_14px_35px_rgba(0,0,0,0.9),inset_0_2px_5px_rgba(255,255,255,0.45),inset_0_-4px_8px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center transition-transform duration-300 group-hover:scale-110 active:scale-95`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-1.5 rounded-full border border-gold/40 pointer-events-none" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `font-display text-base sm:text-lg font-bold tracking-widest ${style.sealText} drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]`,
											children: monogram
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "w-3 h-3 text-gold opacity-90 mt-0.5" })
									]
								})]
							}) })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						initial: {
							opacity: 0,
							y: 15
						},
						animate: {
							opacity: 1,
							y: 0
						},
						transition: {
							delay: .6,
							duration: .8
						},
						className: "mt-9 text-center space-y-1 z-30",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] sm:text-xs uppercase tracking-[0.35em] text-[#D4AF37]/80 font-serif font-medium block",
							children: "✦ TAP THE WAX SEAL TO OPEN ✦"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] font-serif italic text-[#F8F6F2]/45",
							children: "An exclusive digital experience awaits you"
						})]
					})
				]
			})
		]
	});
}
function RevealAnimation({ isRevealing, children, theme = "royal" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, {
		mode: "wait",
		children: isRevealing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: { opacity: 1 },
			exit: { opacity: 0 },
			transition: {
				duration: 1,
				ease: [
					.16,
					1,
					.3,
					1
				]
			},
			className: "fixed inset-0 z-50 pointer-events-none flex flex-col md:flex-row",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: { y: 0 },
					exit: { y: "-100%" },
					transition: {
						duration: 1.2,
						ease: [
							.85,
							0,
							.15,
							1
						],
						delay: .2
					},
					className: `flex-1 w-full h-1/2 md:h-full md:w-1/2 ${theme === "royal" ? "bg-[#1a0533]" : theme === "classic" ? "bg-[#12121c]" : "bg-[#0b0b12]"} border-b md:border-b-0 md:border-r border-gold/10`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					initial: { y: 0 },
					exit: { y: "100%" },
					transition: {
						duration: 1.2,
						ease: [
							.85,
							0,
							.15,
							1
						],
						delay: .2
					},
					className: `flex-1 w-full h-1/2 md:h-full md:w-1/2 ${theme === "royal" ? "bg-[#1a0533]" : theme === "classic" ? "bg-[#12121c]" : "bg-[#0b0b12]"}`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 flex items-center justify-center pointer-events-none",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						initial: {
							scale: 1,
							opacity: 1
						},
						exit: {
							scale: 1.5,
							opacity: 0
						},
						transition: {
							duration: .8,
							ease: "easeOut"
						},
						className: "h-20 w-20 rounded-full bg-gradient-to-tr from-gold to-gold-soft border border-white/20 shadow-2xl flex items-center justify-center text-noir text-xl font-display font-medium",
						children: "✧"
					})
				})
			]
		})
	});
}
function InvitationWrapper({ musicUrl, coverProps = {}, children }) {
	const [isOpen, setIsOpen] = (0, import_react.useState)(false);
	const [isRevealing, setIsRevealing] = (0, import_react.useState)(false);
	const [isPlaying, setIsPlaying] = (0, import_react.useState)(false);
	const [audioObj, setAudioObj] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (!isOpen) document.body.style.overflow = "hidden";
		else document.body.style.overflow = "unset";
		return () => {
			document.body.style.overflow = "unset";
		};
	}, [isOpen]);
	(0, import_react.useEffect)(() => {
		if (musicUrl) {
			const audio = new Audio(musicUrl);
			audio.loop = true;
			setAudioObj(audio);
		}
		return () => {
			if (audioObj) audioObj.pause();
		};
	}, [musicUrl]);
	(0, import_react.useEffect)(() => {
		return () => {
			if (audioObj) audioObj.pause();
		};
	}, [audioObj]);
	const handleOpen = () => {
		setIsRevealing(true);
		if (audioObj) audioObj.play().then(() => setIsPlaying(true)).catch((err) => console.log("Audio play blocked: ", err));
		setTimeout(() => {
			setIsOpen(true);
			setIsRevealing(false);
		}, 1200);
	};
	const handleToggleMusic = () => {
		if (!audioObj) return;
		if (isPlaying) {
			audioObj.pause();
			setIsPlaying(false);
		} else audioObj.play().then(() => setIsPlaying(true)).catch((err) => console.log("Audio play blocked: ", err));
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen bg-[#0B0B12] text-[#F8F6F2]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: !isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				className: "fixed inset-0 z-40 overflow-y-auto",
				exit: { opacity: 0 },
				transition: {
					duration: .8,
					ease: "easeInOut"
				},
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvitationCover, {
					...coverProps,
					onOpen: handleOpen,
					isOpening: isRevealing
				})
			}, "cover") }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RevealAnimation, {
				isRevealing,
				theme: coverProps.theme
			}),
			isOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				transition: { duration: 1 },
				className: "relative w-full",
				children: [children, audioObj && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: handleToggleMusic,
					className: "fixed bottom-6 right-6 z-50 rounded-full bg-[#0B0B12]/80 backdrop-blur-md border border-[#D4AF37]/30 p-4 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0B0B12] transition-all duration-300 shadow-2xl flex items-center gap-2",
					children: isPlaying ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, {
						size: 16,
						className: "animate-bounce"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-semibold tracking-wider uppercase pr-1",
						children: "Mute"
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] font-semibold tracking-wider uppercase pr-1",
						children: "Play Music"
					})] })
				})]
			})
		]
	});
}
function SectionContainer({ id, className = "", bgType = "none", children, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id,
		className: `relative w-full py-16 px-4 md:py-24 md:px-8 max-w-7xl mx-auto rounded-[2rem] overflow-hidden ${{
			none: "bg-transparent",
			dark: "bg-[#0B0B12]",
			glass: "glass",
			"glass-strong": "glass-strong",
			royal: "bg-[#2D0A54] text-[#F8F6F2]"
		}[bgType] || ""} ${className}`,
		...props,
		children
	});
}
function AnimatedSectionWrapper({ children, delay = 0, duration = .8, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: {
			opacity: 0,
			y: 30
		},
		whileInView: {
			opacity: 1,
			y: 0
		},
		viewport: {
			once: true,
			margin: "-100px"
		},
		transition: {
			duration,
			delay,
			ease: [
				.16,
				1,
				.3,
				1
			]
		},
		className,
		children
	});
}
/**
* HeroSection
*
* The main invitation hero — names, title, date display.
*
* Theme: Colors, ornament visibility, overlay from CSS custom properties.
*
* Variants control layout/presentation:
*   "default"   → minimal centered layout, no corner ornaments
*   "royal"     → gold corner brackets + radial overlay overlay + wider spacing
*   "minimal"   → text-only, no background overlay treatment
*
* @param {string} names
* @param {string} title
* @param {string} kicker
* @param {string} dateText
* @param {string} bgImage
* @param {"default"|"royal"|"minimal"} variant
*/
function HeroSection({ names = "Celebrants", title = "SAVE THE DATE", kicker = "THE CELEBRATION OF LOVE", dateText = "September 24, 2026", bgImage, variant = "default" }) {
	const theme = useTheme();
	const showCorners = variant === "royal" || theme.heroCornerVisible === "1";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionContainer, {
		bgType: "none",
		className: "min-h-[85vh] flex flex-col items-center justify-center text-center",
		children: [
			bgImage && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "absolute inset-0 z-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: bgImage,
					alt: "",
					className: "w-full h-full object-cover animate-bg-parallax"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 backdrop-blur-[2px]",
					style: { background: "var(--theme-hero-overlay, rgba(11,11,18,0.80))" }
				})]
			}),
			showCorners && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute left-10 top-10 h-10 w-10 pointer-events-none",
					style: {
						borderLeft: `var(--theme-corner-border-width, 1px) var(--theme-corner-border-style, solid) var(--theme-accent, #D4AF37)`,
						borderTop: `var(--theme-corner-border-width, 1px) var(--theme-corner-border-style, solid) var(--theme-accent, #D4AF37)`,
						opacity: "var(--theme-ornament-opacity, 0.3)"
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute right-10 top-10 h-10 w-10 pointer-events-none",
					style: {
						borderRight: `var(--theme-corner-border-width, 1px) var(--theme-corner-border-style, solid) var(--theme-accent, #D4AF37)`,
						borderTop: `var(--theme-corner-border-width, 1px) var(--theme-corner-border-style, solid) var(--theme-accent, #D4AF37)`,
						opacity: "var(--theme-ornament-opacity, 0.3)"
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute left-10 bottom-10 h-10 w-10 pointer-events-none",
					style: {
						borderLeft: `var(--theme-corner-border-width, 1px) var(--theme-corner-border-style, solid) var(--theme-accent, #D4AF37)`,
						borderBottom: `var(--theme-corner-border-width, 1px) var(--theme-corner-border-style, solid) var(--theme-accent, #D4AF37)`,
						opacity: "var(--theme-ornament-opacity, 0.3)"
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute right-10 bottom-10 h-10 w-10 pointer-events-none",
					style: {
						borderRight: `var(--theme-corner-border-width, 1px) var(--theme-corner-border-style, solid) var(--theme-accent, #D4AF37)`,
						borderBottom: `var(--theme-corner-border-width, 1px) var(--theme-corner-border-style, solid) var(--theme-accent, #D4AF37)`,
						opacity: "var(--theme-ornament-opacity, 0.3)"
					}
				})
			] }),
			variant === "royal" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0 pointer-events-none z-[1]",
				style: { background: "radial-gradient(ellipse 60% 50% at 50% 50%, var(--theme-accent-muted, rgba(212,175,55,0.07)), transparent 70%)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedSectionWrapper, {
				className: `relative z-10 space-y-8 max-w-xl mx-auto ${variant === "royal" ? "py-16 px-8" : "py-12 px-6"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] sm:text-xs uppercase tracking-[0.45em] font-semibold block",
						style: { color: "var(--theme-kicker, #D4AF37)" },
						children: kicker
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-[1px] w-20 mx-auto",
						style: { background: `linear-gradient(90deg, transparent, var(--theme-divider, rgba(212,175,55,0.5)), transparent)` }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-xs uppercase tracking-[0.3em] block",
							style: { color: "var(--theme-muted, rgba(248,246,242,0.5))" },
							children: title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: `font-display leading-tight font-medium ${variant === "royal" ? "text-5xl sm:text-6xl md:text-7xl" : "text-4xl sm:text-5xl md:text-6xl"}`,
							style: {
								background: "linear-gradient(135deg, var(--theme-heading, #F8F6F2) 0%, var(--theme-accent, #D4AF37) 60%, #B8912A 100%)",
								WebkitBackgroundClip: "text",
								backgroundClip: "text",
								color: "transparent"
							},
							children: names
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold tracking-[0.25em] uppercase",
							style: { color: "var(--theme-body, rgba(248,246,242,0.80))" },
							children: dateText
						})
					})
				]
			})
		]
	});
}
/**
* SectionHeading
*
* Reads visual styling from CSS custom properties injected by ThemeProvider.
* All color tokens are theme-driven — no hardcoded values.
*
* @param {string} title
* @param {string} subtitle
* @param {string} kicker
* @param {"center"|"left"|"right"} align
* @param {string} className
*/
function SectionHeading({ title, subtitle, kicker, align = "center", className = "" }) {
	const alignClasses = {
		center: "text-center items-center",
		left: "text-left items-start",
		right: "text-right items-end"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex flex-col gap-3 max-w-2xl mx-auto mb-12 ${alignClasses[align] || alignClasses.center} ${className}`,
		children: [
			kicker && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
				initial: {
					opacity: 0,
					y: 10
				},
				whileInView: {
					opacity: .8,
					y: 0
				},
				viewport: {
					once: true,
					margin: "-100px"
				},
				transition: { duration: .8 },
				className: "text-[10px] md:text-xs uppercase tracking-[0.35em] font-semibold",
				style: { color: "var(--theme-kicker, #D4AF37)" },
				children: kicker
			}),
			title && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.h2, {
				initial: {
					opacity: 0,
					y: 15
				},
				whileInView: {
					opacity: 1,
					y: 0
				},
				viewport: {
					once: true,
					margin: "-100px"
				},
				transition: {
					duration: .8,
					delay: .1
				},
				className: "font-display text-3xl sm:text-4xl md:text-5xl leading-tight font-medium",
				style: {
					background: "linear-gradient(135deg, var(--theme-heading, #F8F6F2) 0%, var(--theme-accent, #D4AF37) 60%, #B8912A 100%)",
					WebkitBackgroundClip: "text",
					backgroundClip: "text",
					color: "transparent"
				},
				children: title
			}),
			subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
				initial: {
					opacity: 0,
					y: 15
				},
				whileInView: {
					opacity: .6,
					y: 0
				},
				viewport: {
					once: true,
					margin: "-100px"
				},
				transition: {
					duration: .8,
					delay: .2
				},
				className: "text-xs sm:text-sm font-serif italic max-w-lg mt-1",
				style: { color: "var(--theme-body, rgba(248,246,242,0.75))" },
				children: subtitle
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: { scaleX: 0 },
				whileInView: { scaleX: 1 },
				viewport: {
					once: true,
					margin: "-100px"
				},
				transition: {
					duration: 1,
					delay: .3
				},
				className: "h-[1px] w-16 mt-2 origin-center",
				style: { background: `linear-gradient(90deg, transparent, var(--theme-divider, rgba(212,175,55,0.4)), transparent)` }
			})
		]
	});
}
/**
* GlassCard
*
* A frosted-glass card primitive. Reads border and background from theme vars.
*
* @param {"light"|"strong"|"theme"} variant
*   - "light"   → subtle glass shimmer (default)
*   - "strong"  → deep glass with royal purple tint
*   - "theme"   → fully theme-driven via --theme-card-bg / --theme-card-border
* @param {string}  className
* @param {function} onClick
*/
function GlassCard({ variant = "light", className = "", children, onClick, ...props }) {
	const CardComponent = onClick ? motion.div : "div";
	const hoverProps = onClick ? {
		whileHover: {
			y: -5,
			transition: { duration: .3 }
		},
		whileTap: { scale: .98 }
	} : {};
	const staticClass = variant === "strong" ? "glass-strong" : variant === "light" ? "glass" : "";
	const themeStyle = variant === "theme" ? {
		background: "var(--theme-card-bg, linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.02)))",
		border: "1px solid var(--theme-card-border, rgba(212,175,55,0.2))",
		boxShadow: "var(--theme-card-shadow, 0 20px 60px -20px rgba(0,0,0,0.6))",
		backdropFilter: "blur(var(--theme-glass-blur, 18px)) saturate(140%)"
	} : {};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardComponent, {
		onClick,
		className: `rounded-[2rem] p-6 md:p-8 transition-all ${staticClass} ${onClick ? "cursor-pointer" : ""} ${className}`,
		style: themeStyle,
		...onClick ? hoverProps : {},
		...props,
		children
	});
}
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
function CountdownSection({ targetDate, title = "THE MOMENT APPROACHES", variant = "tiles" }) {
	const [timeLeft, setTimeLeft] = (0, import_react.useState)({
		days: 0,
		hours: 0,
		minutes: 0,
		seconds: 0
	});
	(0, import_react.useEffect)(() => {
		if (!targetDate) return;
		const parsedTarget = new Date(targetDate);
		function updateCountdown() {
			const difference = parsedTarget - /* @__PURE__ */ new Date();
			if (difference <= 0) {
				setTimeLeft({
					days: 0,
					hours: 0,
					minutes: 0,
					seconds: 0
				});
				return;
			}
			setTimeLeft({
				days: Math.floor(difference / (1e3 * 60 * 60 * 24)),
				hours: Math.floor(difference / (1e3 * 60 * 60) % 24),
				minutes: Math.floor(difference / 1e3 / 60 % 60),
				seconds: Math.floor(difference / 1e3 % 60)
			});
		}
		updateCountdown();
		const interval = setInterval(updateCountdown, 1e3);
		return () => clearInterval(interval);
	}, [targetDate]);
	const timeUnits = [
		{
			value: timeLeft.days,
			label: "Days"
		},
		{
			value: timeLeft.hours,
			label: "Hours"
		},
		{
			value: timeLeft.minutes,
			label: "Mins"
		},
		{
			value: timeLeft.seconds,
			label: "Secs"
		}
	];
	if (variant === "minimal") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, {
		bgType: "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedSectionWrapper, {
			className: "max-w-2xl mx-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				kicker: "COUNTDOWN",
				title,
				align: "center"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-center gap-8 md:gap-14",
				children: timeUnits.map((unit, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "text-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display block text-5xl sm:text-6xl font-semibold",
						style: {
							background: "var(--theme-countdown-gradient, linear-gradient(135deg, #F5E8B8 0%, #D4AF37 50%, #B8912A 100%))",
							WebkitBackgroundClip: "text",
							backgroundClip: "text",
							color: "transparent"
						},
						children: unit.value.toString().padStart(2, "0")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-semibold mt-1 block",
						style: { color: "var(--theme-countdown-label, rgba(248,246,242,0.5))" },
						children: unit.label
					})]
				}, index))
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, {
		bgType: "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedSectionWrapper, {
			className: "max-w-2xl mx-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				kicker: "COUNTDOWN",
				title,
				align: "center"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-lg mx-auto",
				children: timeUnits.map((unit, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
					variant: "theme",
					className: "text-center p-6",
					style: { border: "1px solid var(--theme-accent-border, rgba(212,175,55,0.2))" },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-3xl sm:text-4xl md:text-5xl block font-semibold mb-1",
						style: {
							background: "var(--theme-countdown-gradient, linear-gradient(135deg, #F5E8B8 0%, #D4AF37 50%, #B8912A 100%))",
							WebkitBackgroundClip: "text",
							backgroundClip: "text",
							color: "transparent"
						},
						children: unit.value.toString().padStart(2, "0")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[9px] sm:text-[10px] uppercase tracking-[0.2em] font-semibold",
						style: { color: "var(--theme-countdown-label, rgba(248,246,242,0.5))" },
						children: unit.label
					})]
				}, index))
			})]
		})
	});
}
/**
* SecondaryButton
*
* Ghost/outline CTA button. Reads border and text from theme vars.
*/
function SecondaryButton({ onClick, type = "button", disabled = false, children, className = "", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
		whileHover: { scale: 1.02 },
		whileTap: { scale: .98 },
		type,
		onClick,
		disabled,
		className: `inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold py-3.5 px-8 rounded-full disabled:opacity-50 disabled:pointer-events-none cursor-pointer transition-all duration-300 ${className}`,
		style: {
			border: "1px solid var(--theme-btn-ghost-border, rgba(212,175,55,0.5))",
			color: "var(--theme-btn-ghost-text, #F8F6F2)",
			background: "rgba(255,255,255,0.02)",
			backdropFilter: "blur(10px)"
		},
		...props,
		children
	});
}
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
function EventDetailsSection({ date = "Date Unspecified", time = "Time Unspecified", venue = "Venue Address Unspecified", mapsUrl, variant = "cards" }) {
	const iconBgStyle = {
		background: "var(--theme-icon-bg, rgba(212,175,55,0.1))",
		color: "var(--theme-icon-color, #D4AF37)"
	};
	const headingStyle = { color: "var(--theme-heading, #F8F6F2)" };
	const mutedStyle = { color: "var(--theme-muted, rgba(248,246,242,0.4))" };
	const bodyStyle = { color: "var(--theme-body, rgba(248,246,242,0.65))" };
	const dividerStyle = { borderTop: "1px solid var(--theme-card-border, rgba(255,255,255,0.05))" };
	if (variant === "compact") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, {
		bgType: "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedSectionWrapper, {
			className: "max-w-2xl mx-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				kicker: "WHEN & WHERE",
				title: "Event Details",
				align: "center"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4 py-4",
					style: dividerStyle,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-9 w-9 rounded-full flex items-center justify-center shrink-0",
						style: iconBgStyle,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 16 })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] uppercase tracking-widest font-semibold block",
							style: mutedStyle,
							children: "Date & Time"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-base font-display font-medium",
							style: headingStyle,
							children: date
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-sm ml-2",
							style: bodyStyle,
							children: ["· ", time]
						})
					] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4 py-4",
					style: dividerStyle,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-9 w-9 rounded-full flex items-center justify-center shrink-0",
							style: iconBgStyle,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 16 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] uppercase tracking-widest font-semibold block",
								style: mutedStyle,
								children: "Venue"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-base font-display font-medium",
								style: headingStyle,
								children: venue
							})]
						}),
						mapsUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: mapsUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SecondaryButton, {
								className: "!py-2 !px-4 text-[10px] flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { size: 12 }), "Route"]
							})
						})
					]
				})]
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, {
		bgType: "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedSectionWrapper, {
			className: "max-w-4xl mx-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				kicker: "WHEN & WHERE",
				title: "Event Details",
				align: "center"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 max-w-3xl mx-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
					variant: "theme",
					className: "flex flex-col justify-between h-full p-8 relative overflow-hidden",
					style: { border: "1px solid var(--theme-accent-border, rgba(212,175,55,0.15))" },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-10 w-10 rounded-full flex items-center justify-center",
							style: iconBgStyle,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { size: 18 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] uppercase tracking-widest font-semibold",
								style: mutedStyle,
								children: "Date & Schedule"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-2xl font-medium leading-snug",
								style: headingStyle,
								children: date
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "pt-6 mt-8 flex items-center gap-3 text-sm",
						style: {
							...dividerStyle,
							...bodyStyle
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, {
							size: 16,
							style: { color: "var(--theme-icon-color, #D4AF37)" }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: time })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
					variant: "theme",
					className: "flex flex-col justify-between h-full p-8 relative overflow-hidden",
					style: { border: "1px solid var(--theme-accent-border, rgba(212,175,55,0.15))" },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-10 w-10 rounded-full flex items-center justify-center",
							style: iconBgStyle,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { size: 18 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[10px] uppercase tracking-widest font-semibold",
								style: mutedStyle,
								children: "The Sanctuary Venue"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-display text-2xl font-medium leading-snug",
								style: headingStyle,
								children: venue
							})]
						})]
					}), mapsUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "pt-6 mt-8",
						style: dividerStyle,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: mapsUrl,
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-block",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SecondaryButton, {
								className: "!py-2 !px-5 text-[10px] flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Navigation, { size: 12 }), "View Route"]
							})
						})
					})]
				})]
			})]
		})
	});
}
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
function TimelineSection({ events = [
	{
		time: "05:00 PM",
		title: "Welcoming Reception",
		description: "Arrival of guests, welcome drinks, and background harp performance."
	},
	{
		time: "06:00 PM",
		title: "Sacred Ceremony",
		description: "Vows exchange and wedding ceremonial proceedings."
	},
	{
		time: "07:30 PM",
		title: "Cocktail Hours",
		description: "High-end appetizers, signature drinks, and portrait photo shoots."
	},
	{
		time: "09:00 PM",
		title: "Dinner & Toasts",
		description: "Sit-down fine dining experience accompanied by live orchestra music."
	}
], variant = "vertical" }) {
	const dotStyle = {
		borderColor: "var(--theme-timeline-dot-border, #D4AF37)",
		background: "var(--theme-timeline-dot-bg, #0B0B12)"
	};
	const dotInnerStyle = { background: "var(--theme-timeline-dot-inner, #D4AF37)" };
	if (variant === "alternating") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, {
		bgType: "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedSectionWrapper, {
			className: "max-w-4xl mx-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				kicker: "SCHEDULE",
				title: "Event Timeline",
				align: "center"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] -translate-x-1/2",
					style: { background: `linear-gradient(to bottom, transparent, var(--theme-timeline-border, rgba(212,175,55,0.2)), transparent)` }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-10",
					children: events.map((event, index) => {
						const isLeft = index % 2 === 0;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
							initial: {
								opacity: 0,
								y: 20
							},
							whileInView: {
								opacity: 1,
								y: 0
							},
							viewport: {
								once: true,
								margin: "-80px"
							},
							transition: {
								duration: .6,
								delay: index * .12
							},
							className: "relative flex flex-col md:flex-row md:items-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `md:w-1/2 ${isLeft ? "md:pr-10 md:text-right" : "md:pl-10 md:order-3"}`,
									children: isLeft && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCard, {
										variant: "theme",
										className: "border p-5",
										style: { borderColor: "var(--theme-card-border, rgba(212,175,55,0.2))" },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCardContent, { event })
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "hidden md:flex md:w-0 md:order-2 md:justify-center",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-5 w-5 rounded-full border flex items-center justify-center shrink-0",
										style: dotStyle,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "h-2 w-2 rounded-full",
											style: dotInnerStyle
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: `md:w-1/2 ${isLeft ? "hidden md:block md:pl-10 md:order-3" : "md:pr-10 md:text-right md:order-1"}`,
									children: !isLeft && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCard, {
										variant: "theme",
										className: "border p-5",
										style: { borderColor: "var(--theme-card-border, rgba(212,175,55,0.2))" },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCardContent, { event })
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "md:hidden",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCard, {
										variant: "theme",
										className: "border p-5",
										style: { borderColor: "var(--theme-card-border, rgba(212,175,55,0.2))" },
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCardContent, { event })
									})
								})
							]
						}, index);
					})
				})]
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, {
		bgType: "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedSectionWrapper, {
			className: "max-w-3xl mx-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				kicker: "SCHEDULE",
				title: "Event Timeline",
				align: "center"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "relative pl-8 ml-4 md:ml-12 space-y-12",
				style: { borderLeft: `1px solid var(--theme-timeline-border, rgba(212,175,55,0.2))` },
				children: events.map((event, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						x: -20
					},
					whileInView: {
						opacity: 1,
						x: 0
					},
					viewport: {
						once: true,
						margin: "-100px"
					},
					transition: {
						duration: .6,
						delay: index * .15
					},
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute -left-[41px] top-1.5 h-6 w-6 rounded-full border flex items-center justify-center",
						style: dotStyle,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-2.5 w-2.5 rounded-full animate-glow-pulse",
							style: dotInnerStyle
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GlassCard, {
						variant: "theme",
						className: "border p-6 transition duration-300",
						style: { borderColor: "var(--theme-card-border, rgba(255,255,255,0.05))" },
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventCardContent, { event })
					})]
				}, index))
			})]
		})
	});
}
/**
* Internal card body for a timeline event. Shared between variants.
*/
function EventCardContent({ event }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[10px] uppercase tracking-[0.25em] font-semibold block mb-2",
			style: { color: "var(--theme-kicker, #D4AF37)" },
			children: event.time
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
			className: "font-display text-xl font-semibold mb-2",
			style: { color: "var(--theme-heading, #F8F6F2)" },
			children: event.title
		}),
		event.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs leading-relaxed font-serif italic",
			style: { color: "var(--theme-muted, rgba(248,246,242,0.6))" },
			children: event.description
		})
	] });
}
/**
* ImageFrame
*
* A themed photo frame wrapper. Corner/border decoration reads from theme vars.
*
* @param {string} src
* @param {string} alt
* @param {"square"|"portrait"|"video"} aspectRatio
* @param {"gold-corners"|"arched"|"double-border"} frameType
* @param {string} className
*/
function ImageFrame({ src, alt = "", aspectRatio = "square", frameType = "gold-corners", className = "" }) {
	const aspectClasses = {
		square: "aspect-square",
		portrait: "aspect-[3/4]",
		video: "aspect-video"
	};
	const frameClasses = {
		"gold-corners": "rounded-[2rem]",
		arched: "rounded-t-[10rem] rounded-b-[2rem]",
		"double-border": "rounded-[2rem] p-2 border border-white/5"
	};
	const cornerStyle = {
		borderColor: "var(--theme-frame-corner, #D4AF37)",
		opacity: "var(--theme-frame-corner-opacity, 0.6)"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `relative overflow-hidden group select-none ${aspectClasses[aspectRatio] || aspectClasses.square} ${frameClasses[frameType] || ""} ${className}`,
		style: frameType === "double-border" ? { background: "linear-gradient(135deg, var(--theme-accent-muted, rgba(212,175,55,0.15)), transparent, var(--theme-accent-muted, rgba(212,175,55,0.15)))" } : {},
		children: [
			frameType === "gold-corners" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute left-3 top-3 h-5 w-5 border-l border-t z-10 transition-all group-hover:left-2 group-hover:top-2",
					style: cornerStyle
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute right-3 top-3 h-5 w-5 border-r border-t z-10 transition-all group-hover:right-2 group-hover:top-2",
					style: cornerStyle
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute left-3 bottom-3 h-5 w-5 border-l border-b z-10 transition-all group-hover:left-2 group-hover:bottom-2",
					style: cornerStyle
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute right-3 bottom-3 h-5 w-5 border-r border-b z-10 transition-all group-hover:right-2 group-hover:bottom-2",
					style: cornerStyle
				})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `h-full w-full overflow-hidden border border-white/10 ${frameType === "arched" ? "rounded-t-[10rem] rounded-b-[2rem]" : "rounded-[2rem]"}`,
				children: src ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src,
					alt,
					className: "h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105 img-motion"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-full w-full flex items-center justify-center text-[10px] tracking-widest font-serif italic",
					style: {
						background: "var(--theme-frame-placeholder-bg, rgba(11,11,18,0.4))",
						color: "var(--theme-frame-placeholder-text, rgba(212,175,55,0.3))"
					},
					children: "PREMIER FRAME"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `absolute inset-0 pointer-events-none transition-opacity duration-300 ${frameType === "arched" ? "rounded-t-[10rem] rounded-b-[2rem]" : "rounded-[2rem]"}`,
				style: { background: "var(--theme-frame-overlay, linear-gradient(to top, rgba(11,11,18,0.4), transparent))" }
			})
		]
	});
}
/**
* GallerySection
*
* Photo gallery with lightbox. All overlay colors from theme CSS vars.
*
* Variants:
*   "grid"       → uniform 3-column grid with gold-corners frames (default)
*   "editorial"  → asymmetric mosaic — first image spans 2 rows, rest fill in
*   "masonry"    → single-column on mobile, 2-col on md, 3-col on lg (Pinterest style)
*
* @param {string[]} images
* @param {"grid"|"editorial"|"masonry"} variant
*/
function GallerySection({ images = [], variant = "grid" }) {
	const [selectedImg, setSelectedImg] = (0, import_react.useState)(null);
	if (!images || images.length === 0) return null;
	const overlayStyle = { background: "var(--theme-overlay-bg, rgba(11,11,18,0.5))" };
	const iconContainerStyle = {
		background: "rgba(255,255,255,0.10)",
		color: "var(--theme-accent, #D4AF37)"
	};
	const renderGrid = () => {
		if (variant === "editorial") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px] md:auto-rows-[220px]",
			children: images.map((img, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `relative group cursor-pointer overflow-hidden rounded-[1.5rem] ${index === 0 ? "row-span-2 col-span-1" : ""}`,
				onClick: () => setSelectedImg(img),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: img,
					alt: `Gallery image ${index + 1}`,
					className: "w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center",
					style: overlayStyle,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-10 w-10 rounded-full flex items-center justify-center",
						style: iconContainerStyle,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { size: 18 })
					})
				})]
			}, index))
		});
		if (variant === "masonry") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4",
			children: images.map((img, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative group cursor-pointer break-inside-avoid overflow-hidden rounded-[1.5rem]",
				onClick: () => setSelectedImg(img),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: img,
					alt: `Gallery image ${index + 1}`,
					className: "w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center",
					style: overlayStyle,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-10 w-10 rounded-full flex items-center justify-center",
						style: iconContainerStyle,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { size: 18 })
					})
				})]
			}, index))
		});
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6",
			children: images.map((img, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative group cursor-pointer",
				onClick: () => setSelectedImg(img),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageFrame, {
					src: img,
					alt: `Gallery image ${index + 1}`,
					aspectRatio: "square",
					frameType: "gold-corners"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-[2rem] flex items-center justify-center pointer-events-none",
					style: overlayStyle,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-10 w-10 rounded-full flex items-center justify-center",
						style: iconContainerStyle,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ZoomIn, { size: 18 })
					})
				})]
			}, index))
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SectionContainer, {
		bgType: "none",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedSectionWrapper, {
			className: "max-w-5xl mx-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				kicker: "CAPTURED MOMENTS",
				title: "Gallery",
				align: "center"
			}), renderGrid()]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatePresence, { children: selectedImg && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "fixed inset-0 z-50 flex items-center justify-center p-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: { opacity: 0 },
				animate: { opacity: 1 },
				exit: { opacity: 0 },
				onClick: () => setSelectedImg(null),
				className: "fixed inset-0 backdrop-blur-sm",
				style: { background: "rgba(11,11,18,0.95)" }
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: {
					opacity: 0,
					scale: .95
				},
				animate: {
					opacity: 1,
					scale: 1
				},
				exit: {
					opacity: 0,
					scale: .95
				},
				className: "relative max-w-4xl max-h-[90vh] z-10 overflow-hidden rounded-[2rem]",
				style: { border: "1px solid var(--theme-card-border, rgba(212,175,55,0.2))" },
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: selectedImg,
					alt: "Selected Gallery Preview",
					className: "w-full h-full object-contain"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setSelectedImg(null),
					className: "absolute top-4 right-4 p-2 rounded-full transition-colors",
					style: {
						color: "rgba(255,255,255,0.7)",
						background: "rgba(0,0,0,0.4)"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 20 })
				})]
			})]
		}) })]
	});
}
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
function StorySection({ title = "Our Story", paragraphs = ["It began with a chance encounter under the city lights, where a brief conversation bloomed into hours of shared laughter and stories. We realized almost instantly that we had found something remarkably unique.", "Through seasons of travel, milestones, and quiet moments in between, we grew together in love and understanding. Today, we stand on the threshold of our greatest adventure yet, eager to pledge our lifetimes to one another."], images = [], variant = "image-right" }) {
	const paragraphStyle = { color: "var(--theme-body, rgba(248,246,242,0.75))" };
	const imageEl = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageFrame, {
			src: images && images.length > 0 ? images[0] : null,
			alt: "Celebrants Story Portrait",
			aspectRatio: "portrait",
			frameType: "arched",
			className: "w-full max-w-sm shadow-[0_20px_50px_rgba(0,0,0,0.5)]",
			style: { border: "1px solid var(--theme-card-border, rgba(212,175,55,0.15))" }
		})
	});
	const textEl = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "space-y-6",
		children: paragraphs.map((para, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm leading-relaxed font-serif italic text-justify pr-0 md:pr-6",
			style: paragraphStyle,
			children: para
		}, i))
	});
	if (variant === "text-only") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, {
		bgType: "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedSectionWrapper, {
			className: "max-w-3xl mx-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				kicker: "THE JOURNEY",
				title,
				align: "center"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-6 text-center",
				children: paragraphs.map((para, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed font-serif italic",
					style: paragraphStyle,
					children: para
				}, i))
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, {
		bgType: "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedSectionWrapper, {
			className: "max-w-5xl mx-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				kicker: "THE JOURNEY",
				title,
				align: "center"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center",
				children: variant === "image-left" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "md:col-span-5",
					children: imageEl
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "md:col-span-7",
					children: textEl
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "md:col-span-7",
					children: textEl
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "md:col-span-5",
					children: imageEl
				})] })
			})]
		})
	});
}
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
function DressCodeSection({ title = "Dress Code", guidelines = "We invite our guests to join us in style. Please adhere to the formal attire guidelines below.", colors = [
	{
		hex: "#2D0A54",
		label: "Royal Plum"
	},
	{
		hex: "#D4AF37",
		label: "Champagne Gold"
	},
	{
		hex: "#0b0b12",
		label: "Midnight Noir"
	},
	{
		hex: "#F8F6F2",
		label: "Ivory Silk"
	}
], variant = "swatches" }) {
	const bodyStyle = { color: "var(--theme-body, rgba(248,246,242,0.75))" };
	const headingStyle = { color: "var(--theme-heading, #F8F6F2)" };
	const mutedStyle = { color: "var(--theme-muted, rgba(248,246,242,0.4))" };
	const textBlock = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", {
			className: "font-display text-2xl font-semibold leading-snug",
			style: headingStyle,
			children: "Bespoke Dress Code"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm leading-relaxed font-serif italic",
			style: bodyStyle,
			children: guidelines
		})]
	});
	if (variant === "text") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, {
		bgType: "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedSectionWrapper, {
			className: "max-w-2xl mx-auto text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				kicker: "ATTIRE REQUIREMENT",
				title,
				align: "center"
			}), textBlock]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, {
		bgType: "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedSectionWrapper, {
			className: "max-w-4xl mx-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				kicker: "ATTIRE REQUIREMENT",
				title,
				align: "center"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center max-w-3xl mx-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "md:col-span-7",
					children: textBlock
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "md:col-span-5",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
						variant: "theme",
						className: "p-6",
						style: { border: "1px solid var(--theme-card-border, rgba(255,255,255,0.05))" },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] uppercase tracking-widest font-semibold block mb-4",
							style: mutedStyle,
							children: "COLOR PALETTE"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid grid-cols-2 gap-4",
							children: colors.map((color, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col items-center gap-2 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-10 w-10 rounded-full border border-white/20 shadow-md relative group",
									style: { backgroundColor: color.hex },
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 rounded-full bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-0.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[10px] font-semibold block",
										style: bodyStyle,
										children: color.label
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-[8px] uppercase tracking-widest block",
										style: mutedStyle,
										children: color.hex
									})]
								})]
							}, index))
						})]
					})
				})]
			})]
		})
	});
}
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
function QuoteSection({ quote = "Together they write their story, starting with this evening under the sun.", author, variant = "centered" }) {
	if (variant === "banner") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, {
		bgType: "none",
		className: "py-16 md:py-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatedSectionWrapper, {
			className: "max-w-4xl mx-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-start gap-6 md:gap-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-serif text-7xl md:text-9xl leading-none select-none shrink-0 -mt-4",
					style: {
						color: "var(--theme-accent, #D4AF37)",
						opacity: "var(--theme-quote-icon-opacity, 0.4)"
					},
					children: "“"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 pt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-serif leading-relaxed font-light",
						style: {
							fontSize: "var(--theme-quote-font-size, clamp(1.1rem, 2.5vw, 1.6rem))",
							fontStyle: "var(--theme-quote-font-style, italic)",
							color: "var(--theme-body, rgba(248,246,242,0.9))"
						},
						children: quote
					}), author && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-[1px] w-12",
							style: { background: "var(--theme-divider-line, rgba(212,175,55,0.3))" }
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] uppercase tracking-[0.25em] font-semibold block",
							style: { color: "var(--theme-kicker, #D4AF37)" },
							children: author
						})]
					})]
				})]
			})
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, {
		bgType: "none",
		className: "py-20 md:py-28",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedSectionWrapper, {
			className: "max-w-xl mx-auto text-center space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center",
					style: {
						color: "var(--theme-accent, #D4AF37)",
						opacity: "var(--theme-quote-icon-opacity, 0.4)"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Quote, { size: 28 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
					className: "font-serif leading-relaxed font-light px-4",
					style: {
						fontSize: "var(--theme-quote-font-size, clamp(1.25rem, 3vw, 1.875rem))",
						fontStyle: "var(--theme-quote-font-style, italic)",
						color: "var(--theme-body, rgba(248,246,242,0.90))"
					},
					children: [
						"“",
						quote,
						"”"
					]
				}),
				author && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-[1px] w-12 mx-auto",
						style: { background: "var(--theme-divider-line, rgba(212,175,55,0.3))" }
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-[10px] uppercase tracking-[0.25em] font-semibold block",
						style: { color: "var(--theme-kicker, #D4AF37)" },
						children: author
					})]
				})
			]
		})
	});
}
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
function VenueSection({ title = "The Grand Villa Royal", description = "A magnificent estate situated on the picturesque waterfront, offering timeless stone structures, manicured gardens, and unparalleled views of the landscape. An ideal sanctuary to celebrate our special union.", address = "Lake Como, Italy", images = [], variant = "image-left" }) {
	const bodyStyle = { color: "var(--theme-body, rgba(248,246,242,0.75))" };
	const locationBlock = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pt-4",
		style: { borderTop: "1px solid var(--theme-card-border, rgba(255,255,255,0.05))" },
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-[10px] uppercase tracking-widest font-semibold block mb-1",
			style: { color: "var(--theme-kicker, #D4AF37)" },
			children: "LOCATION"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs leading-normal font-sans",
			style: bodyStyle,
			children: address
		})]
	});
	const imageEl = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex justify-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageFrame, {
			src: images && images.length > 0 ? images[0] : null,
			alt: title,
			aspectRatio: "video",
			frameType: "gold-corners",
			className: "w-full shadow-2xl",
			style: { border: "1px solid var(--theme-card-border, rgba(212,175,55,0.15))" }
		})
	});
	const textEl = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm leading-relaxed font-serif italic text-justify",
			style: bodyStyle,
			children: description
		}), locationBlock]
	});
	if (variant === "card") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, {
		bgType: "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedSectionWrapper, {
			className: "max-w-3xl mx-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				kicker: "THE SANCTUARY",
				title,
				align: "center"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-8",
				children: [imageEl, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-center space-y-4",
					children: textEl
				})]
			})]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, {
		bgType: "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedSectionWrapper, {
			className: "max-w-5xl mx-auto",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				kicker: "THE SANCTUARY",
				title,
				align: "center"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center",
				children: variant === "image-right" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-6 order-1",
					children: textEl
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center order-2",
					children: imageEl
				})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex justify-center order-2 md:order-1",
					children: imageEl
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-6 order-1 md:order-2",
					children: textEl
				})] })
			})]
		})
	});
}
/**
* PrimaryButton
*
* The main CTA button. Reads background, text, and shadow from theme vars.
* Falls back to the existing btn-gold utility when no ThemeProvider is present.
*/
function PrimaryButton({ onClick, type = "button", disabled = false, children, className = "", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.button, {
		whileHover: { scale: 1.02 },
		whileTap: { scale: .98 },
		type,
		onClick,
		disabled,
		className: `relative inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold py-3.5 px-8 rounded-full disabled:opacity-50 disabled:pointer-events-none cursor-pointer transition-all duration-300 ${className}`,
		style: {
			background: "var(--theme-btn-bg, linear-gradient(135deg, #F5E8B8, #D4AF37 45%, #B8912A))",
			color: "var(--theme-btn-text, #0B0B12)",
			boxShadow: "var(--theme-btn-shadow, 0 10px 30px -6px rgba(212,175,55,0.5)), inset 0 1px 0 rgba(255,255,255,0.4)"
		},
		...props,
		children
	});
}
/**
* CTASection
*
* RSVP / call-to-action block.
*
* Theme: Card bg gradient, glow color, text colors from CSS vars.
*
* Variants:
*   "card"     → frosted glass card with ambient glow effect (default)
*   "minimal"  → plain centered text and button, no card chrome
*
* @param {string} title
* @param {string} description
* @param {string} buttonText
* @param {function} onAction
* @param {"card"|"minimal"} variant
*/
function CTASection({ title = "Will You Join Us?", description = "Please let us know your attendance details before the deadline date, so we can organize the dinner placements.", buttonText = "Confirm Attendance (RSVP)", onAction, variant = "card" }) {
	const kickerStyle = { color: "var(--theme-kicker, #D4AF37)" };
	const bodyStyle = { color: "var(--theme-body, rgba(248,246,242,0.75))" };
	const titleEl = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
		className: "font-display text-2xl sm:text-3xl md:text-4xl leading-tight font-medium",
		style: {
			background: "linear-gradient(135deg, var(--theme-heading, #F8F6F2) 0%, var(--theme-accent, #D4AF37) 60%, #B8912A 100%)",
			WebkitBackgroundClip: "text",
			backgroundClip: "text",
			color: "transparent"
		},
		children: title
	});
	if (variant === "minimal") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, {
		bgType: "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AnimatedSectionWrapper, {
			className: "max-w-xl mx-auto text-center space-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[10px] uppercase tracking-[0.3em] font-semibold block",
					style: kickerStyle,
					children: "RSVP PORTAL"
				}),
				titleEl,
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs sm:text-sm leading-relaxed font-serif italic",
					style: bodyStyle,
					children: description
				}),
				onAction && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pt-4",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
						onClick: onAction,
						children: buttonText
					})
				})
			]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionContainer, {
		bgType: "none",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatedSectionWrapper, {
			className: "max-w-3xl mx-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(GlassCard, {
				variant: "theme",
				className: "text-center p-8 md:p-12 relative overflow-hidden",
				style: {
					border: "1px solid var(--theme-accent-border, rgba(212,175,55,0.30))",
					background: "var(--theme-cta-bg, linear-gradient(135deg, rgba(45,10,84,0.60), rgba(11,11,18,0.95)))"
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute -left-20 -top-20 h-40 w-40 rounded-full blur-[50px] pointer-events-none",
					style: { background: "var(--theme-cta-glow, rgba(212,175,55,0.05))" }
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative z-10 space-y-6 max-w-lg mx-auto",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px] uppercase tracking-[0.3em] font-semibold block",
							style: kickerStyle,
							children: "RSVP PORTAL"
						}),
						titleEl,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm leading-relaxed font-serif italic",
							style: bodyStyle,
							children: description
						}),
						onAction && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "pt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PrimaryButton, {
								onClick: onAction,
								className: "shadow-[0_12px_30px_var(--theme-btn-shadow,rgba(212,175,55,0.4))]",
								children: buttonText
							})
						})
					]
				})]
			})
		})
	});
}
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
function FooterSection({ text = "Powered by Premier Invites Studio", variant = "full" }) {
	if (variant === "minimal") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "relative z-10 w-full py-6 px-4 text-center",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-[9px] sm:text-[10px] uppercase tracking-[0.35em] select-none leading-relaxed",
			style: { color: "var(--theme-footer-text, rgba(248,246,242,0.35))" },
			children: text
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "relative z-10 w-full py-12 px-4 text-center",
		style: {
			borderTop: "1px solid var(--theme-footer-border, rgba(255,255,255,0.05))",
			background: "var(--theme-footer-bg, rgba(11,11,18,0.4))"
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-[1.5px] w-8 mx-auto",
				style: { background: "var(--theme-footer-line, rgba(212,175,55,0.3))" }
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[9px] sm:text-[10px] uppercase tracking-[0.35em] select-none leading-relaxed",
				style: { color: "var(--theme-footer-text, rgba(248,246,242,0.35))" },
				children: text
			})]
		})
	});
}
/**
* DecorativeDivider
*
* Ornamental separator between sections. All colors driven by theme CSS vars.
*
* @param {"simple"|"diamond"|"flourish"} variant
*   - "simple"  → three-dot ornament
*   - "diamond" → diamond SVG icon
*   - "flourish" → floral cross SVG icon
* @param {string} className
*/
function DecorativeDivider({ variant = "simple", className = "" }) {
	const ornamentStyle = {
		color: "var(--theme-ornament, #D4AF37)",
		opacity: "var(--theme-ornament-opacity, 0.6)"
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex items-center justify-center w-full gap-4 py-8 ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-[1px] flex-1",
				style: { background: `linear-gradient(to right, transparent, var(--theme-divider-line, rgba(212,175,55,0.3)))` }
			}),
			variant === "simple" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-[10px] tracking-widest font-serif font-light",
				style: ornamentStyle,
				children: "✧ ✧ ✧"
			}),
			variant === "diamond" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				className: "w-5 h-5",
				style: ornamentStyle,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
					d: "M12 2L2 12l10 10 10-10L12 2z",
					fill: "currentColor",
					fillOpacity: "0.1"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
					cx: "12",
					cy: "12",
					r: "2",
					fill: "currentColor"
				})]
			}),
			variant === "flourish" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
				className: "w-8 h-8",
				style: ornamentStyle,
				viewBox: "0 0 32 32",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M16 2C16 2 13 8 9 9C5 10 2 12 2 16C2 20 5 22 9 23C13 24 16 30 16 30C16 30 19 24 23 23C27 22 30 20 30 16C30 12 27 10 23 9C19 8 16 2 16 2Z",
						fill: "currentColor",
						fillOpacity: "0.05"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M16 8V24",
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						d: "M8 16H24",
						strokeLinecap: "round"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "16",
						cy: "16",
						r: "3",
						fill: "currentColor"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "h-[1px] flex-1",
				style: { background: `linear-gradient(to left, transparent, var(--theme-divider-line, rgba(212,175,55,0.3)))` }
			})
		]
	});
}
function AnimatedBackground({ variant = "glow", className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `absolute inset-0 z-0 pointer-events-none overflow-hidden ${className}`,
		children: [
			(variant === "glow" || variant === "sparkles") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-[#160a2b]/60 via-[#0B0B12] to-[#0d071a]/70" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					animate: {
						x: [
							0,
							20,
							-10,
							0
						],
						y: [
							0,
							-30,
							20,
							0
						]
					},
					transition: {
						duration: 20,
						repeat: Infinity,
						ease: "easeInOut"
					},
					className: "absolute -left-36 top-1/4 h-[30rem] w-[30rem] rounded-full bg-royal/10 blur-[130px] opacity-70"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
					animate: {
						x: [
							0,
							-25,
							15,
							0
						],
						y: [
							0,
							20,
							-25,
							0
						]
					},
					transition: {
						duration: 25,
						repeat: Infinity,
						ease: "easeInOut"
					},
					className: "absolute right-[-10rem] bottom-10 h-[30rem] w-[30rem] rounded-full bg-gold/5 blur-[120px]"
				})
			] }),
			variant === "sparkles" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "absolute inset-0",
				children: [
					{
						top: "10%",
						left: "15%",
						delay: .2
					},
					{
						top: "40%",
						left: "80%",
						delay: .8
					},
					{
						top: "70%",
						left: "25%",
						delay: 1.4
					},
					{
						top: "85%",
						left: "70%",
						delay: 2
					}
				].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.span, {
					initial: {
						opacity: 0,
						scale: .5
					},
					animate: {
						opacity: [
							0,
							.7,
							0
						],
						scale: [
							.5,
							1,
							.5
						]
					},
					transition: {
						duration: 4,
						repeat: Infinity,
						delay: s.delay,
						ease: "easeInOut"
					},
					className: "sparkle-dot",
					style: {
						top: s.top,
						left: s.left
					}
				}, i))
			}),
			variant === "minimal" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-transparent via-[#0B0B12]/80 to-[#0B0B12]" })
		]
	});
}
function RoyalWeddingTemplate({ eventDetails = {}, images = [], music, onRsvpClick }) {
	const formattedDate = eventDetails.date || "Date Unspecified";
	const formattedTime = eventDetails.time || "Time Unspecified";
	const namesText = (eventDetails.brideName && eventDetails.groomName ? `${eventDetails.brideName} & ${eventDetails.groomName}` : null) || eventDetails.names || eventDetails.celebrantName || eventDetails.eventTitle || "Elena Sophia & Julien Vance";
	const getMonogram = (str) => {
		if (!str) return "✧";
		const clean = str.replace(/ROYAL WEDDING|WEDDING|INVITATION/gi, "").trim();
		const parts = clean.split(/&|\+|\bAND\b/i).map((s) => s.trim());
		if (parts.length >= 2 && parts[0] && parts[1]) return `${parts[0].charAt(0).toUpperCase()} & ${parts[1].charAt(0).toUpperCase()}`;
		const words = clean.split(/\s+/).filter(Boolean);
		if (words.length >= 2) return `${words[0].charAt(0).toUpperCase()}&${words[words.length - 1].charAt(0).toUpperCase()}`;
		return clean.charAt(0).toUpperCase() || "✧";
	};
	const monogram = getMonogram(namesText);
	const musicUrl = typeof music === "string" ? music : music?.url;
	const coverProps = {
		theme: "royal",
		title: "YOU ARE CORDIALLY INVITED",
		names: namesText,
		subtitle: eventDetails.subtitle || "To celebrate our holy union & wedding ceremony"
	};
	const heroImage = images && images.length > 0 ? images[0] : null;
	const galleryImages = images && images.length > 1 ? images.slice(1) : images;
	const storyImages = images && images.length > 1 ? [images[1]] : images;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvitationWrapper, {
		musicUrl,
		coverProps,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative min-h-screen w-full overflow-hidden bg-gradient-to-b from-[#0F051C] via-[#080210] to-[#150426] text-[#FAF6F0] selection:bg-[#D4AF37]/30 selection:text-white py-6 sm:py-10 md:py-16 px-3 sm:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AnimatedBackground, { variant: "sparkles" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 pointer-events-none z-0 bg-[radial-gradient(circle_at_50%_25%,_rgba(212,175,55,0.11)_0%,_rgba(24,8,44,0.4)_45%,_rgba(6,2,12,0.98)_100%)]" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "fixed inset-3 md:inset-6 border border-[#D4AF37]/20 rounded-2xl md:rounded-3xl pointer-events-none z-30 shadow-[inset_0_0_80px_rgba(0,0,0,0.8)]" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					initial: {
						opacity: 0,
						y: 30
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						duration: 1,
						ease: [
							.16,
							1,
							.3,
							1
						]
					},
					className: "relative z-10 max-w-4xl mx-auto rounded-[2.5rem] sm:rounded-[3rem] md:rounded-[3.5rem] bg-gradient-to-b from-[#1A0B34]/95 via-[#130726]/95 to-[#0B0418]/95 border-2 border-[#D4AF37]/35 p-6 sm:p-12 md:p-18 shadow-[0_40px_120px_rgba(0,0,0,0.95),inset_0_1px_3px_rgba(212,175,55,0.2)] backdrop-blur-md overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-6 left-6 h-10 w-10 border-t-2 border-l-2 border-[#D4AF37]/60 rounded-tl-sm pointer-events-none" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-6 right-6 h-10 w-10 border-t-2 border-r-2 border-[#D4AF37]/60 rounded-tr-sm pointer-events-none" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-6 left-6 h-10 w-10 border-b-2 border-l-2 border-[#D4AF37]/60 rounded-bl-sm pointer-events-none" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute bottom-6 right-6 h-10 w-10 border-b-2 border-r-2 border-[#D4AF37]/60 rounded-br-sm pointer-events-none" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-4 sm:inset-6 border border-[#D4AF37]/20 rounded-[2rem] sm:rounded-[2.5rem] md:rounded-[3rem] pointer-events-none" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 opacity-[0.035] bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:14px_14px] pointer-events-none" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeProvider, {
							theme: royalTheme,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative z-10 space-y-16 sm:space-y-24 py-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col items-center gap-2 pt-4 text-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "h-14 w-14 rounded-full border-2 border-[#D4AF37]/50 flex items-center justify-center bg-[#D4AF37]/10 text-[#D4AF37] shadow-lg",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Crown, { size: 22 })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "font-serif text-xs tracking-[0.4em] text-[#D4AF37] font-bold uppercase mt-1",
												children: [
													"✦ ",
													monogram,
													" ✦"
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-px w-24 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent mt-2" })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroSection, {
										names: namesText,
										title: "ROYAL WEDDING",
										kicker: "THE HONOR OF YOUR PRESENCE IS REQUESTED",
										dateText: `${formattedDate} · ${formattedTime}`,
										bgImage: heroImage,
										variant: "royal"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecorativeDivider, {
										variant: "diamond",
										className: "max-w-xl mx-auto opacity-75"
									}),
									eventDetails.date && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CountdownSection, {
										targetDate: eventDetails.date,
										title: "THE MOMENT APPROACHES IN",
										variant: "tiles"
									}),
									eventDetails.quote ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuoteSection, {
										quote: eventDetails.quote,
										author: "OUR BLESSINGS",
										variant: "centered"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuoteSection, {
										quote: "Two lives, two hearts, joined together in friendship, united forever in love.",
										author: "THE ROYAL BLESSING",
										variant: "centered"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecorativeDivider, {
										variant: "flourish",
										className: "max-w-xl mx-auto opacity-75"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EventDetailsSection, {
										date: formattedDate,
										time: formattedTime,
										venue: eventDetails.venue || "Venue Address Unspecified",
										mapsUrl: eventDetails.mapsUrl,
										variant: "cards"
									}),
									eventDetails.venueDescription && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecorativeDivider, {
										variant: "simple",
										className: "max-w-xl mx-auto opacity-60"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VenueSection, {
										title: eventDetails.venueName || "The Grand Sanctuary",
										description: eventDetails.venueDescription,
										address: eventDetails.venue,
										images,
										variant: "image-left"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecorativeDivider, {
										variant: "simple",
										className: "max-w-xl mx-auto opacity-60"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StorySection, {
										title: "Our Wedding Story",
										paragraphs: ["Love is patient, love is kind. It does not envy, it does not boast, it is not proud. It always protects, always trusts, always hopes, always perseveres.", "Under the golden light of this beautiful sanctuary, we invite you to join us in celebrating our eternal union, as two lives merge into one beautiful story."],
										images: storyImages,
										variant: "image-right"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecorativeDivider, {
										variant: "diamond",
										className: "max-w-xl mx-auto opacity-75"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TimelineSection, {
										events: [
											{
												time: "05:00 PM",
												title: "Welcoming Reception",
												description: "Arrival of guests, welcome cocktails, and visual harp string music."
											},
											{
												time: "06:00 PM",
												title: "Sacred Ceremony",
												description: "Holy vows exchanges and blessing ritual proceedings."
											},
											{
												time: "07:30 PM",
												title: "Cocktail Reception",
												description: "Champagne service, high-end appetizers, and greetings."
											},
											{
												time: "09:00 PM",
												title: "Dinner & Dance Gala",
												description: "Sit-down fine dining experience followed by live orchestra dance opening."
											}
										],
										variant: "vertical"
									}),
									galleryImages.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecorativeDivider, {
										variant: "flourish",
										className: "max-w-xl mx-auto opacity-75"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GallerySection, {
										images: galleryImages,
										variant: "grid"
									})] }),
									eventDetails.dressCode && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecorativeDivider, {
										variant: "diamond",
										className: "max-w-xl mx-auto opacity-75"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DressCodeSection, {
										title: "Attire Requirements",
										guidelines: eventDetails.dressCode,
										variant: "swatches"
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DecorativeDivider, {
										variant: "simple",
										className: "max-w-xl mx-auto opacity-60"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTASection, {
										title: "Will You Attend?",
										description: "Kindly RSVP to confirm your seat. We look forward to sharing this magical union with you.",
										buttonText: "Confirm Attendance",
										onAction: onRsvpClick,
										variant: "card"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FooterSection, {
										text: "Designed by Premier Invites Studio · All Rights Reserved",
										variant: "full"
									})
								]
							})
						})
					]
				})
			]
		})
	});
}
var templateRegistry = {
	"royal-wedding": RoyalWeddingTemplate,
	"wedding_aurelia": RoyalWeddingTemplate
};
//#endregion
export { templateRegistry as n, RoyalWeddingTemplate as t };
