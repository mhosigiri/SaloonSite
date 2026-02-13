/* ==========================================================================
   Design Tokens — Public API
   ==========================================================================
   Single entry point for all token exports.
   Import the CSS cascade and re-export every TS token object/type.
   ========================================================================== */

// CSS cascade (brand → alias → mapped)
import "./index.css";

// --- Brand (Primitives) ---------------------------------------------------
export {
  brandColor,
  brandFontFamily,
  brandFontSize,
  brandFontWeight,
  brandLineHeight,
  brandSpacing,
  brandBorderWidth,
  brandShadow,
  brandGrid,
} from "./brand";

export type {
  BrandColor,
  BrandFontFamily,
  BrandFontSize,
  BrandFontWeight,
  BrandLineHeight,
  BrandSpacing,
  BrandBorderWidth,
  BrandShadow,
} from "./brand";

// --- Alias (Semantic) -----------------------------------------------------
export {
  aliasColorText,
  aliasColorBg,
  aliasColorIcon,
  aliasColorBorder,
  aliasTypography,
  aliasSpacing,
  aliasEffect,
  aliasBorder,
} from "./alias";

export type {
  AliasColorText,
  AliasColorBg,
  AliasColorIcon,
  AliasColorBorder,
  AliasTypographyStyle,
  AliasSpacing,
} from "./alias";

// --- Mapped (Component-Level) ---------------------------------------------
export {
  bannerTokens,
  headerTokens,
  logoTokens,
  sectionTokens,
  cardTokens,
  priceListTokens,
  testimonialTokens,
  ctaTokens,
  footerTokens,
  instagramTokens,
} from "./mapped";
