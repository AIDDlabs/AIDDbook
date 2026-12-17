# AIDDbook — Playbook

This Playbook applies the AIDD working model to changes in AIDDbook. It defines what to record, what to verify, and how to release.

## Changes

- Use the terms in the [AIDD working model](../aiddbot/foundation.md).
- Follow the [Spec-anchored SDLC](../aiddbot/SDLC-SDD.md) when a change affects a living Spec.
- Use the Spec-less path when a change needs no Spec update.
- For Spec-anchored changes, create a Change Request with the next available ID. Record what needs to change, why, and the expected outcome. Follow the working model for frontmatter and file names.
- Keep Requests in `docs/process/requests/`, Specs in `docs/programming/specs/`, and Features in `docs/product/features/`.
- Archive closed Requests and completed Spec-first Specs in their own collections. Keep living Specs in place while they apply. Keep applicable Features in all paths. Preserve retained Reports with their Requests.
- Record functional and implementation findings in [ISSUELOG.md](../../ISSUELOG.md). Use an ID, type, status, and applicable references. Keep resolved entries. A finding can exist without a Request.
- Run the identity and link checks in `bun run verify` before integration.
- Write the Spec sections in this order: Problem, Solution, and Verification.
- Record changes that affect readers in [CHANGELOG.md](../../CHANGELOG.md).

## Run locally

Use Bun 1.4.5 and Node.js 24.

1. Run `bun install --frozen-lockfile`.
2. Run `bun run dev`.
3. Open the local URL that Astro shows.

## Verification and release

- Run `bun run verify` before publication. Minor changes do not require this command.
- This command builds the site with Astro, checks JavaScript types with
  `bun check --allowJs`, and checks site links and Change document relationships.
- Check the affected interactions in a browser before publication.
- Record the verification result before you close a Request.
- Push the approved source changes to `main`. Run `bun run release` when the owner authorizes publication. This command builds and verifies the site locally, then pushes `gh-pages`.
- For the first deployment, set GitHub Pages to serve the root of `gh-pages`.
- Check the public URL after publication. Close the Request after the checks pass. Record the result, archive the Request, then commit and push those records to `main`.

## Sessions

- Read the [session notes](session.notes.txt) at the start of the session.
- At the end of the session, keep one short entry each for LAST, NEXT, and BLOCK. Use `None` when there is no blocker. Keep at most two open questions.
- Record work and checks in `docs/process/logs/YYYY-MM-DD.log`. Use the local date in the filename and the local time at the start of each entry.
- Use `INFO` for actions and successful checks. Use `WARN` for release entries.
- Use `ERROR` for process failures, review findings, and failed verification checks or tests.
