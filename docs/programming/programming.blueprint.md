# AIDDbook — Blueprint

> This blueprint describes how to build and serve AIDDbook.

## Architecture

AIDDbook is a static site. The source files and the written framework are in the same repository.

Use the [Design system](../product/DESIGN.md) for the visual identity of the site.

- Use Astro to build the site. Run Astro with Node.js.
- Use Bun to install dependencies and run project commands.
- Write site scripts and configuration in JavaScript. Use `bun check --allowJs`
  to check types directly in the JavaScript source files. This check requires
  no TypeScript source files (`.ts`).
- Use the `/AIDDbook/` base path in development and production.
- Build the home page to `dist/index.html`.
- Use the shared layout for the home page, area guides, catalog, and AIDDlabs directory. Keep the menu and footer in that layout.
- Use `src/catalog-documents.mjs` as the source for both the Catalog rows and the home page repository tree. The paths in these views are examples.
- Redirect the former Documentation and Verification paths to the current guides.
- Keep the working model and Spec-anchored SDLC in `docs/aiddbot/` for future use in AIDDbot.

### Document sources

Edit the [templates](../../examples/templates/) and the [AstroBookings files](../../examples/AstroBookings/) together.
Use [Context](../../src/pages/AIDD-Context.astro) to explain how readers find these files.

## Deployment

- Keep the generated site in `dist/`.
- Serve the compiled files from the root of `gh-pages` on GitHub Pages.

## Requirements

See the [public guide Spec](specs/S0001.public-guide.spec.md#solution) and the [document catalog Spec](specs/S0002.document-catalog.spec.md#solution) for site behavior.
