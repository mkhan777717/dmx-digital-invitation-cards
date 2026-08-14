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
import React, { createContext, useContext } from "react";
import { baseTheme, themeToVars } from "./baseTheme";

// ── Context ──────────────────────────────────────────────────────────────────
const ThemeContext = createContext(baseTheme);

/**
 * useTheme()
 * Returns the active theme object for logic-level decisions in components.
 * Falls back to baseTheme when used outside a ThemeProvider.
 */
export function useTheme() {
  return useContext(ThemeContext);
}

// ── Provider ──────────────────────────────────────────────────────────────────
/**
 * ThemeProvider
 *
 * @param {object} theme    - Theme object (royalTheme, minimalTheme, etc.)
 * @param {string} className - Optional extra class on the wrapper div
 * @param {React.ReactNode} children
 */
export function ThemeProvider({ theme = baseTheme, className = "", children }) {
  // Merge provided theme over base so partial theme objects work correctly
  const resolved = { ...baseTheme, ...theme };
  const cssVars = themeToVars(resolved);

  return (
    <ThemeContext.Provider value={resolved}>
      <div
        data-theme={resolved.id || "base"}
        style={cssVars}
        className={className}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
