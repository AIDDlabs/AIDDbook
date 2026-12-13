# AIDDbook

A practical guide to AI-driven development. Learn how to give people and AI agents shared project context, manage changes, and verify the results.

[AIDDbook repository on GitHub](https://github.com/AIDDlabs/AIDDbook)

- [Read AIDDbook](https://aiddlabs.github.io/AIDDbook/) for the interactive guide.
- [Explore the repository layout](https://aiddlabs.github.io/AIDDbook/#repository-layout) for suggested document paths.
- [Open the Catalog](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html) to find documents by Area and Evolution.
- [Working model](docs/framework/foundation.md) explains the framework and its documents.
- [Spec-anchored SDLC](docs/framework/SDLC-SDD.md) describes how to manage and verify a change against a living Spec.
- [Design system](docs/DESIGN.md) defines the visual identity of the guide.

AIDDbook uses its own process. See the [Playbook](docs/process.playbook.md) and the [first Intent](docs/intents/archive/I0001.publish-aiddbook.intent.md).
The [session notes](.aidd/session.notes.txt) and daily logs live under `.aidd/`.

Start with Foundation, Project, Change, and Workflow. In Change, compare the
Spec-less, Spec-first, and Spec-anchored paths and see how to verify the result.

## Run locally

Use Bun 1.4.5 and Node.js 24.

1. Run `bun install --frozen-lockfile`.
2. Run `bun run dev`.
3. Open [the local guide](http://localhost:4321/AIDDbook/). If Astro selects another port, use the address it shows.

Use `bun run verify` for the local release checks. It builds the guide, checks
JavaScript types with Bun, and verifies navigation in the generated site. Astro
writes the output to `dist/`.
See the [Blueprint](docs/tech.blueprint.md) for the language and tool decisions.

## Publish

1. Push the approved source changes to `main`.
2. Run `bun run release`. The command builds and verifies the site locally, then pushes the compiled files to `gh-pages`.
3. For the first deployment, open **Settings → Pages**, select **Deploy from a branch**, and choose **gh-pages** and **/ (root)**.
4. Open [the public guide](https://aiddlabs.github.io/AIDDbook/) and check the deployment.

## License

[MIT](LICENSE)

## Author

Created by [Alberto Basalo](https://albertobasalo.dev).

[AIDDbot.com](https://aiddbot.com) · [AIDDlabs on GitHub](https://github.com/AIDDlabs) · [X](https://x.com/albertobasalo) · [LinkedIn](https://www.linkedin.com/in/albertobasalo/)
