# {project-name} — Agent instructions

> {project-name} must {main-objective}. Choose how to reach this objective within the limits below.

## Context

- [Brief](docs/product/product.brief.md): users, scope, and what is out of scope.
- [Blueprint](docs/programming/programming.blueprint.md): architecture and constraints.
- [Playbook](docs/process/process.playbook.md): when to write a Spec, Git workflow, and release.
- [Features](docs/product/features/): the behavior contract. Optional, but recommended.
- [Specs](docs/programming/specs/): temporary agreements for changes that do not fit in a conversation. Optional.
- [Session notes](docs/process/session.notes.txt): open work. Read them first.

## Limits

<!-- Write only limits that an agent cannot find in the code. Name files, data, and actions. -->

- Get approval from {owner} before you {restricted-action}.
- Get approval before you go out of the scope in the Brief.
- Do not change {protected-files-or-data} without approval.
- Do not write code for a Spec in `draft`. Only a person changes its status to `approved`.
- Write all documents in {language} ASD-STE100 (Simplified Technical English).

## Done

- `{verification-command}` passes.
- If behavior changes, the Feature describes the new behavior before the code. The evidence names each Scenario ID that you checked.
- The [changelog](CHANGELOG.md) describes each change that users can see.
- The commit or the pull request gives the reason and the evidence.
- The session notes contain all work, questions, and problems that stay open.
- Your report tells what changed, the evidence, and each decision that {owner} must confirm.
