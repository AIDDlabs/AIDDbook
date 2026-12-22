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
- Keep the [working model](../aiddbot/foundation.md) in one file, for future use in AIDDbot.

### Document sources

Edit the [templates](../../examples/templates/) and the [AstroBookings files](../../examples/AstroBookings/) together.
Use [Context](../../src/pages/AIDD-Context.astro) to explain how readers find these files.

These decisions are closed:

- Write the site text and the [working model](../aiddbot/foundation.md) by hand, because they have different readers. Keep them in agreement.
- Publish only `llms.txt`, a list of links. Do not publish `llms-full.txt`, because agents must load only what they need.

## Deployment

- Keep the generated site in `dist/`.
- Serve the compiled files from the root of `gh-pages` on GitHub Pages.

## Requirements

[Features](../product/features/) specify the site behavior. These constraints apply to the content:

- `B1` Each Markdown document SHALL start with one level 1 heading and a purpose statement in a block quote.
- `B2` The tree, the Catalog, the guides, and the templates SHALL use the same file names and paths.
- `B3` Each foundation document SHALL link to its supporting documents from the applicable sections.
- `B4` Each Feature SHALL link to the scope in the Brief in a Gherkin comment.
- `B5` The Changes guide SHALL NOT use project-specific cases.
- `B6` The templates SHALL NOT require a script, a skill, or a specific agent.
- `B7` Text SHALL have a contrast of 4.5:1 or more in both themes.
