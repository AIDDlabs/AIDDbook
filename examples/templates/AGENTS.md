# {project-name} — Agent instructions

> {project-name} must {main-objective}. Choose how to reach this objective within the limits below.

## Context

Read `SESSION.txt` first, if it exists. Follow the [Playbook](docs/process/process.playbook.md) in each change.

- [Brief](docs/product/product.brief.md): users, scope, and what is out of scope.
- [Blueprint](docs/programming/programming.blueprint.md): architecture and constraints.
- Features in `docs/product/features/`: the behavior contract. Optional, but recommended.
- Specs in `docs/programming/specs/`: temporary agreements for changes that do not fit in a conversation. Optional.
- `FINDINGS.md`: open problems, risks, and debt.

## Limits

{owner} sets the objective, the priorities, and the limits. You choose how, and give evidence. Ask when a limit applies.

<!-- Write only limits that an agent cannot find in the code. Name files, data, and actions. -->
<!-- Before you add a rule, ask: if we delete it, what fails, and who detects it? If there is no answer, do not add it. -->

- Get approval from {owner} before you {restricted-action}.
- Get approval before you go out of the scope in the Brief.
- Do not change {protected-files-or-data} without approval.
- Do not write code for a Spec in `draft`. Only a person changes its status to `approved`.
- Write all documents in {language} ASD-STE100 (Simplified Technical English).

## Done

- `{verification-command}` passes.
- Each Scenario that changed is checked, and the evidence names its ID.
- The documents agree with the code: the Feature, `CHANGELOG.md`, `SESSION.txt`, and `FINDINGS.md`.
- Your report tells what changed, the evidence, what you did not check, and each decision that {owner} must confirm.
