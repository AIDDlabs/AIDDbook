# AIDDbook

> AIDDbook helps people and AI agents share the documents of a project, agree on each change, and verify it.

[![Version](https://img.shields.io/github/v/tag/AIDDlabs/AIDDbook?sort=semver&label=version)](CHANGELOG.md)
[![License: MIT](https://img.shields.io/github/license/AIDDlabs/AIDDbook)](LICENSE)
[![Public guide](https://img.shields.io/badge/guide-online-60A5FA)](https://aiddlabs.github.io/AIDDbook/)

**Status:** production. See [where we are going](ROADMAP.md) and [what is new](CHANGELOG.md).

## Use it

### Getting started

**In a new project:** open [AIDDbase](https://github.com/AIDDlabs/AIDDbase), select **Use this template**, and give this prompt to your agent: `Document this project with AIDD. Start with README.md.`

**In an existing project:** give this prompt to your agent. It also works in a new project:

```text
Document this project with AIDD. Start with https://raw.githubusercontent.com/AIDDlabs/AIDDbook/main/examples/templates/README.md
```

The agent proposes a profile and shows you a plan. Approve it, and your project has its first documents. Each profile contains the one before it, and is for a project with software or without it:

| Profile | Documents | Example |
|---|---|---|
| Lite | README, AGENTS, and STATUS | [AstroNight](examples/AstroNight/README.md) |
| Standard | Also ROADMAP and `specs/` | [AstroClub](examples/AstroClub/README.md) |
| Full | Also CHANGELOG, FINDINGS, MANUAL, and `docs/` | [AstroBookings](examples/AstroBookings/README.md) |

> [!TIP]
> For a fixed template source, use the release tag from the version badge in place of `main`.

### Learn more

- [Read the guide](https://aiddlabs.github.io/AIDDbook/): what each document is for, and [how to make a change](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html).
- Go to the [templates](examples/templates/README.md).
- Is your agent the reader? Give it [llms.txt](https://aiddlabs.github.io/AIDDbook/llms.txt).

## Develop it

### Set it up

1. Install the version of Bun that `package.json` names.
2. Run `bun install --frozen-lockfile`.
3. Run `bun run dev`.
4. Check that the guide opens in the browser.

### Useful documents

- [STATUS](STATUS.md): who does what now, people and agents. If your name is in QUESTION, the work waits for you.
- [AGENTS](AGENTS.md): the [product](AGENTS.md#product), the [technology](AGENTS.md#programming), and [how we make a change](AGENTS.md#process).

---

Made by [Alberto Basalo](https://albertobasalo.dev) · [X](https://x.com/albertobasalo) · [LinkedIn](https://www.linkedin.com/in/albertobasalo/) · [MIT license](LICENSE) · [Repository](https://github.com/AIDDlabs/AIDDbook) · [AIDDbot](https://aiddbot.com)
