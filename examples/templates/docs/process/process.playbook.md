# {project-name} playbook

> Change and release {project-name} so that each change has a reason and a proof.

A change is done when it meets the [Done list](../../AGENTS.md#done).

## Changes

The user chooses the path. Two questions help:

1. Must a person approve the change before the code?
2. Will people need the Spec after the code exists?

- **No Spec:** No to both. Make the change and verify it. A change that alters no behavior and no constraint needs no Spec.
- **Spec-first:** Only the first. Write one [Spec](../programming/specs/id.slug.spec.md) for the change. Archive or delete it after verification.
- **Spec-anchored:** The second. Keep one Spec for each function, and keep it current.

If there are Scenarios in the [Features](../product/features/), change them before the code. If a Scenario contradicts the change, tell {owner}.
Scenarios are recommended. Without them, write the behavior in EARS in the Spec.

### Spec status

- `draft`: The author defines the objective and the limits. Do not write code.
- `approved`: A person agreed. The code can start.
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

Start from `{base-branch}`. Use {branch-naming-rule}.
Follow {commit-convention}. Get approval from {reviewer} before integration.

## Release

Follow {release-procedure}, then check {release-target}.

## Open work

The [session notes](session.notes.txt) list only what is open. A session can stop at any time, so write each item when you know it.
Remove an item when it is done. Git keeps the history.
