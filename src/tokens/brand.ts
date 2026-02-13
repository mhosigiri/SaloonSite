/* ==========================================================================
   BRAND TOKENS — TypeScript Definitions
   ==========================================================================
   Typed constants that mirror the CSS custom properties in brand.css.
   Use these when you need token values in JS/TS (inline styles, dynamic
   theming, calculations) or for type-safe autocomplete.
   ========================================================================== */

// ---------------------------------------------------------------------------
// Colors
// ---------------------------------------------------------------------------
export const brandColor = {
  burgundy900: "#6b0606",
  bronze600: "#955d34",
  tan300: "#dfbfa8",
  cream100: "#f3e2d5",
  white: "#ffffff",
  black: "#000000",
} as const;

export type BrandColor = keyof typeof brandColor;

// ---------------------------------------------------------------------------
// Font Families
// ---------------------------------------------------------------------------
export const brandFontFamily = {
  display: '"Imperial Script", cursive',
  heading: '"Abhaya Libre", serif',
  body: '"Inter", sans-serif',
  caption: '"Poppins", sans-serif',
} as const;

export type BrandFontFamily = keyof typeof brandFontFamily;

// ---------------------------------------------------------------------------
// Font Sizes (rem)
// ---------------------------------------------------------------------------
export const brandFontSize = {
  "2xs": "0.46rem",
  sm: "1rem",
  md: "1.25rem",
  lg: "1.75rem",
  xl: "3.125rem",
  "2xl": "6.25rem",
} as const;

export type BrandFontSize = keyof typeof brandFontSize;

// ---------------------------------------------------------------------------
// Font Weights
// ---------------------------------------------------------------------------
export const brandFontWeight = {
  regular: 400,
  medium: 500,
  bold: 700,
} as const;

export type BrandFontWeight = keyof typeof brandFontWeight;

// ---------------------------------------------------------------------------
// Line Heights
// ---------------------------------------------------------------------------
export const brandLineHeight = {
  tight: 1.1,
  snug: 1.18,
  normal: 1.21,
  relaxed: 1.43,
  caption: 1.5,
} as const;

export type BrandLineHeight = keyof typeof brandLineHeight;

// ---------------------------------------------------------------------------
// Spacing (rem)
// ---------------------------------------------------------------------------
export const brandSpacing = {
  1: "0.625rem",
  2: "0.75rem",
  3: "1rem",
  4: "1.25rem",
  5: "1.5rem",
  6: "1.75rem",
  7: "2.5rem",
  8: "3.75rem",
  9: "4.5rem",
  10: "5rem",
  11: "7.5rem",
} as const;

export type BrandSpacing = keyof typeof brandSpacing;

// ---------------------------------------------------------------------------
// Border Widths
// ---------------------------------------------------------------------------
export const brandBorderWidth = {
  sm: "1px",
  md: "2px",
  lg: "10px",
} as const;

export type BrandBorderWidth = keyof typeof brandBorderWidth;

// ---------------------------------------------------------------------------
// Shadows
// ---------------------------------------------------------------------------
export const brandShadow = {
  sm: "0 6px 10px rgba(223, 191, 168, 0.1)",
} as const;

export type BrandShadow = keyof typeof brandShadow;

// ---------------------------------------------------------------------------
// Layout Grid
// ---------------------------------------------------------------------------
export const brandGrid = {
  columns: 12,
  gutter: "1.5rem",
  margin: "4.5rem",
  maxWidth: "90rem",
} as const;
