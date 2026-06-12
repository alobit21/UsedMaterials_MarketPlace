import type { CSSProperties } from "react";

export const tokens = {
  primary: "#0066cc",
  primaryFocus: "#0071e3",
  primaryOnDark: "#2997ff",
  ink: "#1d1d1f",
  inkMuted80: "#333333",
  inkMuted48: "#7a7a7a",
  dividerSoft: "#f0f0f0",
  hairline: "#e0e0e0",
  canvas: "#ffffff",
  canvasParchment: "#f5f5f7",
  surfacePearl: "#fafafc",
  surfaceTile1: "#272729",
  surfaceTile2: "#2a2a2c",
  surfaceBlack: "#000000",
  onDark: "#ffffff",
  bodyMuted: "#cccccc",
} as const;

export const fadeBase: CSSProperties = {
  opacity: 0,
  transform: "translateY(24px)",
  transition: "opacity 0.6s ease, transform 0.6s ease",
};

export const fontDisplay: CSSProperties = {
  fontFamily: '"SF Pro Display", system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
};

export const fontText: CSSProperties = {
  fontFamily: '"SF Pro Text", system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
};
