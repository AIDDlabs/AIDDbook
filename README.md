# AIDDbook

A practical guide to AI-driven development. Learn how to give people and AI agents shared project context, manage changes, and verify the results.

[AIDDbook repository on GitHub](https://github.com/AIDDlabs/AIDDbook)

- [Read AIDDbook](https://aiddlabs.github.io/AIDDbook/) for the interactive guide.
- [Working model](docs/framework/foundation.md) explains the framework and its documents.
- [Spec-anchored SDLC](docs/framework/SDLC-SDD.md) describes how to manage and verify a change against a living Spec.
- [Design system](docs/DESIGN.md) defines the visual identity of the guide.

AIDDbook uses its own process. See the [Playbook](docs/process.playbook.md) and the [first Intent](docs/intents/I0001.publish-aiddbook.intent.md).

## Run locally

Use Bun 1.4.5 and Node.js 24.

1. Run `bun install --frozen-lockfile`.
2. Run `bun run dev`.
3. Open [the local guide](http://localhost:4321/AIDDbook/). If Astro selects another port, use the address it shows.

Run `bun run verify` to build the guide, check JavaScript types with Bun, and
verify navigation in the generated site. Astro writes the output to `dist/`.
See the [Blueprint](docs/tech.blueprint.md) for the language and tool decisions.

## Publish

1. Run `bun run release`. The command builds and verifies the site locally, then pushes the compiled files to `gh-pages`.
2. For the first deployment, open **Settings → Pages**, select **Deploy from a branch**, and choose **gh-pages** and **/ (root)**.
3. Open [the public guide](https://aiddlabs.github.io/AIDDbook/) and check the deployment.

Push source changes to `main` whenever you need to share them. Run the release command when you want to publish the site.

## License

[MIT](LICENSE)

## Author

Created by [Alberto Basalo](https://albertobasalo.dev).

[AIDDbot.com](https://aiddbot.com) · [AIDDlabs on GitHub](https://github.com/AIDDlabs) · [X](https://x.com/albertobasalo) · [LinkedIn](https://www.linkedin.com/in/albertobasalo/)
