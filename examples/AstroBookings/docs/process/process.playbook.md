# AstroBookings — Playbook

> Change and release AstroBookings so that each change has a reason and a proof.

A change is done when it meets the [Done list](../../AGENTS.md#done).

## Changes

Ask one question: does the behavior that users see change?

- **Direct:** No. Make the change and verify it.
- **Contract:** Yes. Change the Scenarios in the [Features](../product/features/) first, then the code. If a Scenario contradicts the request, tell the team lead.

For a large change, agree on a short plan before the code. Delete the plan when the change is done.

### Approval before the code

Add a [Spec](../programming/specs/S0001.sign-in.spec.md) if the analyst must approve the change before the code, or if one function has its own constraints.
It can be short. Its status shows who acts next:

- `draft`: The author defines the objective, the limits, and the Scenarios.
- `approved`: The analyst agreed. The code can start.
- `done`: The verification passed. Keep the Spec. If the function changes, set it to `draft` again.
- `failed`: The work stopped without the intended result. Write why.

### Records

Put a decision that must last in the [Blueprint](../programming/programming.blueprint.md) or in an [ADR](../programming/ADR.md).
Do not copy the reason and the evidence of a change to a different document.

## Git workflow

Use one short-lived branch from `main` for each change, for example `fix/show-sold-out`.
Use Conventional Commits, for example `fix(auth): reject incorrect passwords (SC0001)`.
Open a pull request against `main`. Merge after approval and successful checks.

## Release

Set the version in the [changelog](../../CHANGELOG.md) and tag `main`. Then check sign-in and one booking in production.

## Open work

The [session notes](session.notes.txt) list only what is open. A session can stop at any time, so write each item when you know it.
Remove an item when it is done. Git keeps the history.
