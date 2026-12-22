# {project-name} playbook

> Change and release {project-name} so that each change has a reason and a proof.

A change is done when it meets the [Done list](../../AGENTS.md#done).

## Changes

Ask one question: does the behavior that users see change?

- **Direct:** No. Make the change and verify it.
- **Contract:** Yes. Change the Scenarios in the [Features](../product/features/) first, then the code. If a Scenario contradicts the request, tell {owner}.

For a large change, agree on a short plan before the code. Delete the plan when the change is done.
Put a decision that must last in the [Blueprint](../programming/programming.blueprint.md) or in an [ADR](../programming/ADR.md).
The commit or the pull request gives the reason and the evidence. Do not copy them to a different document.

## Git workflow

Start from `{base-branch}`. Use {branch-naming-rule}.
Follow {commit-convention}. Get approval from {reviewer} before integration.

## Release

Follow {release-procedure}, then check {release-target}.

## Open work

The [session notes](session.notes.txt) list only what is open. A session can stop at any time, so write each item when you know it.
Remove an item when it is done. Git keeps the history.
