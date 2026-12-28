# AIDDbook

> A guide to project documentation, change, and verification for people and AI agents.

[![Version](https://img.shields.io/github/v/tag/AIDDlabs/AIDDbook?sort=semver&label=version)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/github/license/AIDDlabs/AIDDbook)](LICENSE)
[![Public guide](https://img.shields.io/badge/guide-online-60A5FA)](https://aiddlabs.github.io/AIDDbook/)

**Status:** production.

## Guide

- [Read AIDDbook](https://aiddlabs.github.io/AIDDbook/)
- [Foundation](https://aiddlabs.github.io/AIDDbook/AIDD-Foundation.html), [Changes](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html), and [Tracking](https://aiddlabs.github.io/AIDDbook/AIDD-Tracking.html): the three groups of documents
- [Repository layout](https://aiddlabs.github.io/AIDDbook/#repository-layout)
- [Document catalog](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html)

## Adopt AIDD

Give this prompt to your agent in a new or existing project:

```text
Document this project with AIDD. Start with https://raw.githubusercontent.com/AIDDlabs/AIDDbook/main/examples/templates/README.md
```

Agents can also read [llms.txt](https://aiddlabs.github.io/AIDDbook/llms.txt) for all templates.

> [!TIP]
> For a fixed template source, use the release tag from the version badge in place of `main`.

## Run locally

Install the version of Bun that `package.json` names. Then run:

```sh
bun install --frozen-lockfile
bun run dev
```

## Project references

- [Project templates](examples/templates/README.md) · [AstroBookings example](examples/AstroBookings/README.md)

- [Brief](docs/product/product.brief.md) for the users, the problem, and the features.
- [Blueprint](docs/programming/programming.blueprint.md) for site architecture.
- [Playbook](docs/process/process.playbook.md) to make a change, and the [document rules](docs/process/documents.md) to write a document.
- [Roadmap](ROADMAP.md) for the planned goals.

## Links

[AIDDbook on GitHub](https://github.com/AIDDlabs/AIDDbook) · [AIDDlabs](https://github.com/AIDDlabs) · [AIDDbot](https://aiddbot.com)

[Alberto Basalo](https://albertobasalo.dev) · [X](https://x.com/albertobasalo) · [LinkedIn](https://www.linkedin.com/in/albertobasalo/) · [MIT license](LICENSE)
