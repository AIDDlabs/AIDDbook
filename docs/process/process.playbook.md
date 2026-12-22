# AIDDbook — Playbook

> Change and release AIDDbook so that each change has a reason and a proof.

AIDDbook is its own example. It follows the [AIDD working model](../aiddbot/foundation.md).
A change is done when it meets the [Done list](../../AGENTS.md#done).

## Changes

Ask one question: does the behavior that readers see change?

- **Direct:** No. Make the change and verify it.
- **Contract:** Yes. Change the Scenarios in the [Features](../product/features/) first, then the code.

Put a decision that must last in the [Blueprint](../programming/programming.blueprint.md) or in the [Design system](../product/DESIGN.md).
Work on `main`, or on a branch for a trial.

The [Requests](requests/archive/), [Specs](../programming/specs/archive/README.md), and [daily logs](logs/) are history up to version 0.10. Do not add new ones.

## Run locally

Use Bun 1.4.5 and Node.js 24. Run `bun install --frozen-lockfile`, then `bun run dev`.

`bun run check` builds the site and checks types and `llms.txt`. It also finds documents without a heading and a purpose statement,
documents over 100 lines (except the changelog), local links without a target, and repeated IDs. GitHub Actions runs it for each push to `main`.

## Release

One approval of the owner covers all these steps.

1. Set the `package.json` version and the changelog heading. Commit and push `main`.
2. Run `bun run release`. It runs `bun run check` and pushes `gh-pages`.
3. Tag the source commit with `v` and the version, for example `v0.9.6`. Push the tag, because projects use it as a fixed template source.
4. Compare the public pages with the build.

For the first deployment, set GitHub Pages to serve the root of `gh-pages`.

## Open work

The [session notes](session.notes.txt) list only what is open. A session can stop at any time, so write each item when you know it.
Remove an item when it is done. Git keeps the history.
