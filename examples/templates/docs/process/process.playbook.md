# {project-name} playbook

> Change and release {project-name} so that each change has a reason and a proof.

A change is done when it meets the [Done list](../../AGENTS.md#done).

## Changes

Ask one question: does the change fit in the conversation? If it does, make the change without a Spec.
Write a [Spec](../programming/specs/id.slug.spec.md) when the agreement must leave the conversation:

- **Validate:** a person must approve the written change before the code.
- **Delegate:** a different person, agent, or session does the work.
- **Control:** the work has many parts, and people must see what is not complete.

The agent proposes the answer in one sentence and continues. The user can correct it.
The agent stops only if it thinks that a person must approve the change before the code.

If the behavior changes, change the [Feature](../product/features/) before the code. If a Scenario contradicts the change, tell {owner}.
Feature files are recommended. Without one, write the behavior in EARS in the Spec, and keep that Spec current.

### Spec status

- `draft`: The author defines the objective and the limits. Do not write code.
- `approved`: A person agreed. The code can start.
- `done`: The verification passed. Archive or delete the Spec. The Feature stays current.
- `failed`: The work stopped without the intended result. Write why.

### Change a Spec without a Feature file

<!-- Delete this section if the project uses Feature files. -->

Write the change in its `Pending change` section and set the status to `draft`.
After verification, move the change into the body, delete the section, and set the status to `done`.

### Records

Put a limit of the system in the [Blueprint](../programming/programming.blueprint.md), and a selection between alternatives in an [ADR](../programming/ADR.md).
Do not copy the reason and the evidence of a change to a different document.

## Git workflow

Start from `{base-branch}`. Use {branch-naming-rule}.
Follow {commit-convention}. Get approval from {reviewer} before integration.

## Release

Follow {release-procedure}. Deploy with {deployment-procedure}, then check {release-target}.

## Open work

[SESSION.txt](../../SESSION.txt) is the state now, and not a history. Overwrite it. Each section has 0 to 3 items.
[FINDINGS.md](../../FINDINGS.md) contains only the problems that you could not correct during the usual development. Remove a finding after verification.
A session can stop at any time, so write each item when you know it.
If there are more items, move them: a goal goes to the roadmap, a problem to the findings, and an agreement to a Spec.
