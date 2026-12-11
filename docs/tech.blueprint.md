# AIDDbook — Blueprint

Astro builds the guide as a static site. Bun manages dependencies and runs the verification commands. Node.js runs Astro. GitHub Actions publishes the verified build to GitHub Pages.

The site uses the `/AIDDbook/` base path in development and production. The home page builds to `dist/index.html`. The four explainers use the shared layout and navigation. The written framework lives in `docs/framework/` and can be read in GitHub.

Keep generated files in `dist/`. The workflow publishes that directory as a Pages artifact. Run `bun run verify` to check the sources and the generated navigation before publication.
