# AIDDbook — Blueprint

> This blueprint tells what AIDDbook is made with, what each part does, and what nobody can break.

## Tech stack

| Layer | Technology | Reason |
|---|---|---|
| Site | Astro, run with Bun | It builds static pages, and GitHub Pages needs no server. |
| Commands | Bun | It installs dependencies, runs the scripts, and formats and checks the code. |
| Source | JavaScript, without `.ts` files | One language, with no type definitions. `bun lint` finds errors in the code. |

## Architecture

AIDDbook is a static site. The site and the templates are in the same repository. See the [decisions](ADR.md).

### Site

- Follow the [design system](https://github.com/AlbertoBasalo/albertobasalo/blob/master/DESIGN.md) of the owner. The layout loads its styles, fonts, and logos from jsDelivr. Do not copy them here.
- Use blue only for elements that the reader can act on, and green only for elements that the reader cannot act on.
- Prefer diagrams, keywords, and one-line descriptions. Keep the reading order on mobile, and support both themes.
- In Mermaid diagrams, use only `graph` and `sequenceDiagram`, with no styles or themes. Give each diagram a text equivalent.
- Use the `/AIDDbook/` base path in development and production.
- Keep the menu and the footer in the shared layout. All pages use it.
- Redirect the paths of former pages and sections to the current guides. The list is in `src/redirects.mjs`.

### Scripts

- `format` formats the code, but not the documents or the `.astro` pages. The style is in `bunfig.toml`.
- `check` builds the site. Then it runs each `check:*` script: format, documents, `llms.txt`, and code errors (`bun lint`). `check:docs` finds documents without a heading and a purpose statement,
  documents over 100 lines (except the changelog), local links without a target, and repeated IDs. Run it before each push: no server repeats it.
- `release` sets the version, runs `check`, and commits. Then it pushes `main`, `gh-pages`, and the tag, and compares the public files with the build.
- GitHub Pages serves the root of `gh-pages`. The build is in `dist/`.

### Document sources

- `src/catalog-documents.mjs` is the source of the Catalog rows and of the home page tree.
- `src/group-documents.mjs` selects the previews of each group page.
- The previews read the [AstroBookings files](../../examples/AstroBookings/). Edit them together with the [templates](../../examples/templates/).
- The home page reads the adoption prompt from the [README](../../README.md#adopt-aidd).

## Requirements

[Features](../product/features/) specify the site behavior. These limits apply to the content:

- `B2` The tree, the Catalog, the guides, and the templates SHALL use the same file names and paths.
  **Check:** compare the Catalog with `examples/templates/`.
- `B3` Each foundation document SHALL name its supporting documents in the applicable sections, with a link only if the file always exists.
  **Check:** read each one, and follow its links.
- `B4` Each Feature SHALL link to the scope in the Brief in a Gherkin comment.
  **Check:** read the first line of each `.feature` file.
- `B5` The Changes guide SHALL NOT use project-specific cases, except in the previews.
  **Check:** search the page, without the previews, for AstroBookings terms.
- `B6` The templates SHALL NOT require a script, a skill, or a specific agent.
  **Check:** read the changed templates.
- `B7` Text SHALL have a contrast of 4.5:1 or more in both themes.
  **Check:** measure the color pairs that changed.
