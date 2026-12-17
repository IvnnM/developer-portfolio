---
name: "Ivan Medrano Portfolio — The Gallery Wall"
description: "A quiet exhibition of shipped software: plaster wall, ink, oxblood, and museum labels that make the engineering legible."
colors:
  plaster: "#f1eee8"
  wall-surface: "#e9e4da"
  ink: "#171614"
  muted-ink: "#625c52"
  hairline: "#cfc8ba"
  control-line: "#6a645a"
  oxblood: "#5b2333"
  paper: "#fbf9f4"
  paper-muted: "#6d685f"
  signal-success: "#2f6b46"
  signal-error: "#9b2c2c"
  signal-warning: "#8a5a12"
  after-hours-wall: "#141210"
  after-hours-surface: "#1d1a17"
  after-hours-text: "#f1ede4"
  after-hours-muted: "#a9a294"
  after-hours-hairline: "#352f29"
  after-hours-control: "#9a9284"
  after-hours-paper: "#f4efe5"
  after-hours-paper-muted: "#625d54"
  rose: "#dca3ae"
typography:
  display-hero:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "clamp(2.75rem, 5.2vw, 3.75rem)"
    fontWeight: 500
    lineHeight: 1.02
    letterSpacing: "-0.045em"
  display-section:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "clamp(2.3rem, 4.2vw, 3.4rem)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  display-page:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "clamp(2.75rem, 6vw, 4.25rem)"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.04em"
  display-plate:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "4.875rem"
    fontWeight: 400
    lineHeight: 0.78
    letterSpacing: "-0.06em"
  title:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "1.65rem"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title-lg:
    fontFamily: "Bodoni Moda, Georgia, serif"
    fontSize: "clamp(1.9rem, 3.4vw, 2.65rem)"
    fontWeight: 500
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.02rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "Fragment Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: "0.14em"
rounded:
  square: "0px"
  circle: "9999px"
spacing:
  page-x: "24px"
  section-y: "64px"
  section-y-lg: "80px"
  content-max: "1344px"
  frame-mat: "16px"
  plaque-gap: "16px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.plaster}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "12px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.oxblood}"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    padding: "12px 20px"
    height: "44px"
  button-secondary-hover:
    backgroundColor: "{colors.wall-surface}"
    textColor: "{colors.ink}"
  frame-mat:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    padding: "{spacing.frame-mat}"
  circle-control:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.circle}"
    size: "44px"
---

# Design System: Ivan Medrano Portfolio — The Gallery Wall

## Overview

**Creative North Star: "The Quiet Exhibition"**

This is a developer portfolio staged as a small, exacting exhibition. The page is a lit plaster wall rather than a product landing page: one shipped system hangs in a thin ink frame on a paper mat, and the museum label beside it does the explaining. The visitor should feel the restraint of a gallery — generous wall space, ruled strips, oversized plate numerals — and then realize the calm is backed by real production software. Luxury here comes from proportion, spacing, and letterpress-like contrast, never from effects.

The world has two lights. Daylight is warm plaster (`plaster`) under ink (`ink`), with oxblood (`oxblood`) reserved for emphasis and a paper mat (`paper`) kept brighter than the wall. After hours, the same room is re-lit in warm ink (`after-hours-wall`), the text turns plaster-bright (`after-hours-text`), and oxblood lifts to a dusty rose (`rose`) so the accent stays legible. Both themes share the same geometry: square corners, hairline rules, thin frames, and soft offset shadows under hung work. Motion is one composed gesture — "The hang" — where the frame settles, the wall line draws, and hovering or focusing the exhibit lifts it slightly off the wall.

The system refuses the centered startup intro, the repeating rounded card grid, the logo wall, gradient text, glass surfaces, and colored glows. Typography is the ornament: a high-contrast Didone for display, a plain grotesque for reading, and a monospace for every wall label, plaque, nav item, and control.

**Key Characteristics:**
- Plaster-and-ink ground with oxblood as a rare accent; paper mats stay lit in both themes.
- Bodoni Moda display with one italic accent phrase; Archivo body; Fragment Mono labels.
- Thin ink-bordered frames with inset hairline mats, offset shadows, and a hover/focus lift.
- Ruled wall strips, folio numerals, index cells, and museum plaques carrying the engineering facts.
- Square corners everywhere structural; circles only for 44px controls and timeline nodes.
- One motion-safe staggered reveal, opacity and transform only, static under reduced motion.

## Colors

A warm, quiet gallery palette: plaster and paper neutrals, ink text, and a single oxblood accent lifted to rose after hours.

### Primary
- **Oxblood** (`oxblood`): the lone accent — plate folios, slab numerals, italic emphasis words, active navigation rules, section folio labels, and plaque numerals. In the dark theme it becomes **Gallery Rose** (`rose`), paired with `after-hours-wall` for text and accents.
- **Ink** (`ink`): primary text, frame borders, and the fill of primary buttons in daylight.
- **Plaster** (`plaster`): the daylight wall ground and the text color on ink-filled primary buttons.

### Neutral
- **Wall Panel** (`wall-surface`): darkened plaster for alternating bands, hover fills on secondary controls, and chip/tag backgrounds.
- **Muted Ink** (`muted-ink`): secondary prose, metadata, inactive nav, and plaque secondary lines; always a warm brown-gray, never a cold gray.
- **Hairline** (`hairline`): full-width dividers, section borders, index grid gaps, and the faded vertical wall line.
- **Control Line** (`control-line`): interactive outlines at 3:1 or better against the wall (secondary buttons, circular controls, chips, table rules).
- **Paper / Paper Muted** (`paper`, `paper-muted`): the lit mat behind real screenshots and its secondary ink; the mat is intentionally kept bright in both themes so framed work reads as an object.
- **After Hours** (`after-hours-wall`, `after-hours-surface`, `after-hours-text`, `after-hours-muted`, `after-hours-hairline`, `after-hours-control`): the warm-ink dark theme; `after-hours-paper` and `after-hours-paper-muted` dim the mat slightly so it does not glare.
- **Signal** (`signal-success`, `signal-error`, `signal-warning`): reserved for status messages such as the contact copy-email confirmation, with light-theme and dark-theme variants defined in the stylesheet.

### Named Rules
**The Oxblood Restraint Rule.** Oxblood is a mark, not a surface: it appears in numerals, single emphasized words, active rules, small folio labels, and hover fills, never as a large background field. Its scarcity is what makes it feel expensive.

**The Lit Paper Rule.** Paper mats stay paper-bright in both themes (`paper` in daylight, `after-hours-paper` after hours) while the wall changes around them. Depth and contrast come from the mat staying lit, not from adding another accent.

## Typography

**Display Font:** Bodoni Moda (with Georgia, serif fallback)
**Body Font:** Archivo (with ui-sans-serif, system-ui, sans-serif fallback)
**Label/Mono Font:** Fragment Mono (with ui-monospace, SFMono-Regular, monospace fallback)

**Character:** A high-contrast Didone supplies the museum-poster voice, a neutral grotesque keeps long reading calm and legible, and a narrow monospace turns navigation, plaques, and metadata into vinyl wall labels. All three are self-hosted through `next/font` with `display: swap`.

### Hierarchy
- **Display Hero** (500, `clamp(2.75rem, 5.2vw, 3.75rem)`, 1.02): the homepage claim, with exactly one italic accent word in oxblood/rose.
- **Display Section** (500, `clamp(2.3rem, 4.2vw, 3.4rem)`, 1.05): homepage band headings ("One system, end to end.", "Explore the portfolio", closing line).
- **Display Page** (500, `clamp(2.75rem, 6vw, 4.25rem)`, 1.0): interior route H1s — About, Experience, Projects, Contact, Résumé name.
- **Display Plate** (400, 4.875rem / 78px desktop, 4rem / 64px mobile, 0.78): oversized "01" plate numerals and the folio numerals on route headers; tight tracking makes them read as stamped collection numbers.
- **Title** (500, 1.65rem, 1.15): project card titles, index entries, and card headings; larger case-study and résumé section headings step up to `title-lg`.
- **Body** (400, 1.02rem, 1.65; lede steps to 1.08rem): Archivo for all running prose, capped near 58–68 characters per line.
- **Label** (400, 0.75rem, 1.55 line-height, 0.14em tracking, uppercase): Fragment Mono for nav, buttons, plaques, folios, breadcrumbs, chips, and floor strips. No UI label drops below 12px.

### Named Rules
**The Label Carries the Engineering Rule.** Every framed work is paired with a Fragment Mono label or plaque naming the title, organization, medium, and production status. The label is load-bearing content, not decoration; if a screenshot were removed, the label would still explain the engineering.

**The One Italic Rule.** Bodoni italic is reserved for one emphasized word or short phrase inside a display heading, colored with the accent. It is never used for body copy or for an entire heading.

## Layout

The page sits on a centered content rail of 1344px (`content-max`) with 24px horizontal page padding. Sections alternate between the plaster wall and the darker wall panel, separated by full-width hairlines and 64px/80px vertical padding. The sticky header holds a name/role lockup on the left, mono navigation in the middle at desktop width, and the Résumé link plus circular controls on the right; below the `lg` breakpoint the nav collapses into a 44px menu toggle and a stacked list.

The homepage first viewport is a 0.9fr / 1.1fr split: left holds the plate row, Display Hero, lede, primary/secondary buttons, and a compact role + stack line; right holds a vertical wall line, the framed dashboard screenshot, and a three-part plaque. A flex-wrap floor strip closes the viewport. Below `lg`, the two columns stack in that same reading order. Beneath it, the catalogue note uses a 0.85fr / 1.15fr split, and the index is a four-column ruled grid with 1px hairline gaps. Project cards use a 1.08fr / 0.92fr image-and-text split at desktop width. Framed screenshots sit in 4:3 windows with top-anchored cover cropping.

Spacing is rhythmic rather than dense: 16px mat padding, 20–24px component gaps, 56–64px column gaps, and 64px→80px band padding. Text measures stay constrained (`58ch`–`68ch` for prose, `34rem` for the hero headline).

### Named Rules
**The Ruled Wall Rule.** Sections are held apart by rules and bands of wall, not by floating cards. A divider is 1px hairline; a grid gap is 1px hairline; a floor strip spans the rail with a top rule. If a layout needs separation, draw a wall line before adding a container.

## Elevation & Depth

The system is a hybrid: the wall itself is flat, while framed work is physically hung. Depth comes from soft, offset, warm-brown shadows under paper mats, an inset 1px hairline mat border, and a 6px upward lift on hover or focus-within. Circles and buttons stay flat at rest; nothing uses blur glows, glass, colored halos, or hard offset shadows. Dark-theme frames cast deeper black shadows so the paper still reads as an object in low light.

### Shadow Vocabulary
- **Frame at rest** (`--shadow-frame` light: `0 30px 60px -24px rgba(54, 40, 24, 0.42), 0 10px 22px -12px rgba(54, 40, 24, 0.24)`; dark: `0 34px 68px -24px rgba(0, 0, 0, 0.78), 0 12px 26px -14px rgba(0, 0, 0, 0.55)`): every paper mat frame holding a screenshot.
- **Frame lifted** (`--shadow-frame-lift` light: `0 40px 72px -26px rgba(54, 40, 24, 0.48), 0 16px 28px -14px rgba(54, 40, 24, 0.26)`; dark: `0 44px 80px -26px rgba(0, 0, 0, 0.85), 0 18px 32px -16px rgba(0, 0, 0, 0.6)`): the hover/focus-within lift on an exhibit, paired with `translateY(-6px)` under `prefers-reduced-motion: no-preference`.
- **Mat hairline** (`inset 0 1px 0 rgba(255, 255, 255, 0.6)` plus a `::before` border `1px solid rgba(23, 22, 20, 0.14)` inset 8px): the cut-bevel edge of a paper mat.

### Named Rules
**The Hung-Not-Floating Rule.** Shadows exist only to hang a framed object on the wall. The frame rests with a soft offset shadow, lifts on hover or keyboard focus, and returns; buttons, chips, nav items, and text never float or glow.

## Shapes

The geometry is rigorously rectilinear: work windows, paper mats, buttons, index cells, chips, breadcrumb tags, and status boxes all use square corners (0px). Borders are 1px: ink borders on frames, mat windows, and primary buttons; hairlines for section dividers; control-line borders for secondary buttons, chips, and circular controls. The only circles are the 44px theme and menu controls, the 10px timeline nodes, and the tiny 1.5px browser dots in placeholder previews. No rounded cards, no pill buttons, no soft-input shapes.

### Named Rules
**The No-Soft-Corners Rule.** Structural surfaces stay square at 0px radius. Circles belong only to 44px icon controls and timeline markers; a rounded rectangle is always a mistake in this world.

## Components

### Buttons
- **Shape:** square (0px radius), 44px minimum height, 12px 20px padding, mono label at 0.75rem uppercase with 0.14em tracking, optional 14px Lucide icon.
- **Primary:** in daylight, ink fill (`ink`) with plaster text (`plaster`); in after-hours, the semantic foreground fill with wall-colored text so contrast stays AA. Hover shifts to the brand accent (`oxblood` / `rose`) with `brand-ink` text.
- **Secondary:** transparent fill with a 1px `control-line` border and foreground text; hover fills with the wall panel (`wall-surface` / `after-hours-surface`).
- **Focus / Disabled:** global `:focus-visible` draws a 2px `brand` outline at 3px offset; disabled states use a hairline border, surface fill, muted text, and `cursor-not-allowed`.

### Chips
- **Style:** 1px `control-line` border, `wall-surface`-toned fill, 10px 4px padding, square corners, 12px uppercase Fragment Mono with 0.06em tracking.
- **Use:** the technology tags under project cards and the case-study hero; they wrap with an 8px gap and never become filters or pills.

### Cards / Containers
- **Case study cards:** square 1px hairline border on the wall color, split into a matted screenshot panel on `wall-surface` and a padded text panel (24px→40px). They sit in a stacked column with 24px gaps, never in a dense grid.
- **Index cells:** square cells divided by 1px `hairline` gaps, 200px minimum height, 24px→28px padding, with the folio numeral top-left and the "View →" label bottom-left; hover tints the cell to `wall-surface`.
- **Museum plaque:** a borderless three-part caption beneath a framed work — title/organization/medium on the left, oxblood numeral in the center, production status and case-study link on the right — all in Fragment Mono uppercase with foreground values.

### Navigation
- **Header:** sticky bar on the wall ground with a bottom hairline. The name lockup uses 12px semibold uppercase Archivo over 12px mono role text; desktop nav is 12px mono uppercase with 0.16em tracking, muted by default, foreground on hover, and a `brand` underline for the current page. The Résumé link repeats the same mono treatment. Below `lg`, a 44px circular menu toggle opens a vertical list of 44px rows; a `<noscript>` fallback exposes the same links without JavaScript.
- **Theme control:** 44px circular button with a 1px `control-line` border, transparent fill, 16px Sun/Moon icon, hover `wall-surface` fill, and an accessible label naming the next theme.

### Frame Mat & Exhibit (signature)
- **Rest:** a square `paper` mat with a 1px `ink` border, 16px padding stepping to 20px on the homepage frame at `sm` and wider (12–16px on compact preview frames), a deeper bottom mat (24–32px), a 4:3 screenshot window bordered in ink and cropped from the top, an inset hairline 8px from the mat edge, and the soft offset `--shadow-frame`.
- **Interaction ("The hang"):** on load, wall line, plate, headline, frame, and plaque settle in one motion-safe stagger (760ms reveal, 960ms plate settle, 900ms line draw, cubic-bezier(0.16, 1, 0.3, 1)). Hovering or focusing anywhere in the exhibit lifts the mat by 6px over 520ms and advances the plaque arrow 4px; reduced-motion visitors see the finished hang static.
- **Plaque:** sits beneath the frame with 16px top spacing, 12px mono uppercase text, muted metadata, a 24px oxblood Bodoni "01", and an underlined "Read the case study →" link.

### Inputs / Fields
No free-text input fields ship on the site. The contact page's copy-email action reuses the primary button with a 14px Copy/Loader icon and reports status in a `role="status"` line colored by the signal tokens; GitHub and LinkedIn are full-width square outline links in the same button language.

## Do's and Don'ts

### Do:
- **Do** open each major view with one real screenshot hung in the paper mat (`paper` / `after-hours-paper`) and pair it with a museum label carrying title, organization, medium, and status.
- **Do** keep the first viewport in the 0.9/1.1 split with the oversized plate numeral, Bodoni hero with one italic accent word, ink primary button, and floor strip.
- **Do** keep UI labels at 12px minimum and interactive targets at 44px minimum; keep all text and control boundaries at WCAG 2.1 AA contrast in both themes.
- **Do** use 1px rules, square corners, and soft offset shadows as the only depth vocabulary; gate motion behind `prefers-reduced-motion: no-preference` and animate only opacity and transform.
- **Do** keep real content server-rendered with no-JS fallbacks for navigation and reveal effects.
- **Do** let one highlighted word or phrase carry the oxblood/rose accent inside each display heading and keep everything else ink or muted.

### Don't:
- **Don't** use rounded cards, pill chips, glass or blur surfaces, gradient text, colored glows, side stripes, or a second accent color.
- **Don't** set body copy, nav, labels, or buttons in Bodoni Moda, and don't replace Bodoni Moda with a system serif.
- **Don't** spread oxblood or rose into a large background field or full-bleed hero fill; the accent stays a mark.
- **Don't** replace the real inventory screenshots with synthetic illustrations or stock art; use the provided rasters and preserve their provenance.
- **Don't** bury copy behind JavaScript-only UI or remove the static-export, light/dark, or no-script behavior.
- **Don't** let dark mode drift toward blue-black slate; after hours stays a warm ink room re-lighting the same plaster gallery.
