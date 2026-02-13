/* ==========================================================================
   ALIAS TOKENS — TypeScript Definitions
   ==========================================================================
   Semantic token references for use in JS/TS. Each value is a CSS var()
   reference so it resolves at runtime through the cascade:
   brand.css → alias.css
   ========================================================================== */

// ---------------------------------------------------------------------------
// Text Colors
// ---------------------------------------------------------------------------
export const aliasColorText = {
  primary: "var(--alias-color-text-primary)",
  secondary: "var(--alias-color-text-secondary)",
  accent: "var(--alias-color-text-accent)",
  link: "var(--alias-color-text-link)",
  onDark: "var(--alias-color-text-on-dark)",
  onDarkMuted: "var(--alias-color-text-on-dark-muted)",
} as const;

export type AliasColorText = keyof typeof aliasColorText;

// ---------------------------------------------------------------------------
// Background Colors
// ---------------------------------------------------------------------------
export const aliasColorBg = {
  primary: "var(--alias-color-bg-primary)",
  secondary: "var(--alias-color-bg-secondary)",
  accent: "var(--alias-color-bg-accent)",
  footer: "var(--alias-color-bg-footer)",
  page: "var(--alias-color-bg-page)",
} as const;

export type AliasColorBg = keyof typeof aliasColorBg;

// ---------------------------------------------------------------------------
// Icon Colors
// ---------------------------------------------------------------------------
export const aliasColorIcon = {
  default: "var(--alias-color-icon-default)",
  accent: "var(--alias-color-icon-accent)",
  onDark: "var(--alias-color-icon-on-dark)",
} as const;

export type AliasColorIcon = keyof typeof aliasColorIcon;

// ---------------------------------------------------------------------------
// Border Colors
// ---------------------------------------------------------------------------
export const aliasColorBorder = {
  default: "var(--alias-color-border-default)",
  accent: "var(--alias-color-border-accent)",
} as const;

export type AliasColorBorder = keyof typeof aliasColorBorder;

// ---------------------------------------------------------------------------
// Typography Composites
// Each entry groups the four properties needed to apply a type style.
// ---------------------------------------------------------------------------
export const aliasTypography = {
  display: {
    fontFamily: "var(--alias-typography-display-family)",
    fontWeight: "var(--alias-typography-display-weight)",
    fontSize: "var(--alias-typography-display-size)",
    lineHeight: "var(--alias-typography-display-line-height)",
  },
  h1: {
    fontFamily: "var(--alias-typography-h1-family)",
    fontWeight: "var(--alias-typography-h1-weight)",
    fontSize: "var(--alias-typography-h1-size)",
    lineHeight: "var(--alias-typography-h1-line-height)",
  },
  h2: {
    fontFamily: "var(--alias-typography-h2-family)",
    fontWeight: "var(--alias-typography-h2-weight)",
    fontSize: "var(--alias-typography-h2-size)",
    lineHeight: "var(--alias-typography-h2-line-height)",
  },
  h3: {
    fontFamily: "var(--alias-typography-h3-family)",
    fontWeight: "var(--alias-typography-h3-weight)",
    fontSize: "var(--alias-typography-h3-size)",
    lineHeight: "var(--alias-typography-h3-line-height)",
  },
  body: {
    fontFamily: "var(--alias-typography-body-family)",
    fontWeight: "var(--alias-typography-body-weight)",
    fontSize: "var(--alias-typography-body-size)",
    lineHeight: "var(--alias-typography-body-line-height)",
  },
  bodyMedium: {
    fontFamily: "var(--alias-typography-body-medium-family)",
    fontWeight: "var(--alias-typography-body-medium-weight)",
    fontSize: "var(--alias-typography-body-medium-size)",
    lineHeight: "var(--alias-typography-body-medium-line-height)",
  },
  caption: {
    fontFamily: "var(--alias-typography-caption-family)",
    fontWeight: "var(--alias-typography-caption-weight)",
    fontSize: "var(--alias-typography-caption-size)",
    lineHeight: "var(--alias-typography-caption-line-height)",
  },
} as const;

export type AliasTypographyStyle = keyof typeof aliasTypography;

// ---------------------------------------------------------------------------
// Spacing
// ---------------------------------------------------------------------------
export const aliasSpacing = {
  sectionX: "var(--alias-spacing-section-x)",
  sectionY: "var(--alias-spacing-section-y)",
  contentGap: "var(--alias-spacing-content-gap)",
  cardGap: "var(--alias-spacing-card-gap)",
  textGap: "var(--alias-spacing-text-gap)",
  elementGap: "var(--alias-spacing-element-gap)",
  iconGap: "var(--alias-spacing-icon-gap)",
  inlineXs: "var(--alias-spacing-inline-xs)",
} as const;

export type AliasSpacing = keyof typeof aliasSpacing;

// ---------------------------------------------------------------------------
// Effects
// ---------------------------------------------------------------------------
export const aliasEffect = {
  cardShadow: "var(--alias-shadow-card)",
} as const;

// ---------------------------------------------------------------------------
// Border
// ---------------------------------------------------------------------------
export const aliasBorder = {
  widthDefault: "var(--alias-border-width-default)",
  widthDecorative: "var(--alias-border-width-decorative)",
} as const;
