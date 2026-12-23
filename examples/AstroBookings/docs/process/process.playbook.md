# AstroBookings — Playbook

> Change and release AstroBookings so that each change has a reason and a proof.

A change is done when it meets the [Done list](../../AGENTS.md#done).

## Changes

Ask one question: does the change fit in the conversation? If it does, make the change without a Spec.
Write a [Spec](../programming/specs/S0010.show-sold-out.spec.md) when the agreement must leave the conversation:

- **Validate:** the analyst must approve the written change before the code.
- **Delegate:** a different person, agent, or session does the work.
- **Control:** the work has many parts, and people must see what is not complete.

The agent proposes the answer in one sentence and continues. The user can correct it.
The agent stops only if it thinks that the analyst must approve the change before the code.

If the behavior changes, change the [Feature](../product/features/) before the code. If a Scenario contradicts the change, tell the team lead.
Each function has one living document: its Feature.

### Spec status

- `draft`: The author defines the objective and the limits. Do not write code.
- `approved`: The analyst agreed. The code can start.
- `done`: The verification passed. Archive or delete the Spec. The Feature stays current.
- `failed`: The work stopped without the intended result. Write why.

### Records

Put a limit of the system in the [Blueprint](../programming/programming.blueprint.md), and a selection between alternatives in an [ADR](../programming/ADR.md).
Do not copy the reason and the evidence of a change to a different document.

## Git workflow

Use one short-lived branch from `main` for each change, for example `fix/show-sold-out`.
Use Conventional Commits, for example `fix(auth): reject incorrect passwords (SC0001)`.
Open a pull request against `main`. Merge after approval and successful checks.

## Release

Set the version in the [changelog](../../CHANGELOG.md) and tag `main`. Then check sign-in and one booking in production.

## Open work

[SESSION.txt](../../SESSION.txt) is the state now, and not a history. Overwrite it. Each section has 0 to 3 items.
[FINDINGS.md](../../FINDINGS.md) contains only the problems that you could not correct during the usual development. Remove a finding after verification.
A session can stop at any time, so write each item when you know it.
If there are more items, move them: a goal goes to the roadmap, a problem to the findings, and an agreement to a Spec.
