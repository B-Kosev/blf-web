---
name: Bulgarian Leadership Forum
description: A light, typography-led visual system for a Bulgarian-language forum.
colors:
  ink: "#161b1c"
  muted: "#415352"
  accent: "#006b60"
  accent-dark: "#004d45"
  pine: "#103e38"
  paper: "#faf8f5"
  surface: "#fff"
  tint: "#e1f1ee"
  rule: "#c6d8d3"
  on-dark: "#fff"
  on-dark-muted: "#d6eeea"
typography:
  display:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "clamp(3rem, 5.35vw, 5.875rem)"
    fontWeight: 800
    lineHeight: 0.99
    letterSpacing: "-0.036em"
  page-title:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "clamp(2.625rem, 6.4vw, 5.25rem)"
    fontWeight: 740
    lineHeight: 1.08
    letterSpacing: "-0.036em"
  section-title:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 3.6vw, 3rem)"
    fontWeight: 740
    lineHeight: 1.08
    letterSpacing: "-0.025em"
  item-title:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "clamp(1.375rem, 2.4vw, 1.625rem)"
    fontWeight: 740
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.125rem"
    lineHeight: 1.55
  prose:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.125rem"
    lineHeight: 1.65
  nav-label:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 650
    lineHeight: 1.15
  action-label:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 650
    lineHeight: 1.25
  network-label:
    fontFamily: "Source Sans 3, system-ui, sans-serif"
    fontSize: "clamp(1.1875rem, 2.4vw, 1.625rem)"
    fontWeight: 720
    lineHeight: 1.2
rounded:
  notice: "0.5rem"
  action: "0.55rem"
  card: "0.75rem"
spacing:
  gutter: "clamp(1.125rem, 4vw, 3.5rem)"
  section-space: "clamp(2.75rem, 6vw, 5rem)"
components:
  action-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.surface}"
    typography: "{typography.action-label}"
    rounded: "{rounded.action}"
    padding: "0.65rem 1rem"
  action-primary-hover:
    backgroundColor: "{colors.accent-dark}"
    textColor: "{colors.surface}"
  action-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.accent}"
    typography: "{typography.action-label}"
    rounded: "{rounded.action}"
    padding: "0.65rem 1rem"
  action-secondary-hover:
    textColor: "{colors.accent-dark}"
  site-nav:
    textColor: "{colors.ink}"
    typography: "{typography.nav-label}"
    padding: "0.375rem 0"
  site-nav-current:
    textColor: "{colors.accent}"
  page-jump:
    textColor: "{colors.accent}"
    padding: "0.625rem 0"
  network-preview-link:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.network-label}"
    rounded: "{rounded.card}"
    padding: "0.875rem clamp(1rem, 2.5vw, 1.75rem)"
  network-card:
    backgroundColor: "{colors.paper}"
    typography: "{typography.item-title}"
    rounded: "{rounded.card}"
    padding: "clamp(1rem, 2.2vw, 1.5rem)"
  network-card-hover:
    backgroundColor: "{colors.tint}"
  notice:
    backgroundColor: "{colors.tint}"
    rounded: "{rounded.notice}"
    padding: "0.75rem 1rem"
  registration-status:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "1.125rem 1.25rem"
  schedule-day:
    backgroundColor: "{colors.paper}"
    padding: "1.125rem"
---

# Design System: Bulgarian Leadership Forum

## Overview

**Creative North Star: "Gathering Ribbons"**

Broad teal and gold ribbons sweep through the same canvas as the oversized Bulgarian title. The warm canvas and direct typography make room for a short invitation. Mint bands carry that same restraint into pages visitors use to plan attendance.

White and warm paper give individual items breathing room inside colored fields. The supporting pages rely on type, dividers and clear links to make dates, status and working networks easy to find.

**Key Characteristics:**

- Bold Bulgarian typography in a single sans-serif family
- Mint fields, dark teal actions and a pine footer
- Flat surfaces with thin rules and modest corner radii
- Teal and gold ribbon artwork in the About hero

## Colors

Dark teal directs attention on a light palette of warm paper, white and mint.

### Primary

- **Teal** (`#006b60`) fills primary actions and colors links, dates and directional rules.
- **Deep teal** (`#004d45`) darkens links and filled actions on hover and identifies schedule times.

### Secondary

- **Pine** (`#103e38`) anchors the footer and caps schedule day panels.
- **Mint** (`#e1f1ee`) sets off inner-page intros, working-network discovery, notices and interactive network cards.

### Neutral

- **Ink** (`#161b1c`) serves headings, core labels and emphasized prose. **Muted ink** (`#415352`) serves summaries and longer reading.
- **Warm paper** (`#faf8f5`) carries the About hero, the audience band, network cards and schedule panels. **White** (`#fff`) carries the page, header and selected inset surfaces.
- **Sage rule** (`#c6d8d3`) draws light borders and dividers.
- **White** (`#fff`) and **pale mint** (`#d6eeea`) provide foreground colors on pine.

### Named Rules

**The Teal Action Rule.** Use dark teal for the strongest action and for links or rules that guide readers to their next step.

## Typography

**Display, body and labels** use the locally hosted variable Source Sans 3 with Cyrillic and Latin subsets and a system sans-serif fallback. Titles use tighter spacing and weight for hierarchy. Longer copy uses the same family with a more open line height.

### Hierarchy

- **Display** (800, `clamp(3rem, 5.35vw, 5.875rem)`, line height `0.99`) sets the two-line forum title. At `43rem` and below it uses `clamp(2.625rem, 9vw, 4rem)`.
- **Page title** (740, `2.625–5.25rem`) and **section title** (740, `1.875–3rem`) are fluid and use line height `1.08`.
- **Item title** (740, `1.375–1.625rem`) handles working-network titles and subsection headings. **Network preview labels** use weight 720 and line height `1.2`.
- **Body** (`1.125rem`, line height `1.55`) uses a maximum paragraph measure of `64ch`. Longer prose opens to line height `1.65`. The About hero lede uses a shorter `36ch` measure.
- **Navigation and action labels** use weight 650. Schedule times use tabular numerals to keep rows easy to scan.

## Layout

Content shares a centered container of up to `88rem` with fluid gutters (`clamp(1.125rem, 4vw, 3.5rem)`). Full-width fields surround this container where the page needs a change of pace. Major sections use the same fluid vertical space (`clamp(2.75rem, 6vw, 5rem)`) and divide long content with a rule.

The About hero sets the text in 57% of the centered content width and overlays it on a full-width illustration with open space around the words. On inner pages, split introductions pair a title with a jump list or registration status. Longer reading pairs a section heading with a wider prose column.

- At `65rem` and below, the Program network grid drops from three columns to two, and the schedule becomes one column.
- At `52rem` and below, the main navigation moves below the wordmark, and split introductions and long-form sections stack. The About artwork is softened and shifted toward the right edge to keep the title and actions legible.
- At `43rem` and below, both working-network grids become single-column and the navigation links spread across their row.
- At `26rem` and below, the About actions stack. At `23rem` and below, the main navigation uses a two-column grid.

## Elevation & Depth

The interface uses flat surfaces. Warm paper and mint separate major regions, and white insets bring important information forward. Thin rules carry separation within each region. Warm paper blends into mint across the hero. Transparent ribbon artwork shares that background with the invitation.

### Named Rules

**The Flat Surface Rule.** Separate major regions with paper, white or mint and define their edges with a `1px` sage rule where needed.

## Shapes

Action links soften to `0.55rem`. Notices use `0.5rem` and card-like network or status surfaces use `0.75rem`. Schedule panels retain square corners with a `2px` pine top rule. Directional chevrons use two short border strokes. The panoramic artwork fills the desktop opening and is cropped toward the right on narrower screens.

## Components

### Actions

Filled actions use a teal background with white labels. Secondary actions use an underlined teal label on a transparent background. Both share `0.65rem 1rem` padding, a small chevron and a `3rem` minimum height. Hover deepens the teal. Keyboard focus draws an offset `2px` outline. On About, the filled action comes first. It leads to Program until applications open, when it leads to Registration.

### Navigation

The header presents four plain text links on white. Hover and the current route add a teal underline along the bottom edge. The footer repeats these links against pine with pale mint labels that turn white and underline on hover or on the current route. Page jump links sit in a ruled list and use downward chevrons for page anchors.

### Working networks

The About preview uses white destination rows with bold labels and a teal chevron. A row's border and label turn teal on hover. The Program view gives each network a warm paper card with a linked heading and a brief muted description. The heading link covers the card, which changes to mint and gains a teal border on hover or keyboard focus.

### Notices and registration status

Notices pair a mint surface with a sage outline for a brief publication update. The registration status uses a white inset with a bold status line and optional supporting text. Pending and closed pair the status with supporting text. When applications open, the filled link to the form sits below the status text within the inset. An embedded form also has a link to open it directly.

### Schedule

Each day is a warm paper panel with a pine top rule. Rows pair a dark teal, tabular time with a flexible description column. Light horizontal rules separate entries.

## Do's and Don'ts

### Do

- **Do** place the main available next step in a filled teal action.
- **Do** use mint fields and `1px` sage dividers to group related content.
- **Do** retain visible keyboard focus and use underlined links in prose.
- **Do** keep longer copy within a `64ch` measure and let layout collapse at the existing breakpoints.

### Don't

- **Don't** add drop shadows to panels and cards.
- **Don't** use the gold from the opening artwork as a second action color.
- **Don't** give the secondary action the same filled treatment as the primary action.
