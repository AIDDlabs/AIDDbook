# AIDDbook — Playbook

> Follow these steps to change, verify, and release AIDDbook.

## Document structure

Use one level 1 heading in each Markdown document. Put a short purpose statement below it. Start the statement with `> `.
Link both entry points to the Brief, Blueprint, and Playbook. Link to supporting files from the applicable sections.
Keep each document at 100 lines or less. Split a longer document by topic and link the parts.
These records can be longer: the changelog, the daily logs, and the written framework in [aiddbot](../aiddbot/).

## Changes

- Use the terms in the [AIDD working model](../aiddbot/foundation.md).
- Follow the [Spec-anchored SDLC](../aiddbot/SDLC-SDD.md) when a change affects a living Spec.
- Use the Spec-less path when a change needs no Spec update.
- For Spec-anchored changes, create a Change Request with the next available ID. Record what needs to change, why, and the expected outcome. Follow the working model for frontmatter and file names.
- Keep Requests in [requests](requests/), Specs in [specs](../programming/specs/), and Features in [features](../product/features/).
- See the [first Request](requests/archive/R0001.publish-aiddbook.request.md) for an example. Archive closed Requests and completed Spec-first Specs in their own collections. Keep living Specs in place while they apply. Keep applicable Features in all paths. Preserve retained Reports with their Requests.
- Record functional and implementation findings in [ISSUELOG.md](../../ISSUELOG.md). Use an ID, type, timestamp, and applicable references. Add an index row and one section for each finding. After the fix passes verification, record it in the daily log and remove the finding. A finding can exist without a Request.
- Check affected IDs and links before integration.
- Write the Spec sections in this order: Problem, Solution, and Verification.
- Record changes that affect readers in [CHANGELOG.md](../../CHANGELOG.md).

## Run locally

Use Bun 1.4.5 and Node.js 24.

1. Run `bun install --frozen-lockfile`.
2. Run `bun run dev`.
3. Open the local URL that Astro shows.

## Verification and release

- Run `bun run check` to build the site with Astro and check JavaScript types with Bun.
- Check the affected interactions in a browser when the change affects the site.
- Close a Request when the owner approves it. Record the checks that ran in the Result section. Archive the Request.
- Push the approved source changes to `main`. Run `bun run release` when the owner authorizes publication. This command runs `bun run check`, then pushes `gh-pages`.
- Tag the released source commit with `v` and the `package.json` version, for example `v0.9.4`. Push the tag. Projects use the tag as a fixed template source.
- For the first deployment, set GitHub Pages to serve the root of `gh-pages`.
- Check the public URL after publication. Record the result in the daily log. Record a failure in the issue log.

## Sessions

- Read the [session notes](session.notes.txt) at the start of the session.
- Keep the sections in this order: NEXT, BLOCK, LAST, QUESTION.
- Add a next action to NEXT as soon as it is known. Do not wait for the end of the session.
- If the user gave no next action, use the first source that applies: work that this session did not complete, an open Request or finding, or an open question for the owner.
- At the end of the session, move the completed work to LAST and remove it from NEXT. Update BLOCK and QUESTION.
- Keep one short entry for LAST. Use `None` when there is no blocker. Keep at most two open questions.
- Record work and checks in the [daily log](logs/). Use the local date in the filename and the local time at the start of each entry.
- Use `INFO` for actions and successful checks. Use `WARN` for release entries.
- Use `ERROR` for process failures, review findings, and failed verification checks or tests.
