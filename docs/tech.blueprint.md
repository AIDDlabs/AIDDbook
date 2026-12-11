# AIDDbook — Blueprint

AIDDbook is a static site. The source files and the written framework are in the same repository.

Use the [Design system](DESIGN.md) for the visual identity of the site.

- Use Astro to build the site. Run Astro with Node.js.
- Use Bun to install dependencies and run project commands.
- Write site scripts and configuration in JavaScript. Use `bun check --allowJs`
  to check types directly in the JavaScript source files. This check requires
  no TypeScript source files (`.ts`).
- Use the `/AIDDbook/` base path in development and production.
- Build the home page to `dist/index.html`.
- Use the shared layout for the home page, the four explainers, and the AIDDlabs directory. Keep the menu and footer in that layout.
- Keep the written framework in `docs/framework/`.
- Keep the generated site in `dist/`.
- Serve the compiled files from the root of `gh-pages` on GitHub Pages.
