---
version: alpha
name: AIDD
description: Visual identity for AIDD documents and diagrams.
colors:
  canvas: "#070D19"
  surface: "#0F172A"
  outline: "#1E293B"
  on-surface: "#E2E8F0"
  muted: "#94A3B8"
  primary: "#60A5FA"
  on-primary: "#070D19"
  accent: "#34D399"
  warning: "#FBBF24"
  danger: "#F87171"
  light-canvas: "#F8FAFC"
  light-surface: "#EDF2F7"
  light-outline: "#CBD5E1"
  light-on-surface: "#0F172A"
  light-muted: "#475569"
  light-primary: "#2563EB"
  light-on-primary: "#FFFFFF"
  light-accent: "#047E58"
  light-warning: "#B05109"
  light-danger: "#DC2626"
typography:
  display: { fontFamily: Audiowide, fontSize: 2rem, fontWeight: 400, lineHeight: 1.2 }
  headline-md: { fontFamily: Inter, fontSize: 1.5rem, fontWeight: 600, lineHeight: 1.3 }
  headline-sm: { fontFamily: Inter, fontSize: 1.25rem, fontWeight: 600, lineHeight: 1.4 }
  body-md: { fontFamily: Inter, fontSize: 1rem, fontWeight: 400, lineHeight: 1.5 }
  label-sm: { fontFamily: Inter, fontSize: 0.875rem, fontWeight: 600, lineHeight: 1.4 }
  code: { fontFamily: Fira Code, fontSize: 0.9375rem, fontWeight: 400, lineHeight: 1.6, fontFeature: '"calt" 1, "liga" 1' }
---

# AIDD Design System

> Use these rules to design AIDD pages and diagrams.

## Overview

Use clear labels and the theme colors below. Blue marks actions. Green marks important context.
Source: the [Alberto Basalo 2027 identity](https://github.com/AlbertoBasalo/AlbertoBasalo/blob/master/brand/BRAND_2027.md). Change the brand there first, then copy its files to `src/brand/`. Do not edit the copies.
The [public guide Feature](features/F0001.public-guide.feature) defines the pages and their order. The [Brief](product.brief.md) gives the product context.

## Layout

- Prefer diagrams, short labels, and one-line descriptions. Avoid long introductory paragraphs.
- Put additional detail behind selection controls. Reserve space for the detail card, so the layout stays steady.
- Use the shared header to navigate between guides. Link the brand to Home.
- Keep the reading order on mobile. Show keyboard focus and support both themes.

## Brand mark

<img src="../../src/brand/assets/a-mark-light.svg" alt="A_ Alberto Basalo" width="80" height="80">

Use the `A_` mark beside the text `AIDDbook`. Use the dark or the light file for the theme. Do not redraw or recolor it.
The favicon is `public/favicon.svg`. It follows the theme of the browser.

## Colors

The tokens without a prefix are the dark theme. The `light-` tokens are the light theme. The site opens in the light theme and keeps the selection of the reader. Each `light-` token replaces the token with the same name. Use the light theme for documents and print.

- Use `canvas` for the page and `surface` for cards, tables, and code blocks. Pair both with `on-surface` for main text and `muted` for secondary text.
- Draw a 1px `outline` border around cards and tables. `surface` alone is too close to `canvas`.
- Blue means "you can act on it". Use `primary` for every element that the reader can act on: links, buttons, controls, boxes that are links, hover, keyboard focus, and the current page in the menu. Pair solid blue buttons with `on-primary` text.
- Green means "you cannot act on it, but it is important". Use `accent` only for elements that the reader cannot act on: borders of important boxes, highlighted connections, highlighted text, and decoration.
- Never use `accent` on an element that the reader can act on.
- In syntax examples, use `accent` for keywords and headings. Use the normal text color and bold monospace for identifiers and tags.
- A status always has its text label.
- Use the status colors with a text label, never alone:
  - `accent` green for checks that pass.
  - `warning` amber for conflicts, open questions, and risks.
  - `danger` red for failed checks and errors.
- Do not use glow or decorative gradients. Do not add a color outside this palette.
- Verify a contrast of `3:1` for required visual cues. The [Blueprint](../programming/programming.blueprint.md#requirements) sets the limit for text (`B7`). [WCAG 2.2](https://www.w3.org/TR/WCAG22/#distinguishable)

## Typography

- Use `display` (Audiowide) only for the wordmark and level 1 headings.
- Use Inter for reading text, controls, tables, and section headings: `headline-md`, `headline-sm`, `body-md`, and `label-sm`.
- Use `code` (Fira Code) for commands, source code, paths, and document IDs. Its ligatures are on.
- Fallback fonts: `system-ui, sans-serif` after Audiowide and Inter; `ui-monospace, Consolas, monospace` after Fira Code.
- All three fonts use the SIL Open Font License. The site serves them from `src/brand/fonts/`. Do not use Google Fonts.

## Mermaid diagrams

In repository Markdown, use only the portable subset. It renders in GitHub, VS Code, and older Mermaid versions:

- Diagram types: `graph` (with `LR` or `TD`) and `sequenceDiagram`.
- Node IDs: letters and digits only, such as `ChangeType`. Put the visible text in square brackets: `ChangeType[Change type]`.
- Edges: `-->` for a relationship and `-.->` for a secondary one, such as "is a". Put the label between bars: `A -->|has| B`.
- Do not use styles, classes, themes, `init` directives, icons, HTML, or new diagram types. Put counts and other details in a table next to the diagram.
- Do not set a theme. GitHub adapts the diagram to the reader's theme.
- Label nodes and connections. Give each diagram a text equivalent.
