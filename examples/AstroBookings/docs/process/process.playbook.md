# AstroBookings

Work instructions for developers and agents.

## Language

Use English as the default language.
Use ASD-STE100 (Simplified Technical English) for documents
and instructions. Use short sentences. Give one instruction
per sentence. Use the terms in the project glossary.

## Session start

Read `docs/process/session.notes.txt`.
Run `git status` to check the branch and local changes.
Check the latest results in `docs/process/logs/YYYY-MM-DD.log`.

## Allowed change paths

### Spec-anchored
If a living Spec covers the change, open a Request.
Add the Spec ID to `related` in the Request.
Update the Spec and the applicable scenarios.
Keep the existing IDs.

### Spec-first
For new behavior outside a living Spec, write a temporary Spec
before you change the code.

### Spec-less
Use this path if the behavior stays the same.
For example, correct a spelling error.
Agree on a check before you start.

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

Record changes that affect users in `CHANGELOG.md`.
After release, archive closed Requests and completed temporary Specs.
Keep living Specs and applicable Features in place.

## Session records

### During work
Record actions and check results in the daily log.
Use INFO for progress, ERROR for failures, and WARN for releases.

### Issue log
Use one YAML header for `ISSUELOG.md`.
- Use `draft` while the team reviews the first findings.
- Use `active` while confirmed findings need action.
- Use `closed` when no findings remain.

After you verify a fix, record the result in the daily log.
Remove the finding from `ISSUELOG.md`.
Keep only IDs for the remaining findings in `related`.
Use `related: []` when the log is empty.

### Before you stop
Update `docs/process/session.notes.txt`.
- LAST gives the last result.
- NEXT gives the next action.
- BLOCK lists the obstacles. Write None if there are no obstacles.
- QUESTION lists decisions that the team still needs to make.
