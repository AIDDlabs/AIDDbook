# AstroBookings — Playbook

> Change, verify, and release AstroBookings so that each change has a reason, a proof, and a record.

## Goals

- Each change has a clear reason and a check that proves it.
- The next session, human or agent, can continue without questions.
- Documents stay short because agents load them as context. Write each foundation document in 10 to 100 STE sentences. Keep each other document at 100 lines or less. The changelog and the daily logs can be longer.
- Foundation documents show the essentials first and link down to the details. Each detail links back up.

## Change paths

Use the path that the user selects. If there is no selection, use the lightest path that keeps the change traceable.
See the [workflow](workflow.diagram.md).

- Spec-less: The change does not alter a living Spec. A chore that changes no behavior and no constraint uses this path.
- Spec-first: A temporary Spec helps to agree on the change before the code. Archive it after verification.
- Spec-anchored: The change alters the Scenarios or the constraints of a living Spec. Open one Request and update the living Specs.

Keep the Features that still apply on all paths.
IDs are unique in the project. Search the archives too before you assign a new ID.

<!-- When a change needs a glossary, a design system, a diagram, or an ADR, get its template from the matching docs folder: -->
<!-- https://github.com/AIDDlabs/AIDDbook/tree/main/examples/templates/docs -->

## Git workflow

Use one short-lived branch from `main` for each change. Name it `<type>/<id>-<slug>` from the active document,
for example `fix/R0042-reject-incorrect-password`. Without an ID, use `<type>/<slug>`.
Use Conventional Commits, one change per commit, for example `fix(auth): reject incorrect passwords`.
Open a pull request against `main` with the check results and the change ID. Merge after approval and successful checks.

## Verification and release

A change is done when `bun test` and `vp run build` pass, a browser check of the changed functions passes,
and the [daily log](logs/2026-12-17.log) records the result.
Use only the mock gateway for payments and refunds, because real payment data must never enter the system.
Record user changes in [CHANGELOG.md](../../CHANGELOG.md).
After release, archive closed Requests and completed temporary Specs.

## Session records

- [Session notes](session.notes.txt): Read them first. Write NEXT as soon as you know it, because a session can stop at any time.
  If nobody gave a next action, use unfinished work, an open finding, or the current goal in the [roadmap](../../ROADMAP.md).
  Before you stop, move completed work to LAST.
- [Daily log](logs/2026-12-17.log): Record what you did and the evidence.
- [Issue log](../../ISSUELOG.md): Record open problems. Remove each one after its fix passes verification.

## Trace a sign-in fix

The [session notes](session.notes.txt) show the handover after the first failed test.
Compare the [scenarios](../product/features/F0001.sign-in.feature) with the [sign-in Spec](../programming/specs/S0001.sign-in.spec.md).
The [daily log](logs/2026-12-17.log) records the fix and the test results.
See the [closed Request](requests/archive/R0042.reject-incorrect-password.request.md) and the [release notes](../../CHANGELOG.md).

## Review an open issue

Compare [issue I0002](../../ISSUELOG.md) with the [Spec for full launches](../programming/specs/S0010.show-sold-out.spec.md).
Check the launch card against the [design system](../product/DESIGN.md).
