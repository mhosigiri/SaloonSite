# Beauty Salon — Design Token Structure

> **Source:** [Beauty Salon Figma Template (Community)](https://www.figma.com/design/yWOXFbh03ZyfTEvIpFWBcH/Beauty-Salon-Figma-Template--Community-?node-id=0-1&p=f&t=Hg4gfkQjeQVvtCCh-0)
>
> **Date extracted:** 2026-02-12
>
> **Pages in file:** Homepage, Services, About Us, Contact Us

---

## Important Note on Figma Variables

After a thorough inspection of every node in the file via the Figma REST API, **no Figma Variables or Variable Collections** were found. The file does not use `boundVariables` on any node, and no published variable collections are present. All design values (colors, typography, spacing) are applied as **hardcoded inline values** directly on layers.

This means there are no existing brand, alias, or mapped collections to inspect directly. However, the file does use a highly **consistent set of design values** that form a clear implicit token system. Below is the full extraction and a recommended variable collection architecture.

---

## 1. Color Palette (Extracted)

### Core Colors

| Token Name (recommended) | Hex       | RGB                  | Usage Count | Usage Context                              |
|--------------------------|-----------|----------------------|-------------|--------------------------------------------|
| **Burgundy (Primary)**   | `#6B0606` | `rgb(107, 6, 6)`    | 24          | Banner bg, CTA buttons, headings, icons    |
| **Bronze (Secondary)**   | `#955D34` | `rgb(149, 93, 52)`  | 35          | Icons (social, UI vectors), accents        |
| **Tan (Accent)**         | `#DFBFA8` | `rgb(223, 191, 168)`| 4           | Footer bg, borders, stroke accents         |
| **Cream (Surface)**      | `#F3E2D5` | `rgb(243, 226, 213)`| 7           | Section backgrounds, testimonials bg       |
| **White**                | `#FFFFFF` | `rgb(255, 255, 255)`| 12          | Page bg, text-on-dark, card backgrounds    |
| **Black**                | `#000000` | `rgb(0, 0, 0)`      | 3+          | Body text, contact info                    |

### Opacity Variants

| Color   | Opacity | Usage Count | Context                                    |
|---------|---------|-------------|--------------------------------------------|
| Black   | 50%     | 12          | Body/paragraph text, subtitles             |
| Black   | 10%     | 1           | Banner overlay                             |
| White   | 50%     | 4           | Footer copyright text                      |
| Burgundy| 3%      | 2           | Subtle vector icon tints                   |

---

## 2. Typography

### Font Families

| Font Family         | Role                          |
|---------------------|-------------------------------|
| **Imperial Script** | Logo / brand display          |
| **Abhaya Libre**    | Section headings (serif)      |
| **Inter**           | Body text, UI text (sans)     |
| **Poppins**         | Small labels / tags           |

### Type Scale

| Style Name (recommended) | Font Family        | Weight | Size    | Line Height | Text Case | Usage                          |
|--------------------------|--------------------|--------|---------|-------------|-----------|--------------------------------|
| **Display / Logo**       | Imperial Script    | 400    | 100px   | 121px       | Original  | Main logo "Beauty Salon"       |
| **Heading 1**            | Abhaya Libre       | 700    | 50px    | ~59px       | Original  | Section titles                 |
| **Heading 2**            | Inter              | 400    | 28px    | 40px        | Original  | Sub-section headings           |
| **Heading 3**            | Abhaya Libre Medium| 500    | 20px    | 22px        | Original  | Card titles, service names     |
| **Body**                 | Inter              | 400    | 16px    | ~19px       | Original  | Paragraphs, descriptions       |
| **Body Medium**          | Inter              | 500    | 16px    | ~19px       | Uppercase | Banner text, nav links, CTAs   |
| **Caption**              | Poppins            | 400    | ~7.4px  | ~11px       | Uppercase | Small labels (payment icons)   |

### Font Weights Used

- 400 (Regular)
- 500 (Medium)
- 700 (Bold)

---

## 3. Spacing Scale

### Core Spacing Values (sorted, deduplicated)

| Token          | Value  | Context                                     |
|----------------|--------|---------------------------------------------|
| `spacing-xs`   | 10px   | Icon frames, small internal padding         |
| `spacing-sm`   | 12px   | Icon gaps (social icons)                    |
| `spacing-md`   | 16px   | Text spacing, internal element gaps         |
| `spacing-lg`   | 20px   | Vertical gaps between text blocks           |
| `spacing-xl`   | 24px   | Card gaps, section text spacing, gutters    |
| `spacing-2xl`  | 28px   | Footer internal spacing                     |
| `spacing-3xl`  | 40px   | Section content-to-cards gap                |
| `spacing-4xl`  | 60px   | Section padding (top/bottom)                |
| `spacing-5xl`  | 72px   | Page horizontal margins                     |
| `spacing-6xl`  | 80px   | Footer top padding                          |
| `spacing-7xl`  | 120px  | Large section separators                    |

### Additional spacing values found (non-standard / one-off)

14px, 19px, 39px, 110px, 111px, 112px, 128px, 142px, 144px, 160px, 182px, 283px, 371px, 386px, 620px, 4909px

> Many of these are auto-calculated from `SPACE_BETWEEN` layout or specific visual compositions and would not typically be tokenized.

---

## 4. Layout Grid

All four pages use the **same 12-column grid**:

| Property     | Value |
|--------------|-------|
| Columns      | 12    |
| Gutter       | 24px  |
| Margin       | 72px  |
| Column width | 86px  |
| Total width  | 1440px|

---

## 5. Effects

### Shadows

| Token (recommended)    | Type         | Color    | Opacity | Offset   | Blur |
|------------------------|--------------|----------|---------|----------|------|
| `shadow-card`          | Drop Shadow  | `#DFBFA8`| 10%     | (0, 6)   | 10px |

### Stroke Weights

- 1px (default borders)
- 2px (emphasis borders)
- 10px (decorative left/top accent borders on cards)

---

## 6. Components

| Component Name | ID    | Description                       |
|----------------|-------|-----------------------------------|
| **Price list** | `1:2` | Treatment pricing card with items |
| **Card**       | `1:19`| Product/shop card with image      |
| **Card1**      | `1:52`| Service card variant              |

---

## 7. Recommended Variable Collection Architecture

Since the file lacks formal Figma Variables, below is a recommended **3-tier variable collection** structure that maps the extracted tokens into a brand/alias/mapped pattern.

### Collection 1: Brand (Primitives)

> Raw design values. These never appear directly on components — only referenced by aliases.

```
brand/
├── color/
│   ├── burgundy-900        → #6B0606
│   ├── bronze-600          → #955D34
│   ├── tan-300             → #DFBFA8
│   ├── cream-100           → #F3E2D5
│   ├── white               → #FFFFFF
│   └── black               → #000000
│
├── font-family/
│   ├── display             → "Imperial Script"
│   ├── heading             → "Abhaya Libre"
│   ├── body                → "Inter"
│   └── caption             → "Poppins"
│
├── font-size/
│   ├── 2xs                 → 7.375px
│   ├── sm                  → 16px
│   ├── md                  → 20px
│   ├── lg                  → 28px
│   ├── xl                  → 50px
│   └── 2xl                 → 100px
│
├── font-weight/
│   ├── regular             → 400
│   ├── medium              → 500
│   └── bold                → 700
│
├── spacing/
│   ├── 1  (4px base × 2.5) → 10px
│   ├── 2                   → 12px
│   ├── 3                   → 16px
│   ├── 4                   → 20px
│   ├── 5                   → 24px
│   ├── 6                   → 28px
│   ├── 7                   → 40px
│   ├── 8                   → 60px
│   ├── 9                   → 72px
│   └── 10                  → 80px
│
└── shadow/
    └── card                → 0 6px 10px rgba(223,191,168,0.1)
```

### Collection 2: Alias (Semantic)

> Purpose-driven references to brand primitives. Describes *what* the token is for.

```
alias/
├── color/
│   ├── text/
│   │   ├── primary         → {brand/color/black} @ 100%
│   │   ├── secondary       → {brand/color/black} @ 50%
│   │   ├── on-dark         → {brand/color/white} @ 100%
│   │   ├── on-dark-muted   → {brand/color/white} @ 50%
│   │   ├── accent          → {brand/color/burgundy-900}
│   │   └── link            → {brand/color/burgundy-900}
│   │
│   ├── bg/
│   │   ├── primary         → {brand/color/white}
│   │   ├── secondary       → {brand/color/cream-100}
│   │   ├── accent          → {brand/color/burgundy-900}
│   │   └── footer          → {brand/color/tan-300}
│   │
│   ├── icon/
│   │   ├── default         → {brand/color/bronze-600}
│   │   ├── on-dark         → {brand/color/white}
│   │   └── accent          → {brand/color/burgundy-900}
│   │
│   └── border/
│       ├── default         → {brand/color/tan-300}
│       └── accent          → {brand/color/tan-300}
│
├── typography/
│   ├── display             → {brand/font-family/display} / {brand/font-weight/regular} / {brand/font-size/2xl}
│   ├── heading-1           → {brand/font-family/heading} / {brand/font-weight/bold} / {brand/font-size/xl}
│   ├── heading-2           → {brand/font-family/body} / {brand/font-weight/regular} / {brand/font-size/lg}
│   ├── heading-3           → {brand/font-family/heading} / {brand/font-weight/medium} / {brand/font-size/md}
│   ├── body                → {brand/font-family/body} / {brand/font-weight/regular} / {brand/font-size/sm}
│   ├── body-medium         → {brand/font-family/body} / {brand/font-weight/medium} / {brand/font-size/sm}
│   └── caption             → {brand/font-family/caption} / {brand/font-weight/regular} / {brand/font-size/2xs}
│
├── spacing/
│   ├── section-padding-x   → {brand/spacing/9}     (72px)
│   ├── section-padding-y   → {brand/spacing/8}     (60px)
│   ├── content-gap         → {brand/spacing/7}     (40px)
│   ├── card-gap            → {brand/spacing/5}     (24px)
│   ├── text-gap            → {brand/spacing/4}     (20px)
│   ├── element-gap         → {brand/spacing/3}     (16px)
│   └── icon-gap            → {brand/spacing/2}     (12px)
│
└── effect/
    └── card-shadow          → {brand/shadow/card}
```

### Collection 3: Mapped (Component-Level)

> Binds semantic aliases to specific component properties. This is what gets applied to actual Figma layers.

```
mapped/
├── banner/
│   ├── bg-color            → {alias/color/bg/accent}
│   ├── text-color          → {alias/color/text/on-dark}
│   └── text-style          → {alias/typography/body-medium} + UPPERCASE
│
├── header/
│   ├── bg-color            → {alias/color/bg/primary}
│   ├── icon-color          → {alias/color/icon/default}
│   ├── nav-text-color      → {alias/color/text/primary}
│   └── padding-x           → {alias/spacing/section-padding-x}
│
├── hero/
│   ├── title-color         → {alias/color/text/accent}
│   └── title-style         → {alias/typography/display}
│
├── section/
│   ├── bg-color-default    → {alias/color/bg/primary}
│   ├── bg-color-alt        → {alias/color/bg/secondary}
│   ├── heading-color       → {alias/color/text/accent}
│   ├── heading-style       → {alias/typography/heading-1}
│   ├── body-color          → {alias/color/text/secondary}
│   ├── body-style          → {alias/typography/body}
│   ├── padding-x           → {alias/spacing/section-padding-x}
│   └── padding-y           → {alias/spacing/section-padding-y}
│
├── card/
│   ├── bg-color            → {alias/color/bg/primary}
│   ├── border-color        → {alias/color/border/accent}
│   ├── border-width        → 10px (left/top decorative)
│   ├── shadow              → {alias/effect/card-shadow}
│   ├── title-color         → {alias/color/text/accent}
│   ├── title-style         → {alias/typography/heading-3}
│   ├── body-color          → {alias/color/text/secondary}
│   └── body-style          → {alias/typography/body}
│
├── testimonial/
│   ├── bg-color            → {alias/color/bg/secondary}
│   ├── quote-color         → {alias/color/text/accent}
│   └── card-shadow         → {alias/effect/card-shadow}
│
├── footer/
│   ├── bg-color            → {alias/color/bg/footer}
│   ├── text-color          → {alias/color/text/primary}
│   ├── muted-text-color    → {alias/color/text/on-dark-muted}
│   └── icon-color          → {alias/color/icon/default}
│
└── cta-button/
    ├── bg-color            → {alias/color/bg/accent}
    ├── text-color          → {alias/color/text/on-dark}
    └── text-style          → {alias/typography/body-medium}
```

---

## 8. Connection Flow Between Collections

```
┌─────────────────────┐     ┌──────────────────────┐     ┌──────────────────────────┐
│   BRAND (Primitives)│     │   ALIAS (Semantic)   │     │   MAPPED (Component)     │
│                     │     │                      │     │                          │
│  burgundy-900 ──────┼────►│  text/accent ────────┼────►│  section/heading-color   │
│  #6B0606            │     │  bg/accent           │────►│  banner/bg-color         │
│                     │     │  icon/accent         │────►│  cta-button/bg-color     │
│                     │     │                      │     │                          │
│  bronze-600 ────────┼────►│  icon/default ───────┼────►│  header/icon-color       │
│  #955D34            │     │                      │     │  footer/icon-color       │
│                     │     │                      │     │                          │
│  tan-300 ───────────┼────►│  bg/footer ──────────┼────►│  footer/bg-color         │
│  #DFBFA8            │     │  border/default      │────►│  card/border-color       │
│                     │     │                      │     │                          │
│  cream-100 ─────────┼────►│  bg/secondary ───────┼────►│  section/bg-color-alt    │
│  #F3E2D5            │     │                      │     │  testimonial/bg-color    │
│                     │     │                      │     │                          │
│  black ─────────────┼────►│  text/primary (100%) │────►│  header/nav-text-color   │
│  #000000            │     │  text/secondary (50%)│────►│  section/body-color      │
│                     │     │                      │     │  card/body-color         │
│                     │     │                      │     │                          │
│  white ─────────────┼────►│  bg/primary ─────────┼────►│  section/bg-color-default│
│  #FFFFFF            │     │  text/on-dark        │────►│  banner/text-color       │
│                     │     │  text/on-dark-muted  │────►│  footer/muted-text-color │
└─────────────────────┘     └──────────────────────┘     └──────────────────────────┘
```

---

## 9. Implementation Notes

1. **No existing variables** — The file uses hardcoded values. To implement this token system, all colors/fonts/spacing would need to be converted from inline values to variable references.

2. **Opacity as separate concern** — Black and white are reused at multiple opacities (50%, 10%, 3%). In Figma Variables, these should be handled by binding the base color variable and setting opacity separately on the fill, or by creating explicit `black/50` primitive tokens.

3. **Component instances** — The file uses 3 components (`Price list`, `Card`, `Card1`). These would be the first candidates for mapped variable binding since overrides on instances can reference variables.

4. **Grid consistency** — All pages share identical 12-column / 24px gutter / 72px margin grids, which validates a single `layout/grid` token set.

5. **Theming potential** — The brand collection is designed to be swappable. Changing `burgundy-900` in brand would cascade through alias and mapped to retheme the entire design (e.g., a different salon brand color).
