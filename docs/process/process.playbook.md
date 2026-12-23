# AIDDbook — Playbook

> Change and release AIDDbook so that each change has a reason and a proof.

AIDDbook is its own example. It follows the [AIDD working model](../aiddbot/foundation.md).
A change is done when it meets the [Done list](../../AGENTS.md#done).

## Changes

The [working model](../aiddbot/foundation.md#changes) tells when a change needs a Spec. The agent proposes, and the owner can correct it.
If the behavior that readers see changes, change the [Feature](../product/features/) before the code.

Put a limit of the system in the [Blueprint](../programming/programming.blueprint.md), a selection between alternatives in an [ADR](../programming/ADR.md), and a visual rule in the [Design system](../product/DESIGN.md).
Work on `main`, or on a branch for a trial.

Move a Spec to the [archive](../programming/specs/archive/README.md) after verification. The next ID is `S0007`.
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

GitHub Pages serves the root of `gh-pages`. The build is in `dist/`. For the first deployment, set this branch in GitHub Pages.

## Open work

[SESSION.txt](../../SESSION.txt) is the state now, and not a history. Overwrite it. Each section has 0 to 3 items.
Add `FINDINGS.md` in the root with the first problem that you cannot correct during the usual development. Remove a finding after verification.
A session can stop at any time, so write each item when you know it.
If there are more items, move them: a goal goes to the roadmap, a problem to the findings, and an agreement to a Spec.
