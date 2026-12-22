# {project-name} — Agent instructions

> {project-name} must {main-objective}. Choose how to reach this objective within the limits below.

## Context

- [Brief](docs/product/product.brief.md): users, scope, and what is out of scope.
- [Blueprint](docs/programming/programming.blueprint.md): architecture and constraints.
- [Playbook](docs/process/process.playbook.md): change paths, Git workflow, and release.
- [Features](docs/product/features/): the behavior, as Scenarios. Optional.
- [Specs](docs/programming/specs/): agreements that a person approves before the code, or that stay current with it. Optional.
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
- If behavior changes, the Scenarios or the Spec describe the new behavior. The evidence names each ID that you checked.
- The [changelog](CHANGELOG.md) describes each change that users can see.
- The commit or the pull request gives the reason and the evidence.
- The session notes contain all work, questions, and problems that stay open.
- Your report tells what changed, the evidence, and each decision that {owner} must confirm.
