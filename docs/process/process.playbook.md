# AIDDbook — Playbook

> Change, verify, and release AIDDbook so that each change has a reason, a proof, and a record.

## Goals

- Each change has a clear reason and a check that proves it.
- The next session, human or agent, can continue without questions.
- AIDDbook is its own example. Its documents follow the rules that it teaches.
- Documents stay short because agents load them as context. Write each foundation document in 10 to 100 STE sentences. Keep each other document at 100 lines or less.
  The changelog and the daily logs can be longer.
- Foundation documents show the essentials first and link down to the details. Each detail links back up.
- Each Markdown document starts with one level 1 heading and a `> ` purpose statement.
- `bun run check` finds documents without this start, documents over 100 lines, local links without a target, and repeated IDs. GitHub Actions runs it for each push to `main`.

## Changes

Use the terms in the [AIDD working model](../aiddbot/foundation.md).
Use the lightest path that keeps the change traceable.

- Spec-less: The change does not alter a living Spec.
- Spec-first: A temporary Spec helps to agree on the change before the code. Archive it after verification.
- Spec-anchored: The change alters a living Spec. Open a [Request](requests/) and follow the [SDLC](../aiddbot/SDLC-SDD.md).
  See the [first Request](requests/archive/R0001.publish-aiddbook.request.md) for an example.

Keep living [Specs](../programming/specs/) and applicable [Features](../product/features/) in place. Archive closed Requests with their Reports.
IDs are unique in the project. Search the archives too before you assign a new ID.
Record changes that affect readers in [CHANGELOG.md](../../CHANGELOG.md).

## Run locally

Use Bun 1.4.5 and Node.js 24. Run `bun install --frozen-lockfile`, then `bun run dev`.

## Verification and release

A change is done when `bun run check` passes, a browser check of the affected pages passes, and all affected IDs and links have targets.
The owner approves each Request before it closes, and each push and release. Record the checks in the Request Result.

To release:

1. Set the `package.json` version and the changelog heading. Commit and push `main`.
2. Run `bun run release`. It runs `bun run check` and pushes `gh-pages`.
3. Tag the source commit with `v` and the version, for example `v0.9.6`. Push the tag, because projects use it as a fixed template source.
4. Compare the public pages with the build. Record the result in the daily log.

For the first deployment, set GitHub Pages to serve the root of `gh-pages`.

## Sessions

- [Session notes](session.notes.txt): Read them first. Write NEXT as soon as you know it, because a session can stop at any time.
  If nobody gave a next action, use unfinished work, an open Request or finding, or a question for the owner.
  Before you stop, move completed work to LAST.
- [Daily log](logs/): Record what you did and the evidence. Use `INFO` for actions and passed checks, `ERROR` for failures and findings, and `WARN` for releases.
- [Issue log](../../ISSUELOG.md): Record open problems. Remove each one after its fix passes verification.
