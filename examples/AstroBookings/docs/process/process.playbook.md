# AstroBookings — Playbook

> Change and release AstroBookings so that each change has a reason and a proof.

A change is done when it meets the [Done list](../../AGENTS.md#done).

## Changes

The user chooses the path. Two questions help:

1. Must the analyst approve the change before the code?
2. Will people need the Spec after the code exists?

- **No Spec:** No to both. Make the change and verify it. A change that alters no behavior and no constraint needs no Spec.
- **Spec-first:** Only the first. Write one [Spec](../programming/specs/S0010.show-sold-out.spec.md) for the change. Archive or delete it after verification.
- **Spec-anchored:** The second. Keep one Spec for each function, for example [sign-in](../programming/specs/S0001.sign-in.spec.md), and keep it current.

If there are Scenarios in the [Features](../product/features/), change them before the code. If a Scenario contradicts the change, tell the team lead.
Scenarios are recommended. Without them, write the behavior in EARS in the Spec.

### Spec status

- `draft`: The author defines the objective and the limits. Do not write code.
- `approved`: The analyst agreed. The code can start.
- `done`: The verification passed.
- `failed`: The work stopped without the intended result. Write why.

### Change a living Spec

Write the change in its `Pending change` section and set the status to `draft`.
After verification, move the change into the body, delete the section, and set the status to `done`.
If a change affects many living Specs, change each one and add the IDs of the others to `related`. Start the code when all are `approved`.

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
