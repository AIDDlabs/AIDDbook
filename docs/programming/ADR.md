# AIDDbook — Architecture decisions

> Each record explains a technical decision for AIDDbook.

Read the [Blueprint](programming.blueprint.md) for the technology context.

## ADR 001 · Write the site by hand

**Context** The templates tell agents what to do. The site tells people why. They explain the same method to different readers.

**Decision** Do not generate the text of the site from the templates.

**Consequence** Each text fits its reader. We must keep the two in agreement in each change.

## ADR 002 · Publish only llms.txt

**Context** Agents must load only what they need.

**Decision** Publish `llms.txt`, a list of links. Do not publish `llms-full.txt`.

**Consequence** An agent opens each document that it needs. `bun run check` must find links without a target.

## ADR 003 · Use only Bun, and check in local

**Context** Only Astro used Node.js. GitHub Actions repeated the check that `release` already runs.

**Decision** Run Astro with Bun. Remove Node.js and the GitHub Actions workflow.

**Consequence** One tool and one command. Astro does not declare support for Bun, so a new version can fail: the build shows it.
No server checks a push or a pull request. The owner runs `bun run check` before a merge.
