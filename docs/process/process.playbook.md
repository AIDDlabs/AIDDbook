# AIDDbook — Playbook

> Change and release AIDDbook so that each change has a reason and a proof.

AIDDbook is its own example. It follows the [AIDD working model](../aiddbot/foundation.md).
A change is done when it meets the [Done list](../../AGENTS.md#done).

## Changes

The owner chooses the path from the [working model](../aiddbot/foundation.md#changes): No Spec, Spec-first, or Spec-anchored.
This project uses Scenarios. If the behavior that readers see changes, change the [Features](../product/features/) before the code.

Put a decision that must last in the [Blueprint](../programming/programming.blueprint.md) or in the [Design system](../product/DESIGN.md).
Work on `main`, or on a branch for a trial.

Move a Spec-first Spec to the [archive](../programming/specs/archive/README.md) after verification. The next ID is `S0005`.
The [Requests](requests/archive/) and [daily logs](logs/) are history up to version 0.10. Do not add new Requests or logs.

## Run locally

Use Bun 1.4.5 and Node.js 24. Run `bun install --frozen-lockfile`, then `bun run dev`.

`bun run check` builds the site and checks types and `llms.txt`. It also finds documents without a heading and a purpose statement,
documents over 100 lines (except the changelog), local links without a target, and repeated IDs. GitHub Actions runs it for each push to `main`.

## Release

Write the changes under `## Unreleased` in the changelog. After the owner approves, run the command with the new version, for example `bun run release 0.12.0`.

One approval covers the full command. It sets the version, runs `bun run check`, and commits. Then it pushes `main`, `gh-pages`, and the tag,
and compares the public files with the build. Projects use the tag as a fixed template source.

- To test without a change, add `--dry-run`.
- If the command stops after the commit, run it again with the same version. It continues.

For the first deployment, set GitHub Pages to serve the root of `gh-pages`.

## Open work

The [session notes](session.notes.txt) list only what is open. A session can stop at any time, so write each item when you know it.
Remove an item when it is done. Git keeps the history.
