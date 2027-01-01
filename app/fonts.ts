import localFont from "next/font/local";
/**
 * Body / UI font — Inter (declared via @font-face in globals.css from assets).
 * Exposes `--font-body` CSS variable.
 */
export const fontBody = {
  variable: "font-body",
  className: "font-body",
};

/**
 * Display / heading font — Cabinet Grotesk (self-hosted from the legacy export;
 * not available on Google Fonts). Variable face covers 400–700, with static
 * fallbacks. Exposes `--font-display`.
 */
export const fontDisplay = localFont({
  src: [
    {
      path: "../fonts/CabinetGrotesk-Variable.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "../fonts/CabinetGrotesk-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/CabinetGrotesk-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../fonts/CabinetGrotesk-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-display",
  fallback: ["system-ui", "Segoe UI", "Arial", "sans-serif"],
});
