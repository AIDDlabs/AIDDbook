# AstroBookings — Playbook

> Follow these steps to change, verify, and release AstroBookings.

## Language

Use English as the default language.
Use ASD-STE100 (Simplified Technical English) for documents
and instructions. Use short sentences. Give one instruction
per sentence. Use the terms in the project glossary.

## Session start

Read [session notes](session.notes.txt).
Run `git status` to check the branch and local changes.
Check the latest results in `docs/process/logs/YYYY-MM-DD.log`.

## Change paths

The user can specify one path for all changes or set conditions for each path.
Follow those instructions. See the [workflow](workflow.diagram.md) for the documents.

- Spec-less: No Request or Spec is necessary.
- Spec-first: Write a temporary Spec. Archive it after verification.
- Spec-anchored: Open one Request. Create or update living Specs only if necessary. Archive the Request at closure.

Keep applicable Features on all paths.
For Spec-anchored changes, list the affected Spec IDs in `related` in the Request. Keep existing IDs.

<!-- When a change needs a glossary, a design system, a diagram, or an ADR, get its template from the matching docs folder: -->
<!-- https://github.com/AIDDlabs/AIDDbook/tree/main/examples/templates/docs -->

## Git workflow

### Branches
Create a short-lived branch from `main` for each change.
Use `<type>/<id>-<slug>`. Copy the values from the active document.

- Spec-anchored: Use the active Request.
  Example: `fix/R0042-reject-incorrect-password`.
- Spec-first: Use the temporary Spec.
  Example: `fix/S0010-show-sold-out`.
- Spec-less: If there is no ID, use `<type>/<slug>`.
  Example: `docs/correct-spelling`.

### Commits
Use Conventional Commits. Make one change per commit.
Example: `fix(auth): reject incorrect passwords`.

### Integration
Open a pull request against `main`.
Include the check results and the change ID if available.
Merge after approval and successful checks.
Delete the branch after the merge.

## Verification and release

Run the API tests with `bun test`.
Build the web client with `vp run build`.
Check the changed functions in a browser.
Use the mock gateway for payment and refund tests.

Record changes that affect users in [CHANGELOG.md](../../CHANGELOG.md).
After release, archive closed Requests and completed temporary Specs.
Keep living Specs and applicable Features in place.

## Session records

### During work
Record actions and check results in the daily log.
Use INFO for progress, ERROR for failures, and WARN for releases.

### Issue log
Record each finding in [ISSUELOG.md](../../ISSUELOG.md). A Request is optional.
Give each finding an ID, a type, the time you found it, and applicable references.
Add a row to the index and a section with the Finding, Expected, and Cause.
Use functional or implementation for the type.
After you verify a fix, record the result in the daily log. Remove the finding.

### Session notes
Add each next action to NEXT in [session notes](session.notes.txt) as soon as it is known.
Before you stop, move completed work to LAST and update the other sections.
- NEXT gives the next action.
- BLOCK lists the obstacles. Write None if there are no obstacles.
- LAST gives the last result.
- QUESTION lists decisions that the team still needs to make.

## Trace a sign-in fix

The [session notes](session.notes.txt) show the handover after the first failed test.
Compare the [scenario](../product/features/F0001.sign-in.feature) with the [sign-in requirements](../programming/specs/S0001.sign-in.spec.md).
The [daily log](logs/2026-12-17.log) records the fix and the test results.
See the [closed Request](requests/archive/R0042.reject-incorrect-password.request.md) and the [release notes](../../CHANGELOG.md).

## Review an open issue

Compare [issue I0002](../../ISSUELOG.md) with the [Spec for full launches](../programming/specs/S0010.show-sold-out.spec.md).
Check the launch card against the [design system](../product/DESIGN.md).
