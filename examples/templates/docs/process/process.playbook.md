# {project-name} playbook

> Change, verify, and release {project-name} so that each change has a reason, a proof, and a record.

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
Use the templates for [Requests](requests/id.slug.request.md), [Specs](../programming/specs/id.slug.spec.md), and [Features](../product/features/id.slug.feature). Their comments give the format.
IDs are unique in the project. Search the archives too before you assign a new ID.

<!-- When a change needs a glossary, a design system, a diagram, or an ADR, get its template from the matching docs folder: -->
<!-- https://github.com/AIDDlabs/AIDDbook/tree/main/examples/templates/docs -->

## Git workflow

Start from `{base-branch}`. Use {branch-naming-rule}.
Follow {commit-convention}. Get approval from {reviewer} before integration.

## Verification and release

A change is done when `{verification-command}` passes and the [daily log](logs/YYYY-MM-DD.log) records the result.
Record user changes in the [changelog](../../CHANGELOG.md). Follow {release-procedure}, then check {release-target}.
Archive closed Requests and completed temporary Specs.

## Session records

- [Session notes](session.notes.txt): Read them first. Write NEXT as soon as you know it, because a session can stop at any time.
  If nobody gave a next action, use unfinished work, an open finding, or the current goal in the [roadmap](../../ROADMAP.md).
  Before you stop, move completed work to LAST.
- [Daily log](logs/YYYY-MM-DD.log): Record what you did and the evidence.
- [Issue log](../../ISSUELOG.md): Record open problems. Remove each one after its fix passes verification.
