# AIDDbook — Architecture

> This document tells what each part of AIDDbook does. The site and the templates are in the same repository.

## Site

- Follow the [design system](https://github.com/AlbertoBasalo/albertobasalo/blob/master/DESIGN.md) of the owner. The layout loads its styles, fonts, and logos from jsDelivr. Do not copy them here.
- Use blue only for elements that the reader can act on, and green only for elements that the reader cannot act on.
- Prefer diagrams, keywords, and one-line descriptions. Keep the reading order on mobile, and support both themes.
- In Mermaid diagrams, use only `graph` and `sequenceDiagram`, with no styles or themes. Give each diagram a text equivalent.
- Use the `/AIDDbook/` base path in development and production.
- Keep the menu and the footer in the shared layout. All pages use it.
- Redirect the paths of former pages and sections to the current guides. The list is in `src/redirects.mjs`.

## Scripts

- `format` formats the code, but not the documents or the `.astro` pages. The style is in `bunfig.toml`.
- `check` builds the site. Then it runs each `check:*` script: format, documents, `llms.txt`, and code errors (`bun lint`). Run it before each push: no server repeats it.
- `check:docs` finds documents without a heading and a purpose statement, documents over 100 lines, sections over 10 lines, local links without a target, and repeated IDs.
- `release` sets the version, runs `check`, and commits. Then it pushes `main`, `gh-pages`, and the tag, and compares the public files with the build.
- GitHub Pages serves the root of `gh-pages`. The build is in `dist/`.

## Document sources

- `src/catalog-documents.mjs` is the source of the Catalog rows and of the home page tree.
- `src/group-documents.mjs` selects the previews of each group page.
- The previews read the [AstroBookings files](../../examples/AstroBookings/). Edit them together with the [templates](../../examples/templates/).
- The home page reads the adoption prompt from the [README](../../README.md#adopt-aidd).
