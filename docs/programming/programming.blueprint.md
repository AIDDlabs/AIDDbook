# AIDDbook — Blueprint

> This blueprint tells what AIDDbook is made with, what each part does, and what nobody can break.

## Tech stack

| Layer | Technology | Reason |
|---|---|---|
| Site | Astro, run with Node.js | It builds static pages, and GitHub Pages needs no server. |
| Commands | Bun | It installs dependencies, runs the scripts, and checks types. |
| Source | JavaScript, without `.ts` files | `bun check --allowJs` finds type errors with no second language. |

## Architecture

AIDDbook is a static site. The site and the written framework are in the same repository. See the [decisions](ADR.md).

### Site

- Follow the [design system](../product/DESIGN.md) for the visual identity.
- Use the `/AIDDbook/` base path in development and production.
- Keep the menu and the footer in the shared layout. All pages use it.
- Redirect the paths of former pages to the current guides.

### Document sources

- `src/catalog-documents.mjs` is the source of the Catalog rows and of the home page tree.
- The previews read the [AstroBookings files](../../examples/AstroBookings/). Edit them together with the [templates](../../examples/templates/).
- The [working model](../aiddbot/foundation.md) is one file, for future use in AIDDbot.

## Requirements

[Features](../product/features/) specify the site behavior. These limits apply to the content:

- `B2` The tree, the Catalog, the guides, and the templates SHALL use the same file names and paths.
  **Check:** compare the Catalog with `examples/templates/`.
- `B3` Each foundation document SHALL link to its supporting documents from the applicable sections.
  **Check:** follow the links from each one.
- `B4` Each Feature SHALL link to the scope in the Brief in a Gherkin comment.
  **Check:** read the first line of each `.feature` file.
- `B5` The Changes guide SHALL NOT use project-specific cases.
  **Check:** search the page for AstroBookings terms.
- `B6` The templates SHALL NOT require a script, a skill, or a specific agent.
  **Check:** read the changed templates.
- `B7` Text SHALL have a contrast of 4.5:1 or more in both themes.
  **Check:** measure the color pairs that changed.
