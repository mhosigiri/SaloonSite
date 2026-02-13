/* ==========================================================================
   MAPPED TOKENS — TypeScript Definitions
   ==========================================================================
   Component-level token contracts. Each object represents the full set of
   CSS variable references a component needs. Use these in inline styles
   or as a reference when building component CSS modules.
   ========================================================================== */

// ---------------------------------------------------------------------------
// Banner
// ---------------------------------------------------------------------------
export const bannerTokens = {
  bg: "var(--banner-bg)",
  color: "var(--banner-color)",
  fontFamily: "var(--banner-font-family)",
  fontWeight: "var(--banner-font-weight)",
  fontSize: "var(--banner-font-size)",
  lineHeight: "var(--banner-line-height)",
  textTransform: "var(--banner-text-transform)",
  letterSpacing: "var(--banner-letter-spacing)",
  paddingX: "var(--banner-padding-x)",
  paddingY: "var(--banner-padding-y)",
  iconColor: "var(--banner-icon-color)",
} as const;

// ---------------------------------------------------------------------------
// Header
// ---------------------------------------------------------------------------
export const headerTokens = {
  bg: "var(--header-bg)",
  paddingX: "var(--header-padding-x)",
  paddingY: "var(--header-padding-y)",
  iconColor: "var(--header-icon-color)",
  nav: {
    fontFamily: "var(--header-nav-font-family)",
    fontWeight: "var(--header-nav-font-weight)",
    fontSize: "var(--header-nav-font-size)",
    color: "var(--header-nav-color)",
    gap: "var(--header-nav-gap)",
  },
  socialGap: "var(--header-social-gap)",
} as const;

// ---------------------------------------------------------------------------
// Logo
// ---------------------------------------------------------------------------
export const logoTokens = {
  fontFamily: "var(--logo-font-family)",
  fontWeight: "var(--logo-font-weight)",
  fontSize: "var(--logo-font-size)",
  lineHeight: "var(--logo-line-height)",
  color: "var(--logo-color)",
} as const;

// ---------------------------------------------------------------------------
// Section
// ---------------------------------------------------------------------------
export const sectionTokens = {
  bg: "var(--section-bg)",
  bgAlt: "var(--section-bg-alt)",
  paddingX: "var(--section-padding-x)",
  paddingY: "var(--section-padding-y)",
  contentGap: "var(--section-content-gap)",
  textGap: "var(--section-text-gap)",
  heading: {
    fontFamily: "var(--section-heading-font-family)",
    fontWeight: "var(--section-heading-font-weight)",
    fontSize: "var(--section-heading-font-size)",
    lineHeight: "var(--section-heading-line-height)",
    color: "var(--section-heading-color)",
  },
  subheading: {
    fontFamily: "var(--section-subheading-font-family)",
    fontWeight: "var(--section-subheading-font-weight)",
    fontSize: "var(--section-subheading-font-size)",
    lineHeight: "var(--section-subheading-line-height)",
    color: "var(--section-subheading-color)",
  },
  body: {
    fontFamily: "var(--section-body-font-family)",
    fontWeight: "var(--section-body-font-weight)",
    fontSize: "var(--section-body-font-size)",
    lineHeight: "var(--section-body-line-height)",
    color: "var(--section-body-color)",
  },
} as const;

// ---------------------------------------------------------------------------
// Card
// ---------------------------------------------------------------------------
export const cardTokens = {
  bg: "var(--card-bg)",
  shadow: "var(--card-shadow)",
  borderColor: "var(--card-border-color)",
  borderWidth: "var(--card-border-width)",
  gap: "var(--card-gap)",
  padding: "var(--card-padding)",
  title: {
    fontFamily: "var(--card-title-font-family)",
    fontWeight: "var(--card-title-font-weight)",
    fontSize: "var(--card-title-font-size)",
    lineHeight: "var(--card-title-line-height)",
    color: "var(--card-title-color)",
  },
  body: {
    fontFamily: "var(--card-body-font-family)",
    fontWeight: "var(--card-body-font-weight)",
    fontSize: "var(--card-body-font-size)",
    lineHeight: "var(--card-body-line-height)",
    color: "var(--card-body-color)",
  },
} as const;

// ---------------------------------------------------------------------------
// Price List
// ---------------------------------------------------------------------------
export const priceListTokens = {
  borderColor: "var(--price-list-border-color)",
  borderWidth: "var(--price-list-border-width)",
  gap: "var(--price-list-gap)",
  heading: {
    fontFamily: "var(--price-list-heading-font-family)",
    fontWeight: "var(--price-list-heading-font-weight)",
    fontSize: "var(--price-list-heading-font-size)",
    lineHeight: "var(--price-list-heading-line-height)",
    color: "var(--price-list-heading-color)",
  },
  item: {
    fontFamily: "var(--price-list-item-font-family)",
    fontWeight: "var(--price-list-item-font-weight)",
    fontSize: "var(--price-list-item-font-size)",
    color: "var(--price-list-item-color)",
  },
  linkColor: "var(--price-list-link-color)",
} as const;

// ---------------------------------------------------------------------------
// Testimonial
// ---------------------------------------------------------------------------
export const testimonialTokens = {
  bg: "var(--testimonial-bg)",
  card: {
    bg: "var(--testimonial-card-bg)",
    shadow: "var(--testimonial-card-shadow)",
    borderColor: "var(--testimonial-card-border-color)",
    borderWidth: "var(--testimonial-card-border-width)",
  },
  quoteColor: "var(--testimonial-quote-color)",
  body: {
    color: "var(--testimonial-body-color)",
    fontFamily: "var(--testimonial-body-font-family)",
    fontSize: "var(--testimonial-body-font-size)",
  },
  author: {
    fontFamily: "var(--testimonial-author-font-family)",
    fontWeight: "var(--testimonial-author-font-weight)",
    fontSize: "var(--testimonial-author-font-size)",
  },
} as const;

// ---------------------------------------------------------------------------
// CTA Button
// ---------------------------------------------------------------------------
export const ctaTokens = {
  bg: "var(--cta-bg)",
  color: "var(--cta-color)",
  fontFamily: "var(--cta-font-family)",
  fontWeight: "var(--cta-font-weight)",
  fontSize: "var(--cta-font-size)",
  lineHeight: "var(--cta-line-height)",
  textTransform: "var(--cta-text-transform)",
  paddingX: "var(--cta-padding-x)",
  paddingY: "var(--cta-padding-y)",
} as const;

// ---------------------------------------------------------------------------
// Footer
// ---------------------------------------------------------------------------
export const footerTokens = {
  bg: "var(--footer-bg)",
  paddingX: "var(--footer-padding-x)",
  paddingTop: "var(--footer-padding-top)",
  paddingBottom: "var(--footer-padding-bottom)",
  heading: {
    fontFamily: "var(--footer-heading-font-family)",
    fontWeight: "var(--footer-heading-font-weight)",
    color: "var(--footer-heading-color)",
  },
  body: {
    fontFamily: "var(--footer-body-font-family)",
    fontSize: "var(--footer-body-font-size)",
    color: "var(--footer-body-color)",
  },
  iconColor: "var(--footer-icon-color)",
  mutedColor: "var(--footer-muted-color)",
  gap: "var(--footer-gap)",
} as const;

// ---------------------------------------------------------------------------
// Instagram Grid
// ---------------------------------------------------------------------------
export const instagramTokens = {
  gap: "var(--instagram-gap)",
  itemSize: "var(--instagram-item-size)",
} as const;
